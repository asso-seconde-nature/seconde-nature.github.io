// Plan 3D de la recyclerie (/plan/). Même méthode que la maquette REBUS d'OSFarm : calques glTF (Draco) lus par three.js.
// Repère : local = Lambert 93 - (406300, 6532400) ; glTF Y en haut (x, z, -y). Zones et légende : assets/3d/plan/zones.json.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/+esm';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js/+esm';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js/+esm';
import { DRACOLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/DRACOLoader.js/+esm';

const racine = document.getElementById('plan3d');
const BASE = racine.dataset.base;
const vue = racine.querySelector('.plan3d__vue');
const etat = racine.querySelector('.plan3d__etat');
const legende = racine.querySelector('.plan3d__legende');

demarrer().catch((e) => {
  console.error('[plan 3D]', e);
  etat.textContent = 'La 3D ne peut pas s’afficher ici. Le plan ci-dessus montre toutes les zones.';
});

async function demarrer() {
  const donnees = await (await fetch(BASE + 'zones.json')).json();
  const boutons = construireLegende(donnees);

  const rendu = new THREE.WebGLRenderer({ antialias: true });
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  rendu.domElement.setAttribute('role', 'img');
  rendu.domElement.setAttribute('aria-label', 'Plan 3D de la recyclerie, à faire tourner');
  vue.prepend(rendu.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#d7e6f1');
  scene.fog = new THREE.Fog('#d7e6f1', 250, 900);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 3000);
  const controles = new OrbitControls(camera, rendu.domElement);
  Object.assign(controles, { enableDamping: true, maxPolarAngle: Math.PI * 0.47, minDistance: 12, maxDistance: 260 });
  scene.add(new THREE.HemisphereLight('#ffffff', '#6d7a55', 2.2));
  const soleil = new THREE.DirectionalLight('#fff4e0', 2.2);
  soleil.position.set(-80, 120, 90);
  scene.add(soleil);

  // Calques de la maquette
  const chargeur = new GLTFLoader().setDRACOLoader(
    new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/'));
  const charger = async (nom) => {
    const s = (await chargeur.loadAsync(`${BASE}${nom}.glb`)).scene;
    scene.add(s);
    s.updateMatrixWorld(true);
    return s;
  };
  const terrain = await charger('terrain');
  terrain.traverse((o) => {
    if (o.isMesh && nomDe(o).includes('drape')) {
      Object.assign(o.material, { polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    }
  });

  // Zones : plaques de couleur posées sur le terrain
  const rayon = new THREE.Raycaster();
  const sol = (x, y) => {
    rayon.set(new THREE.Vector3(x, 200, -y), new THREE.Vector3(0, -1, 0));
    const t = rayon.intersectObject(terrain, true)[0];
    return t ? t.point.y : 1.5;
  };
  const zones = {};
  const cliquables = [];
  for (const z of donnees.zones) {
    const groupe = new THREE.Group();
    const materiau = new THREE.MeshLambertMaterial({ color: z.couleur });
    let haut = 0;
    for (const c of z.contours) {
      const alt = c.map(([x, y]) => sol(x, y));
      const p = plaque(c, Math.min(...alt) - 0.3, Math.max(...alt) + 0.45, materiau);
      haut = Math.max(haut, Math.max(...alt) + 0.45);
      p.userData.zone = z.id;
      groupe.add(p);
      cliquables.push(p);
    }
    const pts = z.contours.flat();
    const [cx, cy] = z.id === 'genisses' ? [19, 48] : milieu(pts);
    const centre = new THREE.Vector3(cx, haut, -cy);
    const e = etiquette(z.etiquette, z.acces === 'public' ? '#0f3d1c' : '#66645c');
    e.position.copy(centre).setY(haut + 3.5);
    groupe.add(e);
    scene.add(groupe);
    const taille = Math.max(...[0, 1].map((k) => Math.max(...pts.map((p) => p[k])) - Math.min(...pts.map((p) => p[k]))));
    zones[z.id] = { groupe, materiau, centre, haut, taille, etiquette: e };
  }

  // Rayons de la Boutique, visibles quand on la choisit
  const rayons = new THREE.Group();
  const blanc = new THREE.MeshLambertMaterial({ color: '#ffffff' });
  const h = zones.boutique.haut;
  for (const r of donnees.rayons) {
    rayons.add(plaque(r.contour, h, h + 0.7, blanc));
    const [x, y] = milieu(r.contour);
    const e = etiquette(String(r.numero), '#c2452d', 0.8);
    e.position.set(x, h + 1.5, -y);
    rayons.add(e);
  }
  rayons.visible = false;
  scene.add(rayons);

  // Choix d'une zone et déplacements de la caméra
  let animation = 0;
  function aller(cible, position) {
    const de = [controles.target.clone(), camera.position.clone()];
    const recul = Math.max(1, Math.min(2.1, 1.35 / camera.aspect));
    const fin = position.clone().sub(cible).multiplyScalar(recul).add(cible);
    const n = ++animation;
    const immediat = matchMedia('(prefers-reduced-motion: reduce)').matches || !de[1].lengthSq();
    const t0 = performance.now();
    (function pas() {
      if (n !== animation) return;
      const k = immediat ? 1 : Math.min(1, (performance.now() - t0) / 900);
      const e = k * k * (3 - 2 * k);
      controles.target.lerpVectors(de[0], cible, e);
      camera.position.lerpVectors(de[1], fin, e);
      if (k < 1) requestAnimationFrame(pas);
    })();
  }
  controles.addEventListener('start', () => { animation += 1; });
  function choisir(id) {
    for (const [k, z] of Object.entries(zones)) {
      z.materiau.emissive.set(k === id ? '#3a2a00' : '#000000');
      z.etiquette.visible = !(k === 'boutique' && id === 'boutique');
      boutons[k].setAttribute('aria-pressed', String(k === id));
    }
    rayons.visible = id === 'boutique';
    if (!id) { aller(new THREE.Vector3(-3, 0, -20), new THREE.Vector3(52, 82, 52)); return; }
    const z = zones[id];
    const d = Math.max(26, z.taille * 1.5);
    aller(z.centre, z.centre.clone().add(new THREE.Vector3(d * 0.62, d * 0.85, d * 0.45)));
  }
  for (const [id, b] of Object.entries(boutons)) {
    b.addEventListener('click', () => choisir(b.getAttribute('aria-pressed') === 'true' ? null : id));
  }
  let appui = null;
  rendu.domElement.addEventListener('pointerdown', (e) => { appui = [e.clientX, e.clientY]; });
  rendu.domElement.addEventListener('pointerup', (e) => {
    if (!appui || Math.hypot(e.clientX - appui[0], e.clientY - appui[1]) > 5) return;
    const r = rendu.domElement.getBoundingClientRect();
    rayon.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    const t = rayon.intersectObjects(cliquables)[0];
    if (t) choisir(t.object.userData.zone);
  });

  const redimensionner = () => {
    rendu.setSize(vue.clientWidth, vue.clientHeight, false);
    camera.aspect = vue.clientWidth / vue.clientHeight;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(redimensionner).observe(vue);
  redimensionner();
  choisir(null);
  rendu.setAnimationLoop(() => { controles.update(); rendu.render(scene, camera); });

  // Le décor arrive ensuite ; murs et toits des bâtiments du plan masqués au départ
  const [contexte] = await Promise.all(['contexte', 'paysage', 'rebus_EDL', 'arbres'].map(charger));
  const murs = [];
  contexte.traverse((o) => { if (nomDe(o).startsWith('SITE_batiment_v2')) murs.push(o); });
  const afficherMurs = (oui) => murs.forEach((o) => { o.visible = oui; });
  afficherMurs(false);
  const outils = document.createElement('div');
  outils.className = 'plan3d__outils';
  outils.innerHTML = '<button type="button" class="btn btn-primary">Vue d’ensemble</button><label><input type="checkbox"> Murs et toits</label>';
  outils.querySelector('button').addEventListener('click', () => choisir(null));
  outils.querySelector('input').addEventListener('change', (e) => afficherMurs(e.target.checked));
  legende.append(outils);
  etat.textContent = '';
}

function nomDe(o) { return o.userData.label || o.name || ''; }

function milieu(pts) {
  return [0, 1].map((k) => (Math.min(...pts.map((p) => p[k])) + Math.max(...pts.map((p) => p[k]))) / 2);
}

function plaque(contour, bas, haut, materiau) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(contour.map(([x, y]) => new THREE.Vector2(x, y))),
    { depth: haut - bas, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, materiau);
  m.position.y = bas;
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: '#26231d' })));
  return m;
}

// Étiquette de taille constante à l'écran, toujours face à la caméra
function etiquette(texte, fond, echelle = 1) {
  const c = document.createElement('canvas');
  const x = c.getContext('2d');
  const police = '600 44px "Instrument Sans", system-ui, sans-serif';
  x.font = police;
  c.width = Math.ceil(x.measureText(texte).width) + 44;
  c.height = 72;
  x.font = police;
  x.fillStyle = fond;
  x.beginPath();
  x.roundRect(0, 0, c.width, c.height, 14);
  x.fill();
  x.fillStyle = '#ffffff';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(texte, c.width / 2, c.height / 2 + 3);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, sizeAttenuation: false, fog: false }));
  const taille = 0.031 * echelle;
  s.scale.set((taille * c.width) / c.height, taille, 1);
  s.renderOrder = 10;
  return s;
}

function construireLegende(donnees) {
  const boutons = {};
  for (const [acces, titre] of [['public', 'À visiter'], ['equipe', 'Réservé à l’équipe']]) {
    const h = document.createElement('h3');
    h.textContent = titre;
    legende.append(h);
    for (const z of donnees.zones.filter((q) => q.acces === acces)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'plan3d__zone';
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="plan3d__puce"></span><span><strong></strong><small></small></span>';
      b.querySelector('.plan3d__puce').style.background = z.couleur;
      b.querySelector('strong').textContent = z.nom;
      b.querySelector('small').textContent = z.texte;
      legende.append(b);
      boutons[z.id] = b;
    }
  }
  const liste = document.querySelector('.plan3d__rayons');
  for (const r of donnees.rayons) {
    const li = document.createElement('li');
    li.textContent = r.nom;
    liste.append(li);
  }
  return boutons;
}
