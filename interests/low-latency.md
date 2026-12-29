---
layout: default
title: Rapid gravitational-wave alerts
nav_key: interests
permalink: /interests/low-latency/
lang: en
alternate_url: /ja/interests/low-latency/
description: "How the LVK Collaboration detects gravitational waves in real time and alerts astronomers, and Alvin Ka Yue Li’s role as KAGRA co-chair."
summary:
  - { label: "Role", roles: [alerts] }
  - ["Responsibilities", "Coordinating the development, testing and operation of the LVK alert system"]
  - ["Goal", "Help astronomers find light from a merger before it fades"]
---

<h1 id="rapid-gravitational-wave-alerts"><span id="low-latency-detection">Rapid gravitational-wave alerts</span></h1>

<p class="lead">The light from a neutron star merger can fade quickly. To catch it, astronomers need to know when the merger happened, where to point their telescopes and what kinds of objects might have collided.</p>

I represent KAGRA as co-chair of the Low-Latency Alert and Electromagnetic Follow-up Group in the LIGO–Virgo–KAGRA (LVK) Collaboration. I help coordinate the teams that develop and operate our real-time detection and alert system. Part of my work is to integrate KAGRA data into the system and test its performance.

{% include summary.html %}

<h2 id="from-detector-data-to-an-alert"><span id="what-i-focus-on">From detector data to an alert</span></h2>

<ol class="research-list">
  <li class="research-item"><div><h3>Find a candidate</h3><p>We compare incoming data with the waveforms expected from merging binaries. We then estimate how often detector noise alone would produce a candidate at least this convincing.</p></div></li>
  <li class="research-item"><div><h3>Estimate its direction and source</h3><p>Differences in arrival time and amplitude help us map likely positions on the sky. We also estimate whether the binary contained a neutron star.</p></div></li>
  <li class="research-item"><div><h3>Notify observers</h3><p>Observing teams compare the sky map with their field of view and local observing conditions to choose which regions to cover first.</p></div></li>
</ol>

## Testing the speed and reliability of alerts

<div class="split-feature">
  <div>
    <p>We replay past detector data at its original speed and add simulated mergers with known times and positions. This lets us see where delays arise and compare what the alert says with what we put into the data.</p>
  </div>
  <figure class="visual-panel">
    <img loading="lazy" src="{{ '/assets/graphics/low-latency.svg' | relative_url }}" alt="">
    <figcaption class="caption">A schematic gravitational-wave signal. The frequency and amplitude rise as the two objects spiral together.</figcaption>
  </figure>
</div>

An alert includes estimates that help observers decide whether to look for light from a merger. **HasNS** estimates the probability that at least one object had a mass consistent with a neutron star. **HasRemnant** estimates the probability that matter remained outside the final compact object. **HasMassGap** indicates how likely it is that at least one object had a mass in the proposed gap between neutron stars and black holes.

The [IGWN Public Alerts User Guide](https://rtd.igwn.org/projects/userguide/en/stable/analysis/inference.html) shows how these estimates performed on simulated signals in the O3 Mock Data Challenge.

<h2 id="related-papers"><span id="representative-papers">Related papers</span></h2>

I co-authored studies of [GstLAL’s real-time detection performance](https://arxiv.org/abs/2305.05625) and [whether we can alert astronomers before two neutron stars merge](https://arxiv.org/abs/2008.04288).

<ul class="list-clean">
  <li><a href="https://arxiv.org/abs/2308.04545">Testing alert products for the fourth observing run (O4)</a></li>
  <li><a href="https://arxiv.org/abs/1901.03310">Low-latency alerts during the second observing run (O2)</a></li>
  <li><a href="https://doi.org/10.1103/h9s9-751x">How KAGRA’s sensitivity affects sky localization</a></li>
</ul>

## Related Work

<ul class="list-clean">
  <li><strong><a href="{{ '/interests/sky-localization/' | relative_url }}">Compare sky maps</a></strong></li>
  <li><strong><a href="{{ '/research/#publications' | relative_url }}">Selected publications</a></strong></li>
  <li><strong><a href="{{ '/contact/' | relative_url }}">Contact</a></strong></li>
</ul>
