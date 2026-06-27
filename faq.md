---
layout: home
title: Questions fréquentes
description: "Les réponses aux questions les plus fréquentes sur la recyclerie Seconde Nature."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag tag--green">Questions fréquentes</span>
    <h1>Tout ce qu'on nous demande souvent.</h1>
    <p class="lead">Qui sommes-nous, comment venir, comment apporter des objets… les réponses en un coup d'œil.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="accordion" id="faqAccordion">

      <div class="accordion-item">
        <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq0" aria-expanded="false" aria-controls="faq0">Qui participe à cette association ?</button></h2>
        <div id="faq0" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            <div class="row g-3">
              {% for hi in site.data.infos %}
              <div class="col-6 col-md-3">
                <div class="card">
                  <img src="{{ hi.image }}" class="card-img-top" alt="{{ hi.name }}">
                  <div class="card-body">
                    <h3 class="card-title" style="font-size:var(--step-0)">{{ hi.name }}</h3>
                    <p class="card-text" style="font-size:var(--step--1)">{{ hi.content }}</p>
                    {% for keyword in hi.keywords %}<span class="badge bg-secondary">{{ keyword }}</span> {% endfor %}
                    {% for domain in hi.domains %}<span class="badge bg-info">{{ domain }}</span> {% endfor %}
                  </div>
                </div>
              </div>
              {% endfor %}
            </div>
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq1" aria-expanded="false" aria-controls="faq1">Peut-on consulter les documents de l'association ?</button></h2>
        <div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            <div style="display:flex;flex-wrap:wrap;gap:.7rem;">
              <a href="{{ "/assets/doc/charte_benevoles.pdf" | relative_url }}" target="_blank" rel="noopener" class="btn btn-ghost">Charte des bénévoles</a>
              <a href="{{ "/assets/doc/reglement_interieur.pdf" | relative_url }}" target="_blank" rel="noopener" class="btn btn-ghost">Règlement intérieur</a>
              <a href="{{ "/assets/doc/statuts.pdf" | relative_url }}" target="_blank" rel="noopener" class="btn btn-ghost">Statuts</a>
            </div>
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2" aria-expanded="false" aria-controls="faq2">Comment venir ?</button></h2>
        <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            <p>La recyclerie est située au 8 rue du Bouil Bleu, 17250 Saint-Porchaire.</p>
            <div class="embed-frame">
              <iframe height="500" allowfullscreen allow="geolocation" title="Carte d'accès à la recyclerie" src="//umap.openstreetmap.fr/fr/map/seconde-nature_1163837?scaleControl=true&miniMap=true&scrollWheelZoom=true&zoomControl=true&editMode=disabled&moreControl=true&searchControl=null&tilelayersControl=null&embedControl=null&datalayersControl=true&onLoadPanel=none&captionBar=false&captionMenus=true#19/45.82805/-0.78452"></iframe>
            </div>
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3" aria-expanded="false" aria-controls="faq3">Comment nous contacter ?</button></h2>
        <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            <p>Passez par notre formulaire de contact, on vous répond.</p>
            <a href="{{ "/contact/" | relative_url }}" class="btn btn-tag">Nous écrire</a>
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4" aria-expanded="false" aria-controls="faq4">Quels sont les horaires d'ouverture ?</button></h2>
        <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            <p>La recyclerie ouvre selon la disponibilité des bénévoles. L'agenda à jour est sur la page Horaires.</p>
            <a href="{{ "/infos" | relative_url }}" class="btn btn-ghost">Voir les horaires</a>
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq5" aria-expanded="false" aria-controls="faq5">Peut-on apporter des objets ?</button></h2>
        <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            <p><span class="badge bg-success">Oui</span> — il faut être <a href="{{ "/adherents" | relative_url }}">adhérent·e</a>, vérifier que vos objets figurent dans la <a href="{{ "/collected_items" | relative_url }}">liste des objets autorisés</a>, puis prendre rendez-vous par email (asso.seconde.nature@gmail.com).</p>
          </div>
        </div>
      </div>

      <div class="accordion-item">
        <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq6" aria-expanded="false" aria-controls="faq6">Faites-vous des vide-maisons ou de la collecte à domicile ?</button></h2>
        <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body">
            <p><span class="badge bg-danger">Non</span> — nous ne faisons pas de vide-maison pour le moment.</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
