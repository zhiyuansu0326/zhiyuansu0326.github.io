<header class="page-head">
  {% include wash.html id="page" seed=5 class="wash-page" %}
  <div class="wrap page-head-inner">
  <h1>Friends</h1>
  </div>
</header>

<section class="sec wrap" aria-label="Friends">
  <ul class="friends" role="list">
    {% for friend in site.data.friends.main %}
    <li><p class="friend-name">{% if friend.url %}<a href="{{ friend.url }}" target="_blank" rel="noopener">{{ friend.name }}</a>{% else %}{{ friend.name }}{% endif %}</p><p class="friend-detail">{{ friend.detail }}</p></li>
    {% endfor %}
  </ul>
</section>
