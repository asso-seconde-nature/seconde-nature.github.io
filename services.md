---
title: Services
layout: home
description: "Réparation, prêt, livraison, scénographie : les services de la recyclerie Seconde Nature."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag">Nos services</span>
    <h1>Au-delà de la vente, on rend service.</h1>
    <p class="lead">Avec l'aide de nos bénévoles, la recyclerie propose réparation, prêt, livraison et bien plus.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="row g-4">
      {% for hi in site.data.services %}
      <div class="col-sm-6 col-lg-4">
        <div class="card">
          <img src="{{ hi.image }}" class="card-img-top" style="height:7rem;width:auto;" alt="{{ hi.name }}">
          <div class="card-body">
            <h3 class="card-title">{{ hi.name }}</h3>
            <p class="card-text">{{ hi.description }}</p>
            <a href="{{ hi.link }}" class="btn btn-ghost">{{ hi.link_note }}</a>
          </div>
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
</section>
