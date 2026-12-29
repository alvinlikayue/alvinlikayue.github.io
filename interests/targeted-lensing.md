---
layout: default
title: Gravitational-wave lensing
nav_key: interests
permalink: /interests/targeted-lensing/
lang: en
alternate_url: /ja/interests/targeted-lensing/
description: "How TESLA and TESLA-X search for faint lensed gravitational waves and how combining multiple signals can help locate the source."
---

# Gravitational-wave lensing

<p class="lead">A massive galaxy between a distant binary and Earth can bend spacetime enough for gravitational waves from a single merger to travel along several paths. This effect is called strong gravitational lensing.</p>

Each arriving signal is an “image” of the same merger. These images share features in their waveforms, but they can arrive at different times and with very different amplitudes. If we detect one strong signal, how can we find a second image hidden in the noise?

<nav class="jump-links" aria-label="On this page">
  <a href="#tesla">TESLA</a><a href="#tesla-x">TESLA-X</a><a href="#localization">Localization</a><a href="#lvk">Collaboration</a>
</nav>

<div class="split-feature" id="tesla">
  <div>
    <h2>TESLA</h2>
    <p>We search for gravitational waves by comparing detector data with many predicted waveforms for binaries with different masses and spins. We call this collection of waveforms a template bank.</p>
    <p>I developed TESLA to use the properties of a known event to simulate weaker images of the same merger. We keep the templates that recover these simulations and search the data again. Focusing on a smaller set of waveforms helps us find candidates below the usual detection threshold.</p>
    <a href="https://arxiv.org/abs/1904.06020">Read the TESLA paper</a>
  </div>
  {% include gallery.html name="tesla" %}
</div>

<div class="split-feature" id="tesla-x">
  <div>
    <h2>TESLA-X</h2>
    <p>Even for the same source, noise can change which template fits best. Some templates match far more often than others. We can use that information when ranking candidates.</p>
    <p>I led the development of TESLA-X, which models this distribution using simulated signals. It guides both template selection and candidate ranking. For the mock event we tested, search sensitivity in the subthreshold regime improved by up to about 10% over TESLA.</p>
    <a href="https://arxiv.org/abs/2311.06416">Read the TESLA-X paper</a>
  </div>
  {% include gallery.html name="teslax" %}
</div>

<div class="split-feature" id="localization">
  <div>
    <h2>Locating a merger with multiple images</h2>
    <p>Each image can point to a broad region of the sky. The overlap between these regions can be much smaller.</p>
    <p>We simulated lensed compact binary mergers and used BAYESTAR to map each image. Combining two images typically shrank the 90% credible area by a factor of ten. With four images, typical areas reached about 10–100 square degrees.</p>
    <a href="https://arxiv.org/abs/2604.16561">Read the localization paper</a>
  </div>
  {% include gallery.html name="lensing" %}
</div>

<h2 id="lvk">Work with LIGO–Virgo–KAGRA</h2>

As co-chair of the LVK Gravitational-Wave Lensing Working Group, I help coordinate the search for lensing. We test how frequently signals from two unrelated mergers can resemble one another by chance, a key step in assessing a possible match.

An [early search in binary black hole data](https://arxiv.org/abs/1901.02674) was followed by collaboration searches in the [first half of the third observing run (O3a)](https://arxiv.org/abs/2105.06384) and the [full O3 data set](https://arxiv.org/abs/2304.08393). Further work examined [individual candidates from the O3 searches](https://arxiv.org/abs/2306.03827).

I contributed as an analyst and editorial team member to the O3b and [O4a (GWTC-4.0)](https://arxiv.org/abs/2512.16347) papers and chaired the editorial team for O4b. I wrote about the [debate over validation and publication of the GWTC-5/O4b paper]({{ '/interests/gwtc5-o4b-lensing-incident/' | relative_url }}).

<div class="link-row">
  <a href="{{ '/interests/sky-localization/' | relative_url }}">Sky localization with KAGRA →</a>
  <a href="{{ '/research/' | relative_url }}">Selected publications →</a>
</div>
