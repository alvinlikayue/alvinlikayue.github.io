---
layout: default
title: Sky localization
nav_key: interests
permalink: /interests/sky-localization/
lang: en
alternate_url: /ja/interests/sky-localization/
description: "Compare sky maps of a simulated neutron star merger and see how KAGRA helps astronomers locate gravitational-wave sources."
---

# Sky localization

<p class="lead">When a gravitational wave reaches Earth, where should a telescope point? Scanning a large area takes time. Narrowing the search early gives astronomers a better chance of catching the light from a merger before it fades.</p>

## What a detector in Japan adds

A gravitational wave reaches detectors around the world at slightly different times. With just two detectors, many directions can produce the same time delay. Together they trace a ring on the sky.

Adding KAGRA in Japan to the two LIGO detectors in the United States and Virgo in Italy gives us new pairs of arrival times to compare. Each detector is also sensitive to a different pattern of directions, so the relative signal strengths help us decide which parts of the ring are more likely.

## How much does sensitivity matter?

We simulated 10,000 binary neutron star mergers, keeping the LIGO and Virgo data fixed while varying KAGRA’s sensitivity. For the 7,442 events with a measured LIGO–Virgo network signal-to-noise ratio of at least eight, we compared the area enclosing 90% of the probability for the source position.

{% include localization-chart.html %}

In this simulation, the fraction of events localized to within 100 square degrees rose from 42.9% without KAGRA to 55.0% at a KAGRA range of 30 Mpc. That puts more events within reach of telescopes with limited fields of view.

## Compare maps for a single merger

These maps show the same simulated source at three different detector settings. The star marks the true location. The black contours enclose 50% and 90% of the probability for the source position.

{% include sky-maps.html %}

<p class="caption">These maps illustrate one event from <a href="https://arxiv.org/pdf/2604.13580v1#page=8">Figure 7 of the original preprint</a>. The chart above gives population medians from the revised analysis in the published paper.</p>

<details class="supporting-figures">
  <summary>More figures from the original preprint</summary>
  {% include gallery.html name="early-maps" %}
</details>

## When a signal arrives more than once

Gravitational lensing can deliver multiple signals from a single merger. Combining their sky maps can narrow down the location further, giving astronomers a shorter list of possible host galaxies to investigate.

<div class="link-row">
  <a href="{{ '/interests/targeted-lensing/#localization' | relative_url }}">Localization with multiple images →</a>
  <a href="{{ '/interests/low-latency/' | relative_url }}">Rapid alerts →</a>
  <a href="{{ '/research/' | relative_url }}">Selected publications →</a>
</div>
