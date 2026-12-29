---
layout: default
title: 重力波と重力レンズ効果
nav_key: interests
permalink: /ja/interests/targeted-lensing/
lang: ja
alternate_url: /interests/targeted-lensing/
description: "同じ天体から届く微弱な重力波を探す手法 TESLA と TESLA-X、複数の重力レンズ像を用いた位置推定、LVK の共同研究を紹介します。"
summary:
  - ["主な手法", "TESLA、TESLA-X、複数の信号を組み合わせた位置推定"]
  - ["研究テーマ", "見逃しやすい重力レンズ像の探索と重力波源の位置推定"]
  - { label: "役割", roles: [lensing] }
---

<h1 id="重力波と重力レンズ効果"><span id="重力波レンズ効果">重力波と重力レンズ効果</span></h1>

<p class="lead">遠くの連星と地球の間に銀河などの大きな質量があると、その重力で時空が曲がり、重力波が複数の経路を通って地球に届くことがあります。これが「強い重力レンズ効果」です。</p>

同じ天体の合体が別々の時刻に観測されるとき、それぞれの信号を重力レンズの「像」と呼びます。波形には共通の特徴がありますが、振幅は像ごとに異なります。強い信号が一つ見つかったとして、ほかの像が雑音に埋もれていたら、どうやって探せばよいでしょうか。

{% include summary.html %}

<nav class="jump-links" aria-label="このページの目次">
  <a href="#tesla">TESLA</a><a href="#tesla-x">TESLA-X</a><a href="#localization">位置推定</a><a href="#lvk">国際共同研究</a>
</nav>

<h2 id="tesla">TESLA</h2>

<div class="split-feature">
  <div>
    <p>重力波の探索では、質量や自転の異なる連星が生み出す波形をあらかじめ計算し、観測データと照合します。この波形の集まりが「テンプレートバンク」です。</p>
    <p>私が考案した TESLA では、すでに捉えた信号から連星の性質を推定し、同じ合体から届く弱い信号をシミュレーションします。その信号を検出できた波形に絞ってデータを調べ直すことで、通常の検出基準に届かなかった像を探します。</p>
    <a href="https://arxiv.org/abs/1904.06020">TESLA の論文を読む</a>
  </div>
  {% include gallery.html name="tesla" %}
</div>

<h2 id="tesla-x">TESLA-X</h2>

<div class="split-feature reverse">
  <div>
    <p>同じ天体を想定しても、雑音の影響で、観測データに最もよく合う波形は少しずつ変わります。そこで、どの波形がどの程度の頻度で選ばれるかにも着目しました。</p>
    <p>私が開発を主導した TESLA-X は、模擬信号からその分布をモデル化し、波形の選択と候補の評価に使います。論文で調べた模擬イベントでは、弱い信号に対する探索感度が TESLA に比べて最大で約10%向上しました。</p>
    <a href="https://arxiv.org/abs/2311.06416">TESLA-X の論文を読む</a>
  </div>
  {% include gallery.html name="teslax" %}
</div>

<h2 id="localization"><span id="レンズ追観測のための天空位置推定">複数の像から天体の位置を絞る</span></h2>

<div class="split-feature">
  <div>
    <p>一つの像から推定した領域が広くても、別の像から推定した領域と重ね合わせると、両方の観測に合う場所は限られます。</p>
    <p>私たちは連星合体をシミュレーションし、位置推定ソフトウェア BAYESTAR で各像の天球図を作りました。二つの像を組み合わせると、90%信用領域の面積は典型的に約10分の1に縮まりました。四つの像を使うと、およそ10〜100平方度まで絞り込めました。</p>
    <a href="https://arxiv.org/abs/2604.16561">位置推定の論文を読む</a>
  </div>
  {% include gallery.html name="lensing" %}
</div>

<h2 id="lvk"><span id="lvk-観測ラン論文">LIGO–Virgo–KAGRA での共同研究</span></h2>

LVK の重力レンズ研究グループの共同代表として、重力レンズ効果を受けた重力波を探す国際共同研究を取りまとめています。よく似た信号が二つ見つかると、波形や天球上の推定位置を比較し、別々の合体からの信号が偶然ここまで似る頻度を見積もります。

<ol class="research-list">
  <li class="research-item">
    <div>
      <h3>初期の探索と O3a</h3>
      <p><a href="https://arxiv.org/abs/1901.02674">ブラックホール連星を対象にした初期の探索</a>に続き、国際共同観測の<a href="https://arxiv.org/abs/2105.06384">第3次観測期間前半（O3a）</a>のデータを用いた探索が行われました。</p>
    </div>
  </li>
  <li class="research-item">
    <div>
      <h3>O3b と O4a</h3>
      <p><a href="https://arxiv.org/abs/2304.08393">第3次観測期間全体（O3）</a>を対象にした探索と、候補を詳しく調べた<a href="https://arxiv.org/abs/2306.03827">追跡解析の結果</a>が公表されています。私は O3b と <a href="https://arxiv.org/abs/2512.16347">O4a（GWTC-4.0）</a>の論文で解析と編集を担当しました。</p>
    </div>
  </li>
  <li class="research-item">
    <div>
      <h3>O4b</h3>
      <p>O4b では編集チームの責任者を務めました。<a href="{{ '/ja/interests/gwtc5-o4b-lensing-incident/' | relative_url }}">GWTC-5／O4b の重力レンズ論文をめぐる議論</a>に、当時の経験をまとめています。</p>
    </div>
  </li>
</ol>

## 関連論文

{% include related-papers.html %}

## 関連ページ

<ul class="list-clean">
  <li><strong><a href="{{ '/ja/interests/sky-localization/' | relative_url }}">KAGRA と位置推定</a></strong></li>
  <li><strong><a href="{{ '/ja/research/#publications' | relative_url }}">主な論文</a></strong></li>
</ul>
