---
layout: default
title: Rapid gravitational-wave alerts
nav_key: interests
permalink: /interests/low-latency/
lang: en
alternate_url: /ja/interests/low-latency/
description: "How a low-latency gravitational-wave alert reaches observers, and how Alvin Ka Yue Li helps integrate KAGRA into the LVK alert system."
---

# Rapid gravitational-wave alerts

<p class="lead">The light from a neutron star merger can fade quickly. To catch it, astronomers need to know when the merger happened, where to point their telescopes and what kinds of objects might have collided.</p>

As KAGRA co-chair of the LVK Low-Latency Alert and Electromagnetic Follow-up Group, I coordinate work across the LIGO–Virgo–KAGRA Collaboration to integrate KAGRA data into the rapid-alert system and test how it performs.

## From detector data to an alert

<ol class="steps">
  <li><h3>Find a candidate</h3><p>We compare incoming data with the waveforms expected from merging binaries. We then estimate how often detector noise alone would produce a candidate at least this convincing.</p></li>
  <li><h3>Estimate its direction and source</h3><p>Differences in arrival time and amplitude help us map likely positions on the sky. We also estimate whether the binary contained a neutron star.</p></li>
  <li><h3>Notify observers</h3><p>Observing teams compare the sky map with their field of view and local observing conditions to choose which regions to cover first.</p></li>
</ol>

## Testing the speed and reliability of alerts

We replay past detector data at its original speed and add simulated mergers with known times and positions. This lets us see where delays arise and compare what the alert says with what we put into the data.

An alert includes estimates that help observers decide whether to look for light from a merger. For example, **HasNS** estimates the probability that at least one object had a mass consistent with a neutron star. **HasRemnant** concerns matter left outside the final object. **HasMassGap** indicates how likely it is that either object had a mass in the proposed gap between neutron stars and black holes.

The [IGWN Public Alerts User Guide](https://rtd.igwn.org/projects/userguide/en/stable/analysis/inference.html) shows how these estimates performed on simulated signals in the O3 Mock Data Challenge.

## Related papers

- [Testing alert products for the fourth observing run (O4)](https://arxiv.org/abs/2308.04545)
- [Low-latency alerts during the second observing run (O2)](https://arxiv.org/abs/1901.03310)
- [How KAGRA’s sensitivity affects sky localization](https://doi.org/10.1103/h9s9-751x)

<div class="link-row">
  <a href="{{ '/interests/sky-localization/' | relative_url }}">Compare sky maps →</a>
  <a href="{{ '/research/' | relative_url }}">Selected publications →</a>
  <a href="{{ '/contact/' | relative_url }}">Contact →</a>
</div>
