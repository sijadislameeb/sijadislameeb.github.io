---
layout: page
title: "Research"
eyebrow: "Research Program"
lede: "Investigating biological invasions, genetic connectivity, and biodiversity using molecular ecology, population genomics, and phylogenetic systematics."
description: "Research program of Sijad Islam at Texas A&M University: invasion and population genomics, wildlife conservation genomics, and molecular systematics."
permalink: /research/
last_modified_at: 2026-12-25
---

My research spans three connected areas linking evolutionary processes, conservation applications, and biodiversity documentation. Each section clearly distinguishes **ongoing doctoral work**, **published research**, and **future research directions**.

<div class="route-grid" style="margin-top:20px;">
  {% for theme in site.data.research.themes %}
    <a class="route-card" href="{{ theme.url | relative_url }}">
      <div class="route-card-head">
        <strong>{{ theme.title }}</strong>
        <span class="arrow" aria-hidden="true">↗</span>
      </div>
      <span class="desc">{{ theme.short_desc }}</span>
      <span class="status-tag {% if theme.status contains 'Ongoing doctoral' %}ongoing{% elsif theme.status contains 'Published' %}published{% else %}planned{% endif %}" style="margin-top:10px;">{{ theme.status }}</span>
    </a>
  {% endfor %}
</div>

## Methodological Foundation

- **Field & specimen work:** Ecological surveys, invertebrate collection, specimen preservation, and biodiversity documentation.
- **Molecular biology:** DNA extraction, PCR, Sanger sequencing, and mitochondrial DNA barcoding (*COI*, *16S rRNA*).
- **Population & evolutionary genomics:** Reduced-representation sequencing workflows (RAD-seq / ddRAD-seq), population structure, gene flow, hybridization, and phylogenetic inference.
- **Computational tools:** R, Stacks, PLINK, ADMIXTURE, MEGA, BOLD Systems, NCBI BLAST, and GenBank curation.

<p class="inline-actions">
  <a href="{{ '/publications/' | relative_url }}">Related publications →</a>
  <a href="{{ '/data-and-tools/' | relative_url }}">Data &amp; Tools →</a>
</p>
