{% assign peer_reviewed = site.data.publications.main | where_exp: "paper", "paper.conference_short != 'arXiv'" %}
{% assign preprints = site.data.publications.main | where: "conference_short", "arXiv" %}

<header class="page-head">
  {% include wash.html id="page" seed=5 class="wash-page" %}
  <div class="wrap page-head-inner">
  <h1>Publications</h1>
  <div class="page-tools">
    <label class="select">
      <span class="sr-only">Show</span>
      <select id="pub-filter">
        <option value="all">All</option>
        <option value="peer">Peer-reviewed</option>
        <option value="preprint">Preprints</option>
      </select>
    </label>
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
