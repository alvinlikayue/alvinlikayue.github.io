---
layout: default
title: Gravitational-wave lensing
nav_key: interests
permalink: /interests/targeted-lensing/
lang: en
alternate_url: /ja/interests/targeted-lensing/
description: "How TESLA and TESLA-X search for faint lensed gravitational waves and how combining multiple signals can help locate the source."
summary:
  - ["Core methods", "TESLA, TESLA-X, repeated-signal localization"]
  - ["Focus", "Subthreshold lensed signals and lensing-aware sky localization"]
  - { label: "Role", roles: [lensing] }
---

# Gravitational-wave lensing

<p class="lead">A massive galaxy between a distant binary and Earth can bend spacetime enough for gravitational waves from a single merger to travel along several paths. This effect is called strong gravitational lensing.</p>

Each arriving signal is an “image” of the same merger. These images share features in their waveforms, but they can arrive at different times and with very different amplitudes. If we detect one strong signal, how can we find a second image hidden in the noise?

{% include summary.html %}

<nav class="jump-links" aria-label="On this page">
  <a href="#tesla">TESLA</a><a href="#tesla-x">TESLA-X</a><a href="#localization">Localization</a><a href="#lvk">Collaboration</a>
</nav>

<h2 id="tesla">TESLA</h2>

<div class="split-feature">
  <div>
    <p>We search for gravitational waves by comparing detector data with many predicted waveforms for binaries with different masses and spins. We call this collection of waveforms a template bank.</p>
    <p>I developed TESLA to use the properties of a known event to simulate weaker images of the same merger. We keep the templates that recover these simulations and search the data again. Focusing on a smaller set of waveforms helps us find candidates below the usual detection threshold.</p>
    <a href="https://arxiv.org/abs/1904.06020">Read the TESLA paper</a>
  </div>
  {% include gallery.html name="tesla" %}
</div>

<h2 id="tesla-x">TESLA-X</h2>

<div class="split-feature reverse">
  <div>
    <p>Even for the same source, noise can change which template fits best. Some templates match far more often than others. We can use that information when ranking candidates.</p>
    <p>I led the development of TESLA-X, which models this distribution using simulated signals. It guides both template selection and candidate ranking. For the mock event we tested, search sensitivity in the subthreshold regime improved by up to about 10% over TESLA.</p>
    <a href="https://arxiv.org/abs/2311.06416">Read the TESLA-X paper</a>
  </div>
  {% include gallery.html name="teslax" %}
</div>

<h2 id="localization"><span id="localization-for-lensed-follow-up">Locating a merger with multiple images</span></h2>

<div class="split-feature">
  <div>
    <p>Each image can point to a broad region of the sky. The overlap between these regions can be much smaller.</p>
    <p>We simulated lensed compact binary mergers and used BAYESTAR to map each image. Combining two images typically shrank the 90% credible area by a factor of ten. With four images, typical areas reached about 10–100 square degrees.</p>
    <a href="https://arxiv.org/abs/2604.16561">Read the localization paper</a>
  </div>
  {% include gallery.html name="lensing" %}
</div>

<h2 id="lvk"><span id="lvk-observing-run-papers">Work with LIGO–Virgo–KAGRA</span></h2>

As co-chair of the LVK Gravitational-Wave Lensing Working Group, I help coordinate international searches for lensed gravitational waves. When we find two similar signals, we compare their waveforms and sky positions and estimate how often unrelated mergers would produce such a close match by chance.

<ol class="research-list">
  <li class="research-item">
    <div>
      <h3>Early searches and O3a</h3>
      <p>An <a href="https://arxiv.org/abs/1901.02674">early search in binary black hole data</a> was followed by the collaboration search in the <a href="https://arxiv.org/abs/2105.06384">first half of the third observing run (O3a)</a>.</p>
    </div>
  </li>
  <li class="research-item">
    <div>
      <h3>O3b and O4a</h3>
      <p>The collaboration searched the <a href="https://arxiv.org/abs/2304.08393">full O3 data set</a> and examined <a href="https://arxiv.org/abs/2306.03827">individual candidates</a> in more detail. I contributed as an analyst and editorial team member to the O3b and <a href="https://arxiv.org/abs/2512.16347">O4a (GWTC-4.0)</a> papers.</p>
    </div>
  </li>
  <li class="research-item">
    <div>
      <h3>O4b</h3>
      <p>I chaired the editorial team for O4b. I wrote about the <a href="{{ '/interests/gwtc5-o4b-lensing-incident/' | relative_url }}">debate over validation and publication of the GWTC-5/O4b paper</a>.</p>
    </div>
  </li>
</ol>

## Related Papers

{% include related-papers.html %}

## Related Work

<ul class="list-clean">
  <li><strong><a href="{{ '/interests/sky-localization/' | relative_url }}">Sky localization with KAGRA</a></strong></li>
  <li><strong><a href="{{ '/research/#publications' | relative_url }}">Selected publications</a></strong></li>
</ul>
