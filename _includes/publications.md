{% assign peer_reviewed = site.data.publications.main | where_exp: "paper", "paper.conference_short != 'arXiv'" %}
{% assign preprints = site.data.publications.main | where: "conference_short", "arXiv" %}

<header class="page-head">
  {% include wash.html id="page" seed=5 class="wash-page" %}
  <div class="wrap page-head-inner">
  <h1>Publications</h1>
  <div class="page-tools">
    <div class="pub-tabs" role="group" aria-label="Show publications">
      <button class="pub-tab" type="button" data-filter="all" aria-pressed="true">All</button>
      <button class="pub-tab" type="button" data-filter="peer" aria-pressed="false">Peer-reviewed</button>
      <button class="pub-tab" type="button" data-filter="preprint" aria-pressed="false">Preprints</button>
    </div>
    <div class="page-notes">
      <p class="page-note"><sup>*</sup> Equal contribution</p>
      <a class="view-more" href="{{ site.google_scholar }}" target="_blank" rel="noopener">Google Scholar<span class="link-external" aria-hidden="true">↗</span></a>
    </div>
  </div>
  </div>
</header>

<section class="sec wrap" data-group="peer" aria-labelledby="peer-heading">
  {% include sec-head.html id="peer-heading" title="Peer-reviewed" count=peer_reviewed.size %}
  <ol class="pub-list" role="list">
    {% for paper in peer_reviewed %}{% include paper.html paper=paper full=true %}{% endfor %}
  </ol>
</section>

{% if preprints.size > 0 %}
<section class="sec wrap" data-group="preprint" aria-labelledby="preprint-heading">
  {% include sec-head.html id="preprint-heading" title="Preprints" count=preprints.size %}
  <ol class="pub-list" role="list">
    {% for paper in preprints %}{% include paper.html paper=paper full=true %}{% endfor %}
  </ol>
</section>
{% endif %}
