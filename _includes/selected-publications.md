<section class="sec wrap" aria-labelledby="selected-heading">
  {% include sec-head.html id="selected-heading" title="Selected Publications" more="/publications/" %}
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
</section>
