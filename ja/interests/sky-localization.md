---
layout: default
title: 重力波源の位置推定
nav_key: interests
permalink: /ja/interests/sky-localization/
lang: ja
alternate_url: /interests/sky-localization/
description: "KAGRA が重力波源の位置推定にどう役立つかを、中性子星連星の合体シミュレーションと天球図を使って解説します。"
summary:
  - ["研究テーマ", "国際重力波観測網による重力波源の位置推定"]
  - ["KAGRA の役割", "重力波の到着時刻や振幅を比較できる検出器の組み合わせが増える"]
  - ["応用", "望遠鏡による追観測、重力レンズ像を使った位置推定"]
---

<h1 id="重力波源の位置推定"><span id="天空位置推定">重力波源の位置推定</span></h1>

<p class="lead">重力波を捉えたとき、望遠鏡をどこに向ければよいでしょうか。空の広い範囲をくまなく観測するには時間がかかります。光が弱まる前に合体の現場を見つけるには、観測する範囲を早い段階で絞り込む必要があります。</p>

{% include summary.html %}

<h2 id="日本に検出器があることの意味"><span id="なぜ重要か">日本に検出器があることの意味</span></h2>

重力波は、世界各地の検出器にわずかに異なる時刻に届きます。二つの検出器で到着時刻の差を測っても、同じ差を生む方向は天球上に円を描くように広がります。

米国の LIGO とイタリアの Virgo に日本の KAGRA が加わると、新たな組み合わせで時刻の差を測れます。検出器ごとに重力波を捉えやすい方向も異なるため、信号の強さを比べることでも候補を絞れます。

## KAGRA の感度が上がるとどうなるか

二つの中性子星が合体する様子を1万件シミュレーションし、米国の LIGO 2台とイタリアの Virgo のデータは同じまま、KAGRA の感度だけを変えて重力波源の位置を推定しました。

下のグラフは、米欧の3台を合わせた信号対雑音比が8以上の7,442件を対象に、重力波源が90%の確率で含まれる領域（90%信用領域）の面積を比べたものです。棒が短いほど、望遠鏡で探す範囲が狭くなります。

{% include localization-chart.html %}

この条件では、KAGRA の観測可能距離を30 Mpc としたとき、90%信用領域が100平方度以内に収まる割合は、KAGRA を使わない場合の42.9%から55.0%に増えました。感度が上がるにつれて、より多くの天体を限られた視野で追観測できるようになります。

## 一つの合体を天球図で比べる

<div class="split-feature">
  <div>
    <p>同じ模擬信号でも、KAGRA の感度によって重力波源の推定位置はどう変わるでしょうか。星印はシミュレーションで設定した天体の位置、黒い線は確率が50%と90%になる領域の境界です。</p>
    <p class="meta">天球図は<a href="https://arxiv.org/pdf/2604.13580v1#page=8">プレプリント初版の図7</a>から抜粋した、1件の合体の例です。上の棒グラフには、解析を見直した後の出版版に基づき、7,442件の中央値を示しています。</p>
  </div>
  {% include sky-maps.html %}
</div>

<details class="supporting-figures">
  <summary>初版の補足図を見る</summary>
  {% include gallery.html name="early-maps" %}
</details>

## 同じ天体から重力波が何度も届く場合

重力レンズ効果で同じ合体から複数の信号が届くと、それぞれの観測結果を組み合わせて、さらに範囲を絞り込めます。候補となる銀河の数が減れば、望遠鏡でどの銀河から調べるかを決めやすくなります。

## 代表的な論文

<ul class="list-clean">
  <li><strong><a href="https://doi.org/10.1103/h9s9-751x">KAGRA の感度と重力波源の位置推定</a></strong><br><span class="meta">中性子星連星の合体を想定し、国際観測網に KAGRA が加わる効果を調べました。</span></li>
  <li><strong><a href="https://arxiv.org/abs/2604.16561">複数の重力レンズ像を用いた位置推定</a></strong><br><span class="meta">同じ合体から複数の信号が届く場合に、重力波源の位置をどこまで絞れるかを調べました。</span></li>
  <li><strong><a href="https://arxiv.org/abs/2308.04545">第4次観測期間（O4）に向けた重力波アラートの性能評価</a></strong><br><span class="meta">模擬信号を使って、アラートの発信までにかかる時間や、天球図に示された重力波源の位置推定の精度を調べた論文です。</span></li>
</ul>

## 関連ページ

<ul class="list-clean">
  <li><strong><a href="{{ '/ja/interests/targeted-lensing/#localization' | relative_url }}">複数の重力レンズ像を使った位置推定</a></strong></li>
  <li><strong><a href="{{ '/ja/interests/low-latency/' | relative_url }}">重力波のリアルタイム検出とアラート発信</a></strong></li>
  <li><strong><a href="{{ '/ja/research/#publications' | relative_url }}">主な論文</a></strong></li>
</ul>
