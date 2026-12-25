---
layout: page
title: "Academic CV"
breadcrumb: "CV"
eyebrow: "Curriculum Vitae"
lede: "Education, research experience, publications, teaching, awards, service, and technical skills."
description: "Academic Curriculum Vitae of Sijad Islam, PhD Student in Ecology and Evolutionary Biology at Texas A&M University, with downloadable PDF."
permalink: /cv/
last_modified_at: 2026-12-25
---

<p class="cv-download-bar">
  {% if site.data.cv.pdf_available and site.data.cv.pdf_url != "" %}
    <a class="cv-download-btn" href="{{ site.data.cv.pdf_url | relative_url }}" download>Download CV (PDF) ↓</a>
    <button type="button" class="chrome-btn" onclick="window.print()" style="height:36px;">Print view</button>
  {% endif %}
</p>

<h2>Education</h2>
{% for edu in site.data.cv.education %}
  <div class="entry-row">
    <div class="entry-date">{{ edu.period }}</div>
    <div class="entry-body">
      <strong>{{ edu.degree }}</strong>
      <p>{{ edu.institution }}<br><span class="faint">{{ edu.note }}</span></p>
    </div>
  </div>
{% endfor %}

<h2>Research Experience</h2>
{% for exp in site.data.cv.research_experience %}
  <div class="entry-row">
    <div class="entry-date">{{ exp.period }}</div>
    <div class="entry-body">
      <strong>{{ exp.role }}</strong>
      <p><em>{{ exp.institution }}</em></p>
      <ul style="margin:6px 0 0;padding-left:18px;font-size:0.93rem;color:var(--ink-muted);">
        {% for d in exp.details %}
          <li style="margin-bottom:4px;">{{ d }}</li>
        {% endfor %}
      </ul>
    </div>
  </div>
{% endfor %}

<h2>Peer-Reviewed Publications</h2>
<ol style="padding-left:20px;font-size:0.94rem;">
  {% for pub in site.data.publications.articles %}
    <li style="margin-bottom:10px;">
      {% for a in pub.authors %}{% if a == 'Islam, S.' %}<strong>{{ a }}</strong>{% else %}{{ a }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}
      ({{ pub.year }}). {{ pub.title }}. <em>{{ pub.journal }}</em>, {{ pub.volume }}({{ pub.issue }}), {{ pub.pages }}.
      {% if pub.doi %}<a href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener">https://doi.org/{{ pub.doi }}</a>{% endif %}
    </li>
  {% endfor %}
</ol>

<h2>Conference Presentations</h2>
<ul style="padding-left:20px;font-size:0.94rem;">
  {% for conf in site.data.publications.conferences %}
    <li style="margin-bottom:8px;">
      {% for a in conf.authors %}{% if a == 'Islam, S.' %}<strong>{{ a }}</strong>{% else %}{{ a }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}
      ({{ conf.year }}). {{ conf.title }}. <em>{{ conf.venue }}</em>.
    </li>
  {% endfor %}
</ul>

<h2>Teaching Experience</h2>
{% for t in site.data.teaching.tamu %}
  <div class="entry-row">
    <div class="entry-date">{{ t.term }}</div>
    <div class="entry-body"><strong>{{ t.role }}, {{ t.course }} — {{ t.title }}</strong><p>{{ t.institution }}</p></div>
  </div>
{% endfor %}
{% for t in site.data.teaching.previous %}
  <div class="entry-row">
    <div class="entry-date">{{ t.term }}</div>
    <div class="entry-body"><strong>{{ t.role }} — {{ t.title }}</strong><p>{{ t.institution }}</p></div>
  </div>
{% endfor %}

<h2>Awards &amp; Fellowships</h2>
{% for award in site.data.cv.awards %}
  <div class="entry-row">
    <div class="entry-date">{{ award.year }}</div>
    <div class="entry-body"><strong>{{ award.title }}</strong><p>{{ award.detail }}</p></div>
  </div>
{% endfor %}

<h2>Service &amp; Leadership</h2>
{% for s in site.data.cv.service %}
  <div class="entry-row">
    <div class="entry-date">{{ s.period }}</div>
    <div class="entry-body"><strong>{{ s.role }}</strong><p>{{ s.institution }} — {{ s.detail }}</p></div>
  </div>
{% endfor %}

<h2>Technical &amp; Research Skills</h2>
<ul class="kv-list" style="margin-top:12px;">
  {% for sk in site.data.cv.skills %}
    <li>
      <span class="kv-key">{{ sk.category }}</span>
      <span>{{ sk.items }}</span>
    </li>
  {% endfor %}
</ul>
