---
layout: page
title: "Beyond the Lab"
eyebrow: "Science Communication Blog"
lede: "Evolution in Action, Told Through Surprising Animals."
description: "Beyond the Lab — science communication blog by Sijad Islam exploring evolution, genetics, biodiversity, and conservation through evidence-based animal stories."
permalink: /beyond-the-lab/
last_modified_at: 2026-12-25
---

<p>Nature is full of extraordinary stories. From cockroaches evolving resistance to insecticides to fish adapting to polluted waters, evolution is happening all around us. <em>Beyond the Lab</em> explores the surprising science behind animals, genetics, biodiversity, and survival — one evidence-based story at a time.</p>

<p class="inline-actions" style="margin-bottom:20px;">
  <a href="{{ '/feed.xml' | relative_url }}">{% include icons.html name='rss' %} RSS Feed</a>
</p>

{% assign featured = site.posts | where: "featured", true | first %}
{% if featured %}
  <section class="spotlight spotlight-teal" aria-labelledby="featured-post-heading">
    <p class="eyebrow">Featured Article · {{ featured.date | date: "%B %-d, %Y" }}</p>
    <h2 id="featured-post-heading"><a href="{{ featured.url | relative_url }}">{{ featured.title }}</a></h2>
    <p>{{ featured.subtitle }}</p>
    <p class="inline-actions"><a href="{{ featured.url | relative_url }}">Read article →</a></p>
  </section>
{% endif %}

<div class="filter-bar" role="region" aria-label="Filter articles">
  <label for="blog-search" class="sr-only">Search articles</label>
  <input type="search" id="blog-search" class="filter-input" aria-label="Search Beyond the Lab articles" placeholder="Search articles, species, or topics…">
  <label for="blog-category-filter" class="sr-only">Filter by category</label>
  <select id="blog-category-filter" class="filter-select" aria-label="Filter articles by category">
    <option value="all">All categories</option>
    {% assign cats = site.posts | map: "category" | uniq | sort %}
    {% for c in cats %}
      <option value="{{ c }}">{{ c }}</option>
    {% endfor %}
  </select>
  <span id="blog-count" class="mono faint" style="font-size:11px;margin-left:auto;" aria-live="polite"></span>
</div>

<h2>Articles</h2>

<ul class="post-list">
  {% for post in site.posts %}
    <li class="post-card post-card-with-thumb" data-blog-card data-category="{{ post.category }}">
      {% if post.image %}
        <a href="{{ post.url | relative_url }}" class="post-thumb-link" aria-hidden="true" tabindex="-1">
          <img class="post-thumb" src="{{ post.image | relative_url }}" alt="" loading="lazy">
        </a>
      {% endif %}
      <div>
        <div class="post-meta">
          {% if post.category %}<span class="post-cat">{{ post.category }}</span>{% endif %}
          <span>{{ post.date | date: "%B %-d, %Y" }}</span>
          <span>{{ post.read_time | default: 5 }} min read</span>
        </div>
        <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
        <p class="post-excerpt">{{ post.subtitle }}</p>
        {% if post.tags %}
          <div class="post-tags">
            {% for tag in post.tags %}
              <span class="tag">{{ tag }}</span>
            {% endfor %}
          </div>
        {% endif %}
      </div>
    </li>
  {% endfor %}
</ul>
