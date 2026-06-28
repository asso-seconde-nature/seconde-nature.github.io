---
title: Recyclerie
layout: home
description: "La recyclerie Seconde Nature : on collecte les objets, on les valorise et on les revend à petits prix."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag">La recyclerie</span>
    <h1>On collecte, on valorise, on revend à petits prix.</h1>
    <p class="lead">Chaque semaine, de nouveaux objets remis en état rejoignent les rayons. Venez chiner, donner, ou découvrir les coulisses.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="section__head"><span class="tag tag--green">En vidéo</span><h2>La recyclerie en images</h2></div>
    <div class="media ratio-video" style="max-width:900px;">
      <iframe src="https://www.youtube.com/embed/bKGDFj4bfSw" title="La recyclerie en vidéo" frameborder="0" allowfullscreen></iframe>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="container-lg">
    <div class="section__head"><span class="tag">Le magasin</span><h2>L'implantation</h2></div>
      <div class="embed-frame">
          <iframe height="500" allowfullscreen allow="geolocation" title="Carte d'accès à la recyclerie" src="//umap.openstreetmap.fr/fr/map/seconde-nature_1163837?scaleControl=true&miniMap=true&scrollWheelZoom=true&zoomControl=true&editMode=disabled&moreControl=true&searchControl=null&tilelayersControl=null&embedControl=null&datalayersControl=true&onLoadPanel=none&captionBar=false&captionMenus=true#19/45.82805/-0.78452"></iframe>
      </div>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="section__head"><span class="tag tag--red">Photos</span><h2>Un aperçu des rayons</h2></div>
    {% assign slides = site.static_files | where_exp: "f", "f.path contains '/assets/img/caroussel/'" | sort: "name" %}
    <div id="carouselRecyclerie" class="carousel slide carousel--recyclerie" data-bs-ride="carousel">
      <div class="carousel-indicators">
        {% for s in slides %}
        <button type="button" data-bs-target="#carouselRecyclerie" data-bs-slide-to="{{ forloop.index0 }}"{% if forloop.first %} class="active" aria-current="true"{% endif %} aria-label="Photo {{ forloop.index }}"></button>
        {% endfor %}
      </div>
      <div class="carousel-inner">
        {% for s in slides %}
        <div class="carousel-item{% if forloop.first %} active{% endif %}">
          <img src="{{ s.path | relative_url }}" class="d-block w-100" alt="La recyclerie — photo {{ forloop.index }}" loading="lazy">
        </div>
        {% endfor %}
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#carouselRecyclerie" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Précédent</span></button>
      <button class="carousel-control-next" type="button" data-bs-target="#carouselRecyclerie" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Suivant</span></button>
    </div>
  </div>
</section>
