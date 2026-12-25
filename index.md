---
layout: default
title: "Home"
description: "Sijad Islam, PhD Student in Ecology and Evolutionary Biology at Texas A&M University. Population genomics, invasion genomics, and conservation genetics."
image: "/assets/images/sijad-islam-lab.jpg"
image_alt: "Sijad Islam conducting laboratory research."
last_modified_at: 2026-12-25
---
<p class="crumb">
  <span class="tamu-tag">Texas A&amp;M University</span>
  <span aria-hidden="true">·</span>
  <span>Ecology &amp; Evolutionary Biology</span>
</p>

<header class="home-hero">
  <div>
    <p class="eyebrow">Population Genomics · Invasion Biology · Biodiversity</p>
    <h1 class="title">Exploring biodiversity through evolution and genomics.</h1>
    <p class="home-hero-meta">
      <strong>{{ site.author.name }}</strong> · {{ site.author.position }}<br>
      {{ site.author.institution }}, {{ site.author.location }}
    </p>
    <p class="lede" style="margin-bottom:0;">
      Understanding biological invasions, population connectivity, and biodiversity conservation through molecular ecology and population genomics.
    </p>
  </div>

  <figure class="hero-figure hero-figure-lab">
    <img class="hero-lab-img" src="{{ '/assets/images/sijad-islam-lab.jpg' | relative_url }}" alt="Sijad Islam conducting laboratory research." width="800" height="600" loading="eager">
    <figcaption>Sijad Islam · Laboratory research</figcaption>
  </figure>
</header>

<div class="profile-links-row" aria-label="Academic and professional links">
  <a class="icon-link" href="mailto:{{ site.author.email }}">
    {% include icons.html name='email' %}<span>{{ site.author.email }}</span>
  </a>
  <a class="icon-link" href="{{ site.author.google_scholar }}" target="_blank" rel="noopener">
    {% include icons.html name='scholar' %}<span>Google Scholar</span>
  </a>
  <a class="icon-link" href="{{ site.author.orcid }}" target="_blank" rel="noopener">
    {% include icons.html name='orcid' %}<span>ORCID</span>
  </a>
  <a class="icon-link" href="{{ site.author.github }}" target="_blank" rel="noopener">
    {% include icons.html name='github' %}<span>GitHub</span>
  </a>
  <a class="icon-link" href="{{ site.author.linkedin }}" target="_blank" rel="noopener">
    {% include icons.html name='linkedin' %}<span>LinkedIn</span>
  </a>
  <a class="icon-link" href="{{ site.author.researchgate }}" target="_blank" rel="noopener">
    {% include icons.html name='researchgate' %}<span>ResearchGate</span>
  </a>
</div>

<figure class="coastal-banner">
  <img src="{{ '/assets/images/coast.webp' | relative_url }}" alt="Dark coastal rocks at the waterline surrounded by teal seawater and pale foam" loading="lazy">
  <figcaption>Coastal ecology &amp; population genomics · Life at the land–sea boundary</figcaption>
</figure>

<section aria-labelledby="themes-heading">
  <p class="eyebrow" style="margin-bottom:4px;">Research Themes</p>
  <h2 id="themes-heading" style="margin-top:0;">Three connected areas of inquiry</h2>
  <div class="route-grid">
    {% for theme in site.data.research.themes %}
      <a class="route-card" href="{{ theme.url | relative_url }}">
        <div class="route-card-head">
          <strong>{{ theme.title }}</strong>
          <span class="arrow" aria-hidden="true">↗</span>
        </div>
        <span class="desc">{{ theme.short_desc }}</span>
      </a>
    {% endfor %}
  </div>
</section>

<section class="spotlight" aria-labelledby="spotlight-heading">
  <p class="eyebrow">Featured Research · Ongoing Doctoral Work</p>
  <h2 id="spotlight-heading">Invasion &amp; population genomics of supralittoral isopods</h2>
  <p>
    My doctoral research at Texas A&amp;M University examines the evolutionary and population-genomic processes associated with marine biological invasions, focusing on introduction history, population connectivity, gene flow, hybridization, and environmental variation in supralittoral isopods (<em>Ligia exotica</em>).
  </p>
  <p class="inline-actions" style="margin-top:8px;">
    <a href="{{ '/research/invasion-genomics/' | relative_url }}">Explore Invasion Genomics →</a>
    <a href="{{ '/data-and-tools/' | relative_url }}">Data &amp; Tools →</a>
    <a href="{{ '/cv/' | relative_url }}">Academic CV →</a>
  </p>
</section>

<details class="accordion" open>
  <summary>
    <strong>Selected publications</strong>
    <span class="acc-meta">{{ site.data.publications.articles.size }} peer-reviewed</span>
  </summary>
  <div class="accordion-body">
    <ul class="pub-list">
      {% assign selected = site.data.publications.articles | where: "featured", true %}
      {% for pub in selected %}
        <li class="pub-entry">
          <div class="pub-year">{{ pub.year }}</div>
          <div>
            <p class="pub-title">
              {% if pub.doi %}<a href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}
            </p>
            <p class="pub-authors">
              {% for a in pub.authors %}{% if a == 'Islam, S.' %}<strong>{{ a }}</strong>{% else %}{{ a }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}
            </p>
            <p class="pub-venue"><em>{{ pub.journal }}</em>, {{ pub.volume }}({{ pub.issue }}), {{ pub.pages }}.</p>
          </div>
        </li>
      {% endfor %}
    </ul>
    <p class="inline-actions"><a href="{{ '/publications/' | relative_url }}">View all publications &amp; BibTeX →</a></p>
  </div>
</details>

<details class="accordion" open>
  <summary>
    <strong>Beyond the Lab</strong>
    <span class="acc-meta">Recent science communication</span>
  </summary>
  <div class="accordion-body">
    <p class="muted" style="margin-bottom:10px;"><em>{{ site.blog.subtitle }}</em></p>
    <ul class="post-list">
      {% for post in site.posts limit: 3 %}
        <li class="post-card" style="padding:14px 0;">
          <div class="post-meta">
            {% if post.category %}<span class="post-cat">{{ post.category }}</span>{% endif %}
            <span>{{ post.date | date: "%B %-d, %Y" }}</span>
          </div>
          <h3 style="font-size:1.05rem;margin:0 0 4px;"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
          <p class="post-excerpt" style="font-size:0.9rem;margin:0;">{{ post.subtitle }}</p>
        </li>
      {% endfor %}
    </ul>
    <p class="inline-actions"><a href="{{ '/beyond-the-lab/' | relative_url }}">Read all articles →</a></p>
  </div>
</details>

<details class="accordion">
  <summary>
    <strong>Recent news &amp; updates</strong>
    <span class="acc-meta">Milestones &amp; teaching</span>
  </summary>
  <div class="accordion-body">
    {% for entry in site.data.news.entries limit: 4 %}
      <div class="entry-row">
        <div class="entry-date">{{ entry.display_date }}</div>
        <div class="entry-body">
          <strong>{% if entry.url %}<a href="{{ entry.url | relative_url }}">{{ entry.title }}</a>{% else %}{{ entry.title }}{% endif %}</strong>
          <p>{{ entry.detail }}</p>
        </div>
      </div>
    {% endfor %}
    <p class="inline-actions"><a href="{{ '/news/' | relative_url }}">All news &amp; updates →</a></p>
  </div>
</details>
