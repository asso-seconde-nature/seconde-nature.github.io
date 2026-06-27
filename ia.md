---
layout: home
title: Projet IA
description: "Automatiser la gestion des stocks de la recyclerie grâce à l'IA."
---
<section class="page-hero">
  <div class="container-lg">
    <span class="tag">Projet · IA</span>
    <h1>Automatiser les stocks grâce à l'IA.</h1>
    <p class="lead">Référencer chaque objet prend du temps. On teste l'intelligence artificielle pour l'accélérer, photo après photo.</p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="section__head"><span class="tag tag--red">Le constat</span><h2>La problématique</h2></div>
    <ul class="list-center">
      <li>Gérer les stocks et répondre aux obligations des éco-organismes demande beaucoup d'informations par article.</li>
      <li>Compter au moins 2 min par article : photo, carnet papier, puis saisie informatique.</li>
      <li>Une personne n'est pas toujours disponible pour gérer les apports ni saisir les infos.</li>
    </ul>
  </div>
</section>

<section class="section section--paper">
  <div class="container-lg">
    <div class="section__head"><span class="tag tag--green">Phase 1</span><h2>De la photo à la fiche, automatiquement</h2></div>
    <ul class="list-center">
      <li>Photographier les articles et demander à Mistral d'en dresser la liste avec descriptions.</li>
      <li>Calculer le prix de vente à partir du prix du neuf, par un algorithme dédié.</li>
      <li>Injecter automatiquement les informations en stock.</li>
    </ul>
    <p style="text-align:center;margin-top:1.2rem;"><img src="{{ "/assets/img/mistral_objets.png" | relative_url }}" alt="Détection d'objets sur une photo par l'IA" style="width:100%;"></p>
  </div>
</section>

<section class="section">
  <div class="container-lg">
    <div class="section__head"><span class="tag">Phase 2</span><h2>Compter les entrées et sorties à la caméra</h2></div>
    <ul class="list-center">
      <li>Connecter nos caméras pour déduire les stocks entrants et sortants, par détection d'objets.</li>
    </ul>
    <p style="text-align:center;margin-top:1.2rem;"><img src="{{ "/assets/img/person_truck.png" | relative_url }}" alt="Détection d'objets au déchargement d'un camion" style="width:100%;"></p>
  </div>
</section>
