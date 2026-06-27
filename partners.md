---
title: Partenaires
layout: home
description: "Les partenaires qui soutiennent la recyclerie Seconde Nature."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag">Partenaires</span>
    <h1>On ne fait pas tout seuls.</h1>
    <p class="lead">Merci aux structures et collectivités qui soutiennent le projet et nous aident à donner une seconde vie aux objets.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="row g-4">
      {% for hi in site.data.partners %}
      <div class="col-sm-6 col-lg-4">
        <div class="card">
          <img src="{{ hi.image }}" class="card-img-top" style="max-height:160px;width:100%;object-fit:contain;" alt="{{ hi.name }}">
          <div class="card-body">
            <h3 class="card-title">{{ hi.name }}</h3>
            <p class="card-text">{{ hi.description }}</p>
            <a href="{{ hi.link }}" target="_blank" rel="noopener" class="btn btn-ghost">{{ hi.link_note }}</a>
          </div>
        </div>
      </div>
      {% endfor %}
    </div>
    <div style="text-align:center;margin-top:2rem;">
      <a href="{{ "/contact/?motif=partenariat" | relative_url }}" class="btn btn-tag">Devenir partenaire</a>
    </div>
  </div>
</section>
