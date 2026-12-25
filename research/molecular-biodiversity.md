---
layout: page
title: "Molecular Biodiversity and Systematics"
parent_title: "Research"
parent_url: "/research/"
breadcrumb: "Molecular Biodiversity & Systematics"
eyebrow: "Research Theme · Published Research & Ongoing Interests"
lede: "Using DNA barcoding and molecular phylogenetics to identify species, resolve evolutionary relationships, and support biodiversity assessment and authentication."
description: "Molecular biodiversity, DNA barcoding (COI, 16S rRNA), and systematics research by Sijad Islam."
permalink: /research/molecular-biodiversity/
last_modified_at: 2026-12-25
---

<p><span class="status-tag published">Published research &amp; ongoing interests</span></p>

## Research Overview

During my undergraduate and master's training at Jahangirnagar University, Bangladesh, I worked in the DNA Barcoding Laboratory &amp; Butterfly Park and Research Centre to apply molecular markers to invertebrate biodiversity documentation, immature life-stage identification, and phylogenetic analysis.

## Scientific Background

Morphological identification can be difficult for immature life stages (such as eggs and caterpillars), cryptic taxa, and processed biological products. Reference DNA barcode libraries—particularly mitochondrial *COI* and *16S rRNA* sequences—provide reproducible tools for species identification, systematics, and wildlife or seafood authentication when paired with accurate voucher metadata.

## Focus Areas

- **DNA barcoding:** Reference sequence generation for moths, butterflies, caterpillars, dragonflies, and damselflies.
- **Molecular phylogenetics:** Evaluating genetic divergence and evolutionary relationships across taxonomic groups.
- **Species identification:** Linking difficult-to-identify life stages to reference databases.
- **Wildlife and seafood authentication:** Applying molecular identification concepts to traceability and conservation *(science communication &amp; future interest)*.

## Related Published Work

<ul class="pub-list">
  {% for pub in site.data.publications.articles %}
    <li class="pub-entry">
      <div class="pub-year">{{ pub.year }}</div>
      <div>
        <p class="pub-title"><a href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener">{{ pub.title }}</a></p>
        <p class="pub-authors">
          {% for a in pub.authors %}{% if a == 'Islam, S.' %}<strong>{{ a }}</strong>{% else %}{{ a }}{% endif %}{% unless forloop.last %}, {% endunless %}{% endfor %}
        </p>
        <p class="pub-venue"><em>{{ pub.journal }}</em>, {{ pub.volume }}({{ pub.issue }}), {{ pub.pages }}. <a href="https://doi.org/{{ pub.doi }}" target="_blank" rel="noopener">DOI</a></p>
      </div>
    </li>
  {% endfor %}
</ul>

## Related Resources & Science Communication

- Public GitHub repository: [Phylogenetics](https://github.com/sijadislameeb/Phylogenetics)
- Beyond the Lab: [Is the Fish on Your Plate Really What the Menu Says?]({{ '/beyond-the-lab/2026/12/fish-on-your-plate-seafood-dna-barcoding/' | relative_url }})
