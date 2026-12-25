---
layout: page
title: "Data and Tools"
eyebrow: "Computational Biology · Workflows · Open Resources"
lede: "Public repositories, reproducible bioinformatics workflows, and molecular datasets supporting evolutionary genomics and biodiversity research."
description: "Public computational biology repositories, bioinformatics workflows, and molecular datasets from Sijad Islam."
permalink: /data-and-tools/
last_modified_at: 2026-12-25
---

{% for cat in site.data.tools.categories %}
  <h2>{{ cat.name }}</h2>
  <div class="item-grid">
    {% for item in cat.items %}
      <div class="item-box">
        <h3>
          {% if item.url contains 'http' %}
            <a href="{{ item.url }}" target="_blank" rel="noopener">{{ item.name }} ↗</a>
          {% elsif item.url != "" %}
            <a href="{{ item.url | relative_url }}">{{ item.name }} →</a>
          {% else %}
            {{ item.name }}
          {% endif %}
        </h3>
        <p style="margin-bottom:8px;">
          <span class="status-tag {% if item.url != '' %}published{% else %}ongoing{% endif %}">{{ item.status }}</span>
        </p>
        <p>{{ item.description }}</p>
      </div>
    {% endfor %}
  </div>
{% endfor %}

<p class="inline-actions">
  <a href="{{ site.author.github }}" target="_blank" rel="noopener">Browse GitHub profile →</a>
  <a href="{{ '/publications/' | relative_url }}">View publications →</a>
</p>
