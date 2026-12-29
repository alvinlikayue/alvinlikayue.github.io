---
layout: default
title: 重力波と重力レンズ効果
nav_key: interests
permalink: /ja/interests/targeted-lensing/
lang: ja
alternate_url: /interests/targeted-lensing/
description: "同じ天体から届く微弱な重力波を探す手法 TESLA と TESLA-X、複数の重力レンズ像を用いた位置推定、LVK の共同研究を紹介します。"
---

# 重力波と重力レンズ効果

<p class="lead">遠くの連星と地球の間に銀河などの大きな質量があると、その重力で時空が曲がり、重力波が複数の経路を通って地球に届くことがあります。これが「強い重力レンズ効果」です。</p>

同じ天体の合体が別々の時刻に観測されるとき、それぞれの信号を重力レンズの「像」と呼びます。波形には共通の特徴がありますが、振幅は像ごとに異なります。強い信号が一つ見つかったとして、ほかの像が雑音に埋もれていたら、どうやって探せばよいでしょうか。

<nav class="jump-links" aria-label="このページの目次">
  <a href="#tesla">TESLA</a><a href="#tesla-x">TESLA-X</a><a href="#localization">位置推定</a><a href="#lvk">国際共同研究</a>
</nav>

<div class="split-feature" id="tesla">
  <div>
    <h2>TESLA</h2>
    <p>重力波の探索では、質量や自転の異なる連星が生み出す波形をあらかじめ計算し、観測データと照合します。この波形の集まりが「テンプレートバンク」です。</p>
    <p>私が考案した TESLA では、すでに捉えた信号から連星の性質を推定し、同じ合体から届く弱い信号をシミュレーションします。その信号を検出できた波形に絞ってデータを調べ直すことで、通常の検出基準に届かなかった像を探します。</p>
    <a href="https://arxiv.org/abs/1904.06020">TESLA の論文を読む</a>
  </div>
  {% include gallery.html name="tesla" %}
</div>

<div class="split-feature" id="tesla-x">
  <div>
    <h2>TESLA-X</h2>
    <p>同じ天体を想定しても、雑音の影響で、観測データに最もよく合う波形は少しずつ変わります。そこで、どの波形がどの程度の頻度で選ばれるかにも着目しました。</p>
    <p>私が開発を主導した TESLA-X は、模擬信号からその分布をモデル化し、波形の選択と候補の評価に使います。論文で調べた模擬イベントでは、弱い信号に対する探索感度が TESLA に比べて最大で約10%向上しました。</p>
    <a href="https://arxiv.org/abs/2311.06416">TESLA-X の論文を読む</a>
  </div>
  {% include gallery.html name="teslax" %}
</div>

<div class="split-feature" id="localization">
  <div>
    <h2>複数の像から天体の位置を絞る</h2>
    <p>一つの像から推定した領域が広くても、別の像から推定した領域と重ね合わせると、両方の観測に合う場所は限られます。</p>
    <p>私たちは連星合体をシミュレーションし、位置推定ソフトウェア BAYESTAR で各像の天球図を作りました。二つの像を組み合わせると、90%信用領域の面積は典型的に約10分の1に縮まりました。四つの像を使うと、およそ10〜100平方度まで絞り込めました。</p>
    <a href="https://arxiv.org/abs/2604.16561">位置推定の論文を読む</a>
  </div>
  {% include gallery.html name="lensing" %}
</div>

<h2 id="lvk">LIGO–Virgo–KAGRA での共同研究</h2>

私は、LVK の重力レンズ研究グループの共同議長を務めています。異なる天体の信号でも波形が偶然似ることがあるため、そうした組み合わせがどれほど生じるかを見積もり、候補を検証しています。

[ブラックホール連星を対象にした初期の探索](https://arxiv.org/abs/1901.02674)に続き、国際共同観測の[第3次観測期間前半（O3a）](https://arxiv.org/abs/2105.06384)と[第3次観測期間全体（O3）](https://arxiv.org/abs/2304.08393)のデータを用いた探索が行われました。候補をさらに詳しく調べた[追跡解析の結果](https://arxiv.org/abs/2306.03827)も公表されています。

私は O3b と [O4a（GWTC-4.0）](https://arxiv.org/abs/2512.16347)の論文で解析と編集を担当し、O4b では編集チームの責任者を務めました。[GWTC-5／O4b の重力レンズ論文をめぐる議論]({{ '/ja/interests/gwtc5-o4b-lensing-incident/' | relative_url }})に、当時の経験をまとめています。

<div class="link-row">
  <a href="{{ '/ja/interests/sky-localization/' | relative_url }}">KAGRA と位置推定 →</a>
  <a href="{{ '/ja/research/' | relative_url }}">主な論文 →</a>
</div>
