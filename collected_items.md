---
layout: home
title: Collecte et apport
description: "Ce que la recyclerie Seconde Nature collecte et les objets que vous pouvez apporter."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag">Collecte &amp; apport</span>
    <h1>Quels objets peut-on apporter ?</h1>
    <p class="lead">La recyclerie collecte chez ses partenaires locaux et accepte les apports des adhérent·es, sous conditions.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg prose">
    <h2>Collecte</h2>
    <p>La recyclerie procède à des collectes auprès de ses partenaires locaux pour récupérer des objets jetés, inutilisés ou invendus.</p>

    <h2>Apport volontaire</h2>
    <p>Seuls les <span class="badge bg-warning">adhérents</span> peuvent apporter des objets. La politique d'apport et de collecte est <span class="badge bg-warning">décidée par le bureau</span> et peut être revue chaque année.</p>
    <p>Les objets doivent être fonctionnels et en bon état d'utilisation, propres et à l'usure modérée. Ils peuvent être <span class="badge bg-success">acceptés</span>, <span class="badge bg-warning">acceptés sous conditions</span> ou <span class="badge bg-danger">refusés</span>. Le responsable des apports peut refuser un article selon son <span class="badge bg-warning">état</span> (hors d'usage, cassé, sale, usure avancée…), même s'il figure comme autorisé dans le tableau ci-dessous.</p>
  </div>
</section>

<section class="section section--paper">
  <div class="container-lg">
    <div class="section__head"><span class="tag tag--green">Liste des objets</span><h2>Ce que l'on accepte</h2></div>
    <table class="table table-striped">
      <thead>
        <tr><th scope="col">Rayon</th><th scope="col">Article</th><th scope="col">Commentaire</th></tr>
      </thead>
      <tbody>
        {% for hi in site.data.collected_items %}
        <tr class="table-{{ hi.status }}"><th scope="row">{{ hi.category }}</th><td>{{ hi.article }}</td><td>{{ hi.comment }}</td></tr>
        {% endfor %}
      </tbody>
    </table>
  </div>
</section>
