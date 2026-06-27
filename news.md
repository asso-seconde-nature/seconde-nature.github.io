---
layout: home
title: Actualités
description: "Les dernières actualités de la recyclerie Seconde Nature."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag tag--red">Actualités</span>
    <h1>Les dernières nouvelles.</h1>
    <p class="lead">Événements, avancées du projet et temps forts de la recyclerie.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="row g-4">
      {% for hi in site.data.news %}
      <div class="col-md-6">
        <div class="feature" style="flex-direction:row;align-items:flex-start;gap:1rem;">
          {% if hi.image %}<img src="{{ hi.image }}" alt="" style="width:72px;height:72px;object-fit:contain;flex:none;">{% endif %}
          <div>
            <h3 style="font-size:var(--step-1);">{{ hi.name }}</h3>
            <p>{{ hi.content }} {% if hi.link %}<a href="{{ hi.link }}" target="_blank" rel="noopener">Plus d'infos</a>{% endif %}</p>
          </div>
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
</section>
