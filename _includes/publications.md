{% assign peer_reviewed = site.data.publications.main | where_exp: "paper", "paper.conference_short != 'arXiv'" %}
{% assign preprints = site.data.publications.main | where: "conference_short", "arXiv" %}

<header class="page-header">
  <h1>Publications</h1>
  <p>* Equal contribution · <a href="{{ site.google_scholar }}" target="_blank" rel="noopener">Google Scholar</a></p>
</header>

<section class="section" aria-labelledby="peer-heading">
  <header class="section-head"><span class="section-no" aria-hidden="true">01</span><h2 id="peer-heading">Peer-reviewed<span class="section-count">{{ peer_reviewed.size }}</span></h2></header>
  <div class="section-body">
    <ol class="pub-list" role="list">
      {% for paper in peer_reviewed %}{% include paper.html paper=paper full=true %}{% endfor %}
    </ol>
  </div>
</section>

{% if preprints.size > 0 %}
<section class="section" aria-labelledby="preprint-heading">
  <header class="section-head"><span class="section-no" aria-hidden="true">02</span><h2 id="preprint-heading">Preprints<span class="section-count">{{ preprints.size }}</span></h2></header>
  <div class="section-body">
    <ol class="pub-list" role="list">
      {% for paper in preprints %}{% include paper.html paper=paper full=true %}{% endfor %}
    </ol>
  </div>
</section>
{% endif %}
