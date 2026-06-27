---
layout: home
title: Politique commerciale
description: "Conditions générales de vente de la recyclerie Seconde Nature : prix, garantie, paiement, livraison."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag">Politique commerciale</span>
    <h1>Conditions générales de vente</h1>
    <p class="lead">Ces conditions s'appliquent à tout achat au sein de la recyclerie Seconde Nature. Merci d'en prendre connaissance.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg prose">
    <p>La vente des objets a pour but de leur offrir une deuxième vie. Nous tenons à vous proposer un espace de vente agréable, organisé en rayons. Nos approvisionnements dépendent des collectes et des apports : l'offre change donc chaque semaine.</p>

    <h2>Prix</h2>
    <p>La politique de prix est <span class="badge bg-warning">décidée par le bureau</span> et peut être revue chaque année. Les prix sont compris entre <span class="badge bg-success">5 et 20 % du prix du neuf</span> selon l'état de l'article. Les prix affichés s'entendent <span class="badge bg-warning">hors promotions et événements</span> et sont <span class="badge bg-warning">non négociables</span>.</p>
  </div>
</section>

<section class="section section--paper">
  <div class="container-lg">
    <div class="section__head"><span class="tag tag--green">Grille indicative</span><h2>Quelques prix par rayon</h2></div>
    <table class="table table-striped">
      <thead>
        <tr><th scope="col">Rayon</th><th scope="col">Article</th><th scope="col">Unité de vente</th><th scope="col">Prix</th></tr>
      </thead>
      <tbody>
        {% for hi in site.data.pricing %}
        <tr class="table-{{ hi.status }}"><th scope="row">{{ hi.category }}</th><td>{{ hi.article }}</td><td>{{ hi.unity }}</td><td>{{ hi.value }}</td></tr>
        {% endfor %}
      </tbody>
    </table>
  </div>
</section>

<section class="section">
  <div class="container-lg prose">
    <h2>Garantie</h2>
    <p>Les produits sont vendus en l'état, <span class="badge bg-warning">sans garantie commerciale</span>. Les retours sont acceptés uniquement pour les équipements électriques et électroniques en cas de panne matérielle, dans un délai d'une semaine et sur présentation du ticket de caisse. Un avoir valable 3 mois est alors remis.</p>

    <h2>Paiement</h2>
    <p>Le paiement se fait en <span class="badge bg-success">espèces</span>, par <span class="badge bg-success">virement instantané</span> ou par <span class="badge bg-success">carte bancaire</span>. Nous n'acceptons pas les <span class="badge bg-danger">chèques</span>.</p>
    <p>Pour un achat à retrait différé, le paiement se fait à la caisse et le retrait sur le quai de déchargement, après justification du paiement. Les achats non retirés sont remis en vente sans remboursement au bout d'une semaine.</p>

    <h2>Livraison</h2>
    <p>La livraison est <span class="badge bg-warning">payante</span> : elle comprend le kilométrage et le temps de travail (chargement, trajet, déchargement à domicile). Le responsable de la livraison <span class="badge bg-warning">peut la refuser</span> s'il estime que les conditions de <span class="badge bg-warning">sécurité</span> ne sont pas réunies — charges trop lourdes sans ascenseur, accès véhicule limité nécessitant trop de portage, etc.</p>
  </div>
</section>
