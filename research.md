---
layout: default
title: Research
nav_key: research
permalink: /research/
lang: en
alternate_url: /ja/research/
description: "Selected publications by Alvin Ka Yue Li on KAGRA, gravitational-wave lensing, TESLA and TESLA-X, with links to the journal articles and preprints."
summary:
  - ["Primary areas", "Low-latency detection, gravitational-wave lensing, sky localization"]
  - { label: "LVK roles", roles: [alerts, lensing] }
  - ["Methods", "Targeted searches with TESLA and TESLA-X, real-time analysis with GstLAL, joint analysis of multiple signals"]
---

# Research

<p class="lead">How quickly can we tell astronomers where a merger occurred? Could a faint signal be a second image of a merger we have already seen? I develop methods to answer both questions using data from gravitational-wave detectors around the world.</p>

<a href="#publications">Jump to selected publications</a>

{% include summary.html %}

## Research Directions

{% include topics.html %}

<h2 id="publications"><span id="selected-publications">Selected Publications</span></h2>

<div class="link-row">
  <a href="https://researchmap.jp/alvinli/published_papers?lang=en">Publications on researchmap ↗</a>
  <a href="{{ '/interests/' | relative_url }}">Explore the research →</a>
</div>

{% include publications.html %}

<h2 id="selected-figures"><span id="behind-the-papers">Selected Figures</span></h2>

<div class="research-figures">
  <figure class="visual-panel">
    <a href="{{ '/assets/images/teslax_flowchart_2311_06416.png' | relative_url }}"><img loading="lazy" src="{{ '/assets/images/teslax_flowchart_2311_06416.png' | relative_url }}" alt="How TESLA-X selects template waveforms and builds a population model"></a>
    <figcaption class="caption"><a href="#tesla-x">TESLA-X</a> uses simulations to select the waveforms most relevant to a specific event.</figcaption>
  </figure>
  <figure class="visual-panel">
    <a href="{{ '/assets/images/repeated_signal_median_2604_16561.png' | relative_url }}"><img loading="lazy" src="{{ '/assets/images/repeated_signal_median_2604_16561.png' | relative_url }}" alt="Median sky area by number of lensed images"></a>
    <figcaption class="caption">In our <a href="#repeated">localization study</a>, the biggest gain came from adding a second image.</figcaption>
  </figure>
</div>
