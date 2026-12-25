---
layout: page
title: "Teaching and Mentoring"
eyebrow: "Instruction & Student Mentoring"
lede: "Graduate teaching assistantships at Texas A&M University and prior undergraduate mentoring and biology instruction in Bangladesh."
description: "Teaching assistantships (BIOL 112, BIOL 403) at Texas A&M University and undergraduate mentoring experience of Sijad Islam."
permalink: /teaching/
last_modified_at: 2026-12-25
---

## Texas A&amp;M University

{% for t in site.data.teaching.tamu %}
<div class="entry-row">
  <div class="entry-date">{{ t.term }}</div>
  <div class="entry-body">
    <strong>{{ t.role }}, {{ t.course }} — {{ t.title }}</strong>
    <p>{{ t.institution }}</p>
  </div>
</div>
{% endfor %}

## Jahangirnagar University &amp; Prior Teaching

{% for t in site.data.teaching.previous %}
<div class="entry-row">
  <div class="entry-date">{{ t.term }}</div>
  <div class="entry-body">
    <strong>{{ t.title }}</strong>
    <p>{{ t.role }} · {{ t.institution }}{% if t.note %}<br>{{ t.note }}{% endif %}</p>
  </div>
</div>
{% endfor %}

<section class="spotlight" style="margin-top:32px;">
  <p class="eyebrow">Future Resources</p>
  <h3>Course notes &amp; educational materials</h3>
  <p>This page is structured to host future teaching materials, syllabi, bioinformatics workshop guides, and mentoring resources as they are developed.</p>
</section>
