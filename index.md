---
layout: home
title: Seconde Nature
description: Recyclerie solidaire du Cœur de Saintonge — réemploi, réparation et réutilisation d'objets de seconde main.
---

<section class="hero">
  <div class="container-lg">
    <span class="tag">Recyclerie · Cœur de Saintonge</span>
    <h1>Réemployer, <span class="rrr">Réparer</span>, Réutiliser.</h1>
    <p class="lead hero__lead">La recyclerie Seconde Nature. On collecte vos objets, on les remet en état et on les revend à petits prix — pour leur offrir une seconde vie plutôt que la déchèterie.</p>
    <div class="hero__actions">
      <a class="btn btn-tag" href="{{ "/contact/?motif=dons" | relative_url }}">Donner un objet</a>
      <a class="btn btn-primary" href="#venir">Voir les horaires</a>
      <a class="btn btn-ghost" href="{{ "/recycle" | relative_url }}">Visiter la recyclerie</a>
    </div>
  </div>
</section>

{% include application.html %}

<section class="section section--paper">
  <div class="container-lg">
    <div class="section__head center">
      <span class="tag tag--green">Nos objectifs</span>
      <h2>Moins jeter, mieux consommer</h2>
    </div>
    <div class="row g-4">
      <div class="col-md-4">
        <div class="feature">
          <h3>Sensibiliser</h3>
          <p>Donner aux habitant·es les clés de la réduction des déchets, par le réemploi du quotidien.</p>
        </div>
      </div>
      <div class="col-md-4">
        <div class="feature">
          <h3>Encourager</h3>
          <p>Rendre la consommation plus sobre et plus solidaire pour préserver l'environnement.</p>
        </div>
      </div>
      <div class="col-md-4">
        <div class="feature">
          <h3>Innover</h3>
          <p>Explorer de nouvelles façons de réemployer, avec des technologies ouvertes et durables.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="demarche">
  <div class="container-lg">
    <div class="section__head">
      <span class="tag">La démarche</span>
      <h2>Du don à la seconde vie, en quatre temps</h2>
      <p class="lead">Chaque objet suit le même chemin chez nous — de la collecte en déchèterie jusqu'à sa revente à prix solidaire.</p>
    </div>
    <div class="steps">
      {% for hi in site.data.missions %}
      <article class="step">
        <span class="step__num">{{ forloop.index | prepend: '0' }} / 0{{ site.data.missions.size }}</span>
        <h3>{{ hi.name }}</h3>
        <p>{{ hi.description }}</p>
        <a class="btn btn-ghost" href="{{ hi.link }}">{{ hi.link_note }}</a>
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<section class="section section--paper" id="venir">
  <div class="container-lg">
    <div class="section__head">
      <span class="tag tag--red">Nous rendre visite</span>
      <h2>Horaires d'ouverture</h2>
      <p class="lead">La recyclerie est ouverte au public aux créneaux ci-dessous. On vous accueille pour chiner, donner ou simplement découvrir le lieu.</p>
    </div>
    <div class="hours">
      <div class="hours__card">
        <h3>Venir nous voir</h3>
        <p class="addr">
          8, rue du Bouil Bleu<br>
          17250 Saint-Porchaire<br><br>
          asso.seconde.nature@gmail.com
        </p>
        <a class="btn btn-tag" href="{{ "/contact/" | relative_url }}">Nous écrire</a>
        <a class="btn btn-ghost" href="{{ "/plan/" | relative_url }}">Voir le plan</a>
      </div>
      <div class="hours__cal">
        <iframe title="Calendrier d'ouverture de la recyclerie" src="https://calendar.google.com/calendar/embed?height=700&wkst=2&ctz=Europe%2FParis&showPrint=0&mode=WEEK&src=NDQzMDBmZDg3ODcxMTM0YjM5ZTc5NTNkZDhkMTBjMzEyYmY5NTViNjllYmNkZTg1NGYwOGExYzYxYTJmZjg3YkBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&color=%230b8043" height="700" frameborder="0" scrolling="no"></iframe>
      </div>
    </div>
  </div>
</section>

<section class="section" id="video">
  <div class="container-lg">
    <div class="section__head center">
      <span class="tag">Reportage</span>
      <h2>Seconde Nature vue par France 3</h2>
    </div>
    <div class="media" style="max-width:840px;margin-inline:auto;">
      <video controls preload="metadata" poster="{{ "/assets/img/1.jpg" | relative_url }}">
        <source src="{{ "/assets/img/france3.mp4" | relative_url }}" type="video/mp4">
        Votre navigateur ne peut pas lire cette vidéo.
      </video>
    </div>
  </div>
</section>
