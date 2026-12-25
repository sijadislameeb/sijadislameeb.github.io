---
layout: page
title: "Publications"
eyebrow: "Peer-Reviewed Articles & Conference Presentations"
lede: "Peer-reviewed journal articles and conference presentations verified against official publisher records, Crossref DOI metadata, and ORCID."
description: "Peer-reviewed publications and conference presentations by Sijad Islam in DNA barcoding, molecular systematics, and evolutionary biology, with DOIs and BibTeX."
permalink: /publications/
last_modified_at: 2026-12-25
---

<div class="profile-links-row" style="margin-bottom:18px;padding-bottom:16px;">
  <a class="icon-link" href="{{ site.author.google_scholar }}" target="_blank" rel="noopener">{% include icons.html name='scholar' %}<span>Google Scholar</span></a>
  <a class="icon-link" href="{{ site.author.orcid }}" target="_blank" rel="noopener">{% include icons.html name='orcid' %}<span>ORCID</span></a>
  <a class="icon-link" href="{{ site.author.researchgate }}" target="_blank" rel="noopener">{% include icons.html name='researchgate' %}<span>ResearchGate</span></a>
</div>

<div class="filter-bar" role="region" aria-label="Filter publications">
  <label for="pub-search" class="sr-only">Filter publications by keyword, author, or journal</label>
  <input type="search" id="pub-search" class="filter-input" aria-label="Filter publications by keyword, author, journal, or DOI" placeholder="Search title, author, journal, or DOI…">
  <label for="pub-year-filter" class="sr-only">Filter by year</label>
  <select id="pub-year-filter" class="filter-select" aria-label="Filter publications by year">
    <option value="all">All years</option>
    <option value="2025">2025</option>
    <option value="2024">2024</option>
    <option value="2023">2023</option>
  </select>
  <label for="pub-type-filter" class="sr-only">Filter by publication type</label>
  <select id="pub-type-filter" class="filter-select" aria-label="Filter publications by type">
    <option value="all">All types</option>
    <option value="Journal Article">Journal Articles</option>
    <option value="Conference Presentation">Conference Presentations</option>
  </select>
  <span id="pub-count" class="mono faint" style="font-size:11px;margin-left:auto;" aria-live="polite"></span>
</div>

<h2>Peer-Reviewed Journal Articles</h2>

{% assign years = site.data.publications.articles | map: "year" | uniq | sort | reverse %}
{% for y in years %}
  <section data-year-group="{{ y }}">
    <h3 class="pub-year-heading">{{ y }}</h3>
    <ul class="pub-list">
      {% assign y_pubs = site.data.publications.articles | where: "year", y %}
      {% for pub in y_pubs %}
        <li class="pub-entry" id="{{ pub.id }}" data-pub-entry data-year="{{ pub.year }}" data-type="{{ pub.type }}">
          <div class="pub-year">{{ pub.year }}{% if pub.first_author %}<br><span class="status-tag published" style="margin-top:4px;font-size:9px;">1st</span>{% endif %}</div>
          <div>
            <p class="pub-title">
              {% if pub.doi %}<a href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}
            </p>
            <p class="pub-authors">
              {% for a in pub.authors %}{% if a == 'Islam, S.' %}<strong>{{ a }}</strong>{% else %}{{ a }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}
            </p>
            <p class="pub-venue">
              <em>{{ pub.journal }}</em>, {{ pub.volume }}({{ pub.issue }}), {{ pub.pages }}.
            </p>
            {% capture formatted_citation %}{{ pub.authors | join: ", " }} ({{ pub.year }}). {{ pub.title }}. {{ pub.journal }}, {{ pub.volume }}({{ pub.issue }}), {{ pub.pages }}. https://doi.org/{{ pub.doi }}{% endcapture %}
            <div class="pub-actions">
              {% if pub.doi %}
                <a href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener">DOI: {{ pub.doi }}</a>
              {% endif %}
              {% if pub.oa_url != "" %}
                <a href="{{ pub.oa_url }}" target="_blank" rel="noopener">Open Access</a>
              {% endif %}
              <button type="button" data-copy-text="{{ formatted_citation | escape }}">Copy citation</button>
              <button type="button" data-toggle-bib="bib-{{ pub.id }}" aria-expanded="false">BibTeX</button>
            </div>
            <pre class="pub-bibtex" id="bib-{{ pub.id }}" hidden>{{ pub.bibtex | strip }}</pre>
          </div>
        </li>
      {% endfor %}
    </ul>
  </section>
{% endfor %}

<section data-year-group="2023-conf" style="margin-top:34px;">
  <h2>Conference Presentations</h2>
  <ul class="pub-list">
    {% for conf in site.data.publications.conferences %}
      <li class="pub-entry" data-pub-entry data-year="{{ conf.year }}" data-type="{{ conf.type }}">
        <div class="pub-year">{{ conf.year }}</div>
        <div>
          <p class="pub-title">{{ conf.title }}</p>
          <p class="pub-authors">
            {% for a in conf.authors %}{% if a == 'Islam, S.' %}<strong>{{ a }}</strong>{% else %}{{ a }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}
          </p>
          <p class="pub-venue"><em>{{ conf.venue }}</em></p>
        </div>
      </li>
    {% endfor %}
  </ul>
</section>
