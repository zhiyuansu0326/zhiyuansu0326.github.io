---
layout: homepage
---

<header class="hero">
{% include hero-graphic.html %}

<figure class="hero-figure">
<img class="hero-portrait" src="{{ site.avatar | relative_url }}" alt="Portrait of {{ site.title }}" width="560" height="560">
<figcaption>Durham, North Carolina</figcaption>
</figure>

<div class="hero-copy">
<h1 class="hero-name">{{ site.title }}</h1>

<div class="hero-bio" markdown="1">

I am a Ph.D. student in Electrical and Computer Engineering at [Duke University](https://www.duke.edu/){:target="_blank" rel="noopener"}, under the joint supervision of [Prof. Vahid Tarokh](https://people.duke.edu/~vt45/){:target="_blank" rel="noopener"} and [Prof. Xiang Cheng](https://sites.google.com/berkeley.edu/xiangcheng/home){:target="_blank" rel="noopener"}. I obtained my B.Eng. in Artificial Intelligence from [Renmin University of China](https://www.ruc.edu.cn/){:target="_blank" rel="noopener"}, working closely with [Prof. Xiao Zhang](https://pinkfloyd1989.github.io/ZHANG-Xiao/){:target="_blank" rel="noopener"} and [Prof. Qi Qi](https://gsai.ruc.edu.cn/english/qiqi){:target="_blank" rel="noopener"}. My research interests include reinforcement learning, LLM post-training, generative AI, and decision intelligence.

</div>

<p class="hero-note"><strong>I’m actively seeking a Summer 2027 internship</strong> in LLM post-training, generative models, reinforcement learning, or agentic AI. If you’re interested in working with me, don't hesitate to reach out at <a href="mailto:zhiyuan.j.su@duke.edu">zhiyuan.j.su@duke.edu</a>!</p>

{% include profile-links.html %}
</div>
</header>

{% include_relative _includes/selected-publications.md %}

{% include_relative _includes/news.md %}

{% include_relative _includes/education.md %}

{% include_relative _includes/experience.md %}

{% include_relative _includes/services.md %}

{% include_relative _includes/contact.md %}
