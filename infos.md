---
layout: home
title: Horaires
description: "Horaires d'ouverture de la recyclerie Seconde Nature à Saint-Porchaire."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag tag--red">Infos pratiques</span>
    <h1>Horaires d'ouverture</h1>
    <p class="lead">La recyclerie ouvre selon la disponibilité des bénévoles. L'agenda ci-dessous est mis à jour régulièrement.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="section__head"><span class="tag tag--green">Agenda</span><h2>Cette semaine</h2></div>
    <div class="embed-frame">
      <iframe title="Agenda d'ouverture de la recyclerie" src="https://calendar.google.com/calendar/embed?height=700&wkst=2&ctz=Europe%2FParis&showPrint=0&mode=WEEK&src=NDQzMDBmZDg3ODcxMTM0YjM5ZTc5NTNkZDhkMTBjMzEyYmY5NTViNjllYmNkZTg1NGYwOGExYzYxYTJmZjg3YkBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&color=%230b8043" height="700" scrolling="no"></iframe>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="container-lg">
    <div class="section__head"><span class="tag">Repères</span><h2>Horaires hebdomadaires théoriques</h2><p class="lead">Donnés à titre indicatif</p></div>
    <table class="table table-striped">
      <thead>
        <tr><th scope="col">Jour</th><th scope="col">Recyclerie</th><th scope="col">Matériauthèque</th></tr>
      </thead>
      <tbody>
        {% for hi in site.data.horaires %}
        <tr><th scope="row">{{ hi.name }}</th><td class="table-{{ hi.status }}">{{ hi.horaires }}</td><td class="table-{{ hi.status_repair }}">{{ hi.horaires_repair }}</td></tr>
        {% endfor %}
      </tbody>
    </table>
  </div>
</section>
