---
layout: default
title: 重力波のリアルタイム検出とアラート発信
nav_key: interests
permalink: /ja/interests/low-latency/
lang: ja
alternate_url: /interests/low-latency/
description: "低遅延重力波探索で信号の候補を見つけ、世界各地の観測チームに重力波アラートを送るまでの流れと、LVK での研究・開発を紹介します。"
summary:
  - { label: "役割", roles: [alerts] }
  - ["担当範囲", "低遅延重力波探索とアラート発信を担う国際チームの調整"]
  - ["目的", "世界各地の望遠鏡で合体直後の光を捉えること"]
---

<h1 id="重力波のリアルタイム検出とアラート発信"><span id="重力波の速報配信"><span id="低レイテンシ検出">重力波の<span class="nowrap">リアルタイム</span><span class="nowrap">検出</span>と<span class="nowrap">アラート発信</span></span></span></h1>

<p class="lead">中性子星の合体で生じる光は、急速に暗くなることがあります。その光を捉えるには、重力波の信号をいち早く見つけ、望遠鏡をどこに向ければよいかを観測チームに伝える必要があります。</p>

各地の検出器から届くデータをすぐに解析し、重力波の信号を探すのが「低遅延重力波探索」です。有力な候補が見つかると、信号の到着時刻や重力波源の推定位置などを「重力波アラート」として世界各地の観測チームに伝えます。

私は LIGO–Virgo–KAGRA（LVK）の低遅延アラート・電磁波追観測グループで、KAGRA 側の共同代表を務めています。重力波の検出からアラートの発信までを担うシステムの開発と運用を取りまとめ、日本の重力波望遠鏡 KAGRA のデータを組み込んだ際の性能も検証しています。

{% include summary.html %}

<h2 id="重力波の探索からアラート発信まで"><span id="観測データが速報になるまで"><span id="重点">重力波の探索からアラート発信まで</span></span></h2>

<ol class="research-list">
  <li class="research-item"><div><h3>重力波の信号を探す</h3><p>観測データと、連星の合体で予想される重力波の波形を照合します。候補の信頼度を評価するため、雑音だけで同じくらい、あるいはそれ以上に重力波らしい信号が現れる頻度を見積もります。</p></div></li>
  <li class="research-item"><div><h3>方向と天体の種類を推定する</h3><p>検出器ごとの到着時刻や振幅の違いから、重力波源がありそうな領域を天球図に示します。連星に中性子星が含まれる可能性も推定します。</p></div></li>
  <li class="research-item"><div><h3>重力波アラートを発信する</h3><p>天球図や天体の種類に関する推定結果をアラートで知らせます。受け取った観測チームは、天球図と望遠鏡の視野や観測条件を照らし合わせ、どの領域から観測するかを決めます。</p></div></li>
</ol>

<h2 id="アラート発信までの時間と推定精度"><span id="速報の速さと信頼性を確かめる">アラート発信までの時間と推定精度</span></h2>

<div class="split-feature">
  <div>
    <p>過去の観測データに、合体時刻や天体の位置をあらかじめ設定した模擬信号を加え、実際の観測と同じ速さで再生します。信号の検出からアラートの発信まで、各段階で何秒かかったかを測り、推定した位置や天体の性質を設定値と比べます。</p>
  </div>
  <figure class="visual-panel">
    <img loading="lazy" src="{{ '/assets/graphics/low-latency.svg' | relative_url }}" alt="">
    <figcaption class="caption">連星が合体に近づくにつれて、重力波の振動が速くなり、振幅が大きくなる様子を示した模式図。</figcaption>
  </figure>
</div>

連星合体の候補に対するアラートには、合体に伴う光を探す際に役立つ情報も含まれます。たとえば、**HasNS** は連星の少なくとも一方が中性子星と考えられる質量を持つ確率、**HasRemnant** は合体後の天体の周囲に物質が残る確率を示します。**HasMassGap** は、少なくとも一方の質量が、中性子星とブラックホールの間にあるとされる「質量ギャップ」に入る確率です。

[重力波アラートの利用ガイド（英語）](https://rtd.igwn.org/projects/userguide/en/stable/analysis/inference.html)には、第3次観測期間のデータを使った模擬試験（O3 Mock Data Challenge）で、この三つの指標の性能を調べた結果が掲載されています。

<h2 id="関連論文"><span id="代表的な論文">関連論文</span></h2>

[重力波探索ソフトウェア GstLAL のリアルタイム検出性能](https://arxiv.org/abs/2305.05625)や、[中性子星連星の合体前にアラートを発信する方法](https://arxiv.org/abs/2008.04288)について、共同研究の成果を論文にまとめました。

<ul class="list-clean">
  <li><a href="https://arxiv.org/abs/2308.04545">第4次観測期間（O4）に向けた重力波アラートの性能評価</a></li>
  <li><a href="https://arxiv.org/abs/1901.03310">第2次観測期間（O2）における重力波アラートと追観測</a></li>
  <li><a href="https://doi.org/10.1103/h9s9-751x">KAGRA の感度と重力波源の位置推定</a></li>
</ul>

## 関連ページ

<ul class="list-clean">
  <li><strong><a href="{{ '/ja/interests/sky-localization/' | relative_url }}">天球図を比べる</a></strong></li>
  <li><strong><a href="{{ '/ja/research/#publications' | relative_url }}">主な論文</a></strong></li>
  <li><strong><a href="{{ '/ja/contact/' | relative_url }}">連絡先</a></strong></li>
</ul>
