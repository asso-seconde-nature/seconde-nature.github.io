---
layout: home
title: Plan de la recyclerie
description: "Le plan de la recyclerie Seconde Nature à Saint-Porchaire, en 2D et en 3D : boutique, atelier vélo, vente au chapeau, buvette, mobilier et matériauthèque."
---
<style>
  .plan3d { scroll-margin-top: 150px; display: grid; grid-template-columns: minmax(0, 1fr) 310px; gap: 1.2rem; }
  .plan3d__vue { position: relative; height: min(74vh, 680px); min-height: 380px; border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: #d7e6f1; }
  .plan3d__vue canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; }
  .plan3d__etat { position: absolute; left: 12px; bottom: 12px; margin: 0; padding: .3rem .7rem; border-radius: 4px; background: rgba(255,255,255,.92); font-size: .95rem; }
  .plan3d__etat:empty { display: none; }
  .plan3d__legende h3 { font-size: 1.05rem; margin: 1rem 0 .4rem; }
  .plan3d__legende h3:first-child { margin-top: 0; }
  .plan3d__zone { display: flex; gap: .6rem; align-items: flex-start; width: 100%; padding: .4rem .5rem; border: 1px solid transparent; border-radius: var(--radius); background: none; color: var(--ink); text-align: left; line-height: 1.3; cursor: pointer; }
  .plan3d__zone:hover { background: var(--paper); border-color: var(--line); }
  .plan3d__zone[aria-pressed="true"] { background: var(--paper); border-color: var(--green-deep); }
  .plan3d__zone small { display: block; color: var(--ink-soft); }
  .plan3d__puce { flex: none; width: 18px; height: 18px; margin-top: .1rem; border: 1px solid var(--ink); border-radius: 4px; }
  .plan3d__outils { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1rem; align-items: center; }
  .plan3d__outils .btn { padding: .4rem .8rem; }
  .plan3d__outils label { display: flex; gap: .4rem; align-items: center; cursor: pointer; }
  .plan3d__rayons { columns: 2; margin: 1.2rem 0 0; padding-left: 1.6rem; }
  .plan3d__aide { margin-top: .8rem; color: var(--ink-soft); font-size: .95rem; }
  .plan2d { display: block; border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
  .plan2d img { display: block; width: 100%; }
  @media (max-width: 900px) { .plan3d { grid-template-columns: 1fr; } .plan3d__vue { height: 58vh; } }
  @media (max-width: 560px) { .plan3d__rayons { columns: 1; } }
</style>

<section class="page-hero">
  <div class="container-lg">
    <span class="tag tag--red">Samedi 9 janvier 2027 · 10h – 18h</span>
    <h1>Plan de la recyclerie</h1>
    <p class="lead">Boutique, atelier vélo, vente au chapeau, buvette, mobilier : repérez-vous avant de venir. Attention, nous ne prenons pas les dons ce jour-là.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="section__head"><span class="tag tag--green">Le plan</span><h2>Toutes les zones d'un coup d'œil</h2></div>
    <a class="plan2d" href="{{ "/assets/doc/plan_recyclerie_2027-01-09.pdf" | relative_url }}"><img src="{{ "/assets/img/plan_recyclerie_2027-01-09.webp" | relative_url }}" width="2400" height="1697" alt="Plan de la recyclerie : huit boxes alignés (atelier vélo, vélos à vendre, pêche à la ligne, vente au chapeau, buvette), la Boutique au bout, les Génisses pour le mobilier et la Matériauthèque de l'autre côté de la cour"></a>
    <p style="margin-top:1.2rem"><a class="btn btn-tag" href="{{ "/assets/doc/plan_recyclerie_2027-01-09.pdf" | relative_url }}">Télécharger le plan (PDF)</a></p>
  </div>
</section>

<section class="section section--paper" id="3d">
  <div class="container-lg">
    <div class="section__head"><span class="tag">En 3D</span><h2>Visitez avant l'heure</h2><p class="lead">Choisissez une zone dans la légende pour vous en approcher.</p></div>
    <div class="plan3d" id="plan3d" data-base="{{ "/assets/3d/plan/" | relative_url }}">
      <div class="plan3d__vue"><p class="plan3d__etat" role="status" aria-live="polite">Chargement du plan 3D…</p></div>
      <div class="plan3d__legende" aria-label="Légende du plan"></div>
    </div>
    <h3 style="margin-top:2rem">Les rayons de la Boutique</h3>
    <ol class="plan3d__rayons"></ol>
    <p class="plan3d__aide">Position des rayons indicative. Fond de plan : IGN (orthophotographie, LiDAR HD). Maquette du site : SCI Les Chênes Verts, plans MG Architecture.</p>
  </div>
</section>

<script type="module" src="{{ "/assets/js/plan-3d.js" | relative_url }}"></script>
