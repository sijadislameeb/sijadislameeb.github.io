---
layout: page
title: "News and Updates"
eyebrow: "Milestones · Publications · Teaching · Outreach"
lede: "Academic updates, publications, teaching activities, leadership roles, and science communication."
description: "News, publications, teaching updates, and academic milestones from Sijad Islam at Texas A&M University."
permalink: /news/
last_modified_at: 2026-12-25
---

{% for entry in site.data.news.entries %}
  <div class="entry-row">
    <div class="entry-date">{{ entry.display_date }}</div>
    <div class="entry-body">
      <span class="status-tag" style="margin-bottom:4px;">{{ entry.category }}</span><br>
      <strong>{% if entry.url %}<a href="{{ entry.url | relative_url }}">{{ entry.title }}</a>{% else %}{{ entry.title }}{% endif %}</strong>
      <p>{{ entry.detail }}</p>
    </div>
  </div>
{% endfor %}
