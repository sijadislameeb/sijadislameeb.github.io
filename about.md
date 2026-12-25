---
layout: page
title: "About Me"
breadcrumb: "About"
eyebrow: "Biography · Education · Research Interests"
lede: "PhD student in Ecology and Evolutionary Biology at Texas A&M University, integrating molecular ecology, population genomics, and evolutionary biology."
description: "About Sijad Islam, PhD Student in Ecology and Evolutionary Biology at Texas A&M University (BSc and MSc Zoology, Jahangirnagar University)."
permalink: /about/
last_modified_at: 2026-12-25
---

<div class="about-grid">
  <div>
    <p>I am a PhD student in Ecology and Evolutionary Biology at Texas A&amp;M University. My research integrates molecular ecology, population genomics, and evolutionary biology to investigate biological invasions, population connectivity, and biodiversity conservation.</p>
    <p>My doctoral research focuses on the evolutionary and population genomic processes associated with marine biological invasions, particularly introduction history, gene flow, and hybridization in supralittoral isopods. My broader research interests include wildlife conservation genetics, molecular species identification, and the application of genomic tools to biodiversity research.</p>
    <p>Before joining Texas A&amp;M University, I completed my undergraduate and master's studies in Zoology at Jahangirnagar University, Bangladesh, where my research involved DNA barcoding, molecular phylogenetics, and biodiversity assessment.</p>
  </div>
  <figure class="about-photo">
    <img src="{{ '/assets/images/sijad-islam-portrait.jpg' | relative_url }}" alt="Sijad Islam during fieldwork in a riverine habitat" loading="lazy">
    <figcaption>Sijad Islam · Ecological fieldwork</figcaption>
  </figure>
</div>

## Education

{% for edu in site.data.cv.education %}
<div class="entry-row">
  <div class="entry-date">{{ edu.period }}</div>
  <div class="entry-body">
    <strong>{{ edu.degree }}</strong>
    <p>{{ edu.institution }}<br><span class="faint">{{ edu.note }}</span></p>
  </div>
</div>
{% endfor %}

## Research Interests

- Population genomics
- Invasion genomics
- Conservation genetics
- Evolutionary biology
- Molecular systematics
- Biodiversity conservation

## Profiles & Links

<div class="profile-links-row" style="border-bottom:0;margin-top:12px;">
  <a class="icon-link" href="{{ site.author.tamu_profile }}" target="_blank" rel="noopener">{% include icons.html name='scholar' %}<span>TAMU EEB Profile</span></a>
  <a class="icon-link" href="{{ site.author.google_scholar }}" target="_blank" rel="noopener">{% include icons.html name='scholar' %}<span>Google Scholar</span></a>
  <a class="icon-link" href="{{ site.author.orcid }}" target="_blank" rel="noopener">{% include icons.html name='orcid' %}<span>ORCID</span></a>
  <a class="icon-link" href="{{ site.author.github }}" target="_blank" rel="noopener">{% include icons.html name='github' %}<span>GitHub</span></a>
  <a class="icon-link" href="{{ site.author.linkedin }}" target="_blank" rel="noopener">{% include icons.html name='linkedin' %}<span>LinkedIn</span></a>
  <a class="icon-link" href="{{ site.author.researchgate }}" target="_blank" rel="noopener">{% include icons.html name='researchgate' %}<span>ResearchGate</span></a>
  <a class="icon-link" href="mailto:{{ site.author.email }}">{% include icons.html name='email' %}<span>{{ site.author.email }}</span></a>
</div>

<p class="inline-actions">
  <a href="{{ '/research/' | relative_url }}">Explore my research →</a>
  <a href="{{ '/cv/' | relative_url }}">View Academic CV →</a>
</p>
