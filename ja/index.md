---
layout: default
title: ホーム
nav_key: home
permalink: /ja/
lang: ja
alternate_url: /
seo_title: "李 嘉譽（Alvin Ka Yue Li）｜東京大学 RESCEU 特任助教"
person_schema: true
description: "東京大学ビッグバン宇宙国際研究センター（RESCEU）特任助教、李 嘉譽（Alvin Ka Yue Li）の研究・教育活動。重力波の重力レンズ効果、速報配信、重力波源の位置推定を研究しています。"
---

<section class="hero">
  <div class="hero-copy">
    <p class="eyebrow">重力波天文学</p>
    <h1>{{ site.author.name_ja }} <span class="roman-name" lang="en">Alvin Ka Yue Li</span></h1>
    <p class="position">東京大学 特任助教</p>
    <p class="affiliation">大学院理学系研究科附属<wbr><span class="center-name">ビッグバン宇宙<span class="nowrap">国際研究センター</span><span class="nowrap">（RESCEU）</span></span></p>
    <p class="intro">一度のブラックホール合体で生じた重力波を、地球で二度捉えることはできるでしょうか。私は、こうした現象を引き起こす重力レンズ効果の痕跡を探しています。重力波源の位置をすばやく絞り込む方法も研究しています。</p>
    <div class="hero-actions">
      <a class="button" href="{{ '/ja/research/' | relative_url }}">主な論文 <span aria-hidden="true">→</span></a>
      <a class="text-link" href="{{ '/ja/about/' | relative_url }}">プロフィール <span aria-hidden="true">→</span></a>
    </div>
  </div>
  <img class="portrait" src="{{ '/assets/images/alvin_profile.jpg' | relative_url }}" width="3088" height="2316" fetchpriority="high" alt="KAGRAのロゴを表示したパソコンの隣に座る李 嘉譽">
</section>

<section class="home-section">
  <div class="section-head">
    <h2>研究テーマ</h2>
    <a class="text-link" href="{{ '/ja/interests/' | relative_url }}">研究紹介 <span aria-hidden="true">→</span></a>
  </div>
  {% include topics.html %}
</section>

<section class="home-section">
  <h2>国際共同研究での役割</h2>
  <p>重力波観測の国際共同研究組織 LIGO–Virgo–KAGRA（LVK）で、重力波の速報配信と重力レンズ効果の探索に取り組む二つのグループの共同議長を務めています。</p>
  {% include leadership.html %}
</section>

<section class="home-section teaching-intro">
  <h2>教育・アウトリーチ</h2>
  <p>高校生向けの特殊相対論の教材を共同執筆しました。大学では、公開データを使って重力波を探す実習や、学生の研究指導を担当してきました。</p>
  <a class="text-link" href="{{ '/ja/teaching/' | relative_url }}">授業・教材・学生指導を見る <span aria-hidden="true">→</span></a>
</section>
