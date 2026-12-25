{% for link in site.data.navigation.main %}
  <a class="nav-link{% if link.title == "CV" %} nav-cv{% endif %}" href="{{ link.url | relative_url }}"{% if page.url == link.url %} aria-current="page"{% endif %}{% if link.new_tab %} target="_blank" rel="noopener"{% endif %}>{{ link.title }}{% if link.new_tab %} <span aria-hidden="true">↗</span>{% endif %}</a>
{% endfor %}
