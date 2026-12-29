---
layout: default
title: Sky localization
nav_key: interests
permalink: /interests/sky-localization/
lang: en
alternate_url: /ja/interests/sky-localization/
description: "Compare sky maps of a simulated neutron star merger and see how KAGRA helps astronomers locate gravitational-wave sources."
summary:
  - ["Main theme", "LVK sky localization"]
  - ["Key result", "KAGRA adds baselines and complementary antenna response"]
  - ["Use case", "Multi-messenger astronomy and strong-lens follow-up"]
---

# Sky localization

<p class="lead">When a gravitational wave reaches Earth, where should a telescope point? Scanning a large area takes time. Narrowing the search early gives astronomers a better chance of catching the light from a merger before it fades.</p>

{% include summary.html %}

<h2 id="what-a-detector-in-japan-adds"><span id="why-it-matters">What a detector in Japan adds</span></h2>

A gravitational wave reaches detectors around the world at slightly different times. With just two detectors, many directions can produce the same time delay. Together they trace a ring on the sky.

Adding KAGRA in Japan to the two LIGO detectors in the United States and Virgo in Italy gives us new pairs of arrival times to compare. Each detector is also sensitive to a different pattern of directions, so the relative signal strengths help us decide which parts of the ring are more likely.

## How much does sensitivity matter?

We simulated 10,000 binary neutron star mergers, keeping the LIGO and Virgo data fixed while varying KAGRA’s sensitivity. For the 7,442 events with a measured LIGO–Virgo network signal-to-noise ratio of at least eight, we compared the area enclosing 90% of the probability for the source position.

{% include localization-chart.html %}

In this simulation, the fraction of events localized to within 100 square degrees rose from 42.9% without KAGRA to 55.0% at a KAGRA range of 30 Mpc. That puts more events within reach of telescopes with limited fields of view.

## Compare maps for a single merger

<div class="split-feature">
  <div>
    <p>These maps show the same simulated source at three different detector settings. The star marks the true location. The black contours enclose 50% and 90% of the probability for the source position.</p>
    <p class="meta">These maps illustrate one event from <a href="https://arxiv.org/pdf/2604.13580v1#page=8">Figure 7 of the original preprint</a>. The chart above gives population medians from the revised analysis in the published paper.</p>
  </div>
  {% include sky-maps.html %}
</div>

<details class="supporting-figures">
  <summary>More figures from the original preprint</summary>
  {% include gallery.html name="early-maps" %}
</details>

## When a signal arrives more than once

Gravitational lensing can deliver multiple signals from a single merger. Combining their sky maps can narrow down the location further, giving astronomers a shorter list of possible host galaxies to investigate.

## Representative Papers

<ul class="list-clean">
  <li><strong><a href="https://doi.org/10.1103/h9s9-751x">KAGRA sensitivity and sky localization</a></strong><br><span class="meta">Our simulation of the effect of adding KAGRA to the LIGO–Virgo network.</span></li>
  <li><strong><a href="https://arxiv.org/abs/2604.16561">Localization using repeated signals</a></strong><br><span class="meta">How multiple lensed images of a merger help us narrow the search for its host galaxy.</span></li>
  <li><strong><a href="https://arxiv.org/abs/2308.04545">Low-latency alerts for the fourth observing run</a></strong><br><span class="meta">An evaluation of sky maps and other alert products used to plan follow-up observations.</span></li>
</ul>

## Related Work

<ul class="list-clean">
  <li><strong><a href="{{ '/interests/targeted-lensing/#localization' | relative_url }}">Localization with multiple images</a></strong></li>
  <li><strong><a href="{{ '/interests/low-latency/' | relative_url }}">Rapid alerts</a></strong></li>
  <li><strong><a href="{{ '/research/#publications' | relative_url }}">Selected publications</a></strong></li>
</ul>
