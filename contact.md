---
layout: page
title: "Contact"
eyebrow: "Correspondence & Academic Profiles"
lede: "Welcome inquiries regarding research collaboration, population and conservation genomics, teaching, and science communication."
description: "Contact Sijad Islam at Texas A&M University (sijad_islam@tamu.edu) and connect via Google Scholar, ORCID, LinkedIn, GitHub, and ResearchGate."
permalink: /contact/
last_modified_at: 2026-12-25
---

<div class="contact-grid">
  <div class="item-box">
    <p class="eyebrow" style="margin-bottom:6px;">Affiliation</p>
    <h3 style="margin-top:0;">{{ site.author.name }}</h3>
    <p>
      {{ site.author.position }}<br>
      {{ site.author.institution }}<br>
      {{ site.author.location }}
    </p>
    <p class="mono" style="font-size:12px;">
      <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
    </p>
  </div>

  <div class="item-box">
    <p class="eyebrow" style="margin-bottom:6px;">Academic &amp; Professional Profiles</p>
    <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;">
      <li><a class="icon-link" href="{{ site.author.google_scholar }}" target="_blank" rel="noopener">{% include icons.html name='scholar' %}<span>Google Scholar</span></a></li>
      <li><a class="icon-link" href="{{ site.author.orcid }}" target="_blank" rel="noopener">{% include icons.html name='orcid' %}<span>ORCID (0009-0000-0118-8111)</span></a></li>
      <li><a class="icon-link" href="{{ site.author.github }}" target="_blank" rel="noopener">{% include icons.html name='github' %}<span>GitHub (@sijadislameeb)</span></a></li>
      <li><a class="icon-link" href="{{ site.author.linkedin }}" target="_blank" rel="noopener">{% include icons.html name='linkedin' %}<span>LinkedIn</span></a></li>
      <li><a class="icon-link" href="{{ site.author.researchgate }}" target="_blank" rel="noopener">{% include icons.html name='researchgate' %}<span>ResearchGate</span></a></li>
      <li><a class="icon-link" href="{{ site.author.tamu_profile }}" target="_blank" rel="noopener">{% include icons.html name='scholar' %}<span>Texas A&amp;M EEB Directory</span></a></li>
    </ul>
  </div>
</div>

<p class="muted" style="font-size:0.93rem;">
  Please reach out directly via institutional email for academic correspondence, collaboration ideas, or questions about published work and science communication. No third-party contact forms are used on this site.
</p>
