<section class="section" aria-labelledby="selected-heading">
  <header class="section-head"><span class="section-no" aria-hidden="true">01</span><h2 id="selected-heading">Selected Publications</h2></header>
  <div class="section-body">
    <ol class="pub-list" role="list">
      {% assign selected_count = 0 %}
      {% for paper in site.data.publications.main %}
      {% unless paper.title == "IMPACTNet: Unifying Auto-bidding in End-to-End Merged Auctions" %}
      {% unless paper.selected == false %}
      {% if selected_count < 3 %}
      {% assign selected_count = selected_count | plus: 1 %}
      {% include paper.html paper=paper %}
      {% endif %}
      {% endunless %}
      {% endunless %}
      {% endfor %}
    </ol>
    <a class="section-more" href="{{ "/publications/" | relative_url }}">All publications <span aria-hidden="true">→</span></a>
  </div>
</section>
