---
layout: default
title: 重力波の速報配信
nav_key: interests
permalink: /ja/interests/low-latency/
lang: ja
alternate_url: /interests/low-latency/
description: "LVK が重力波をリアルタイムで検出し、世界の観測者に速報を届ける仕組みと、KAGRA 側の共同代表としての役割を紹介します。"
summary:
  - { label: "役割", roles: [alerts] }
  - ["担当範囲", "LVK の重力波検出・速報配信システムの開発、検証、運用に関わるチームの調整"]
  - ["目的", "重力波に伴う光を望遠鏡ですばやく捉えること"]
---

<h1 id="重力波の速報配信"><span id="低レイテンシ検出">重力波の速報配信</span></h1>

<p class="lead">中性子星の合体で生じる光は、時間とともに急速に暗くなることがあります。望遠鏡がその光を捉えるには、重力波を検出した直後に、いつ、どの方向で、どんな天体が合体したのかを知る必要があります。</p>

LIGO–Virgo–KAGRA（LVK）の低遅延アラート・電磁波追観測グループで、KAGRA 側の共同代表を務めています。重力波をリアルタイムで検出し、速報を配信するシステムの開発・運用に携わる国際チームを取りまとめています。日本の重力波望遠鏡 KAGRA のデータをこのシステムに組み込み、性能を検証することも私の仕事の一つです。

{% include summary.html %}

<h2 id="観測データが速報になるまで"><span id="重点">観測データが速報になるまで</span></h2>

<ol class="research-list">
  <li class="research-item"><div><h3>重力波の候補を見つける</h3><p>各地の検出器から届くデータと、連星合体で予想される波形を照合します。雑音だけでも同じような候補がどの程度現れるかを調べ、信号の信頼度を評価します。</p></div></li>
  <li class="research-item"><div><h3>方向と天体の種類を推定する</h3><p>検出器ごとの到着時刻や振幅の違いから、重力波源がありそうな領域を天球図に示します。連星に中性子星が含まれる可能性も推定します。</p></div></li>
  <li class="research-item"><div><h3>世界の観測者に知らせる</h3><p>速報を受け取った観測チームは、天球図と望遠鏡の視野や観測条件を照らし合わせ、どの領域を優先して観測するかを決めます。</p></div></li>
</ol>

## 速報の速さと信頼性を確かめる

<div class="split-feature">
  <div>
    <p>過去の観測データを実際の観測と同じ速さで再生し、合体時刻や天体の位置が分かっている模擬信号を加えます。これにより、どの段階で時間がかかったのか、速報の内容が設定した天体の性質と合っているかを検証できます。</p>
  </div>
  <figure class="visual-panel">
    <img loading="lazy" src="{{ '/assets/graphics/low-latency.svg' | relative_url }}" alt="">
    <figcaption class="caption">連星が合体に近づくにつれて、重力波の振動が速くなり、振幅が大きくなる様子を示した模式図。</figcaption>
  </figure>
</div>

速報には、合体に伴う光を探す際に役立つ情報も含まれています。たとえば、**HasNS** は連星の少なくとも一方が中性子星と考えられる質量を持つ確率、**HasRemnant** は合体後の天体の周囲に物質が残る確率を示します。**HasMassGap** は、少なくとも一方の質量が、中性子星とブラックホールの間にあるとされる「質量ギャップ」に入る確率です。

[重力波速報の利用ガイド（英語）](https://rtd.igwn.org/projects/userguide/en/stable/analysis/inference.html)には、第3次観測期間のデータを使った模擬試験（O3 Mock Data Challenge）で、この三つの指標の性能を調べた結果が掲載されています。

<h2 id="関連論文"><span id="代表的な論文">関連論文</span></h2>

[重力波探索ソフトウェア GstLAL のリアルタイム検出性能](https://arxiv.org/abs/2305.05625)や、[中性子星連星が合体する前に速報を出す方法](https://arxiv.org/abs/2008.04288)について、共同研究の成果を論文にまとめました。

<ul class="list-clean">
  <li><a href="https://arxiv.org/abs/2308.04545">第4次観測期間（O4）に向けた速報システムの性能評価</a></li>
  <li><a href="https://arxiv.org/abs/1901.03310">第2次観測期間（O2）における重力波速報と追観測</a></li>
  <li><a href="https://doi.org/10.1103/h9s9-751x">KAGRA の感度と重力波源の位置推定</a></li>
</ul>

## 関連ページ

<ul class="list-clean">
  <li><strong><a href="{{ '/ja/interests/sky-localization/' | relative_url }}">天球図を比べる</a></strong></li>
  <li><strong><a href="{{ '/ja/research/#publications' | relative_url }}">主な論文</a></strong></li>
  <li><strong><a href="{{ '/ja/contact/' | relative_url }}">連絡先</a></strong></li>
</ul>
