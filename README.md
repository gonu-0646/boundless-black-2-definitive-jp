# Pokémon Boundless Black 2 Definitive Edition 日本語化パッチ

**Pokémon Boundless Black 2 Definitive Edition**（Background_Border_33 氏が制作した、Boundless Black 2 の派生版 ROM）の非公式日本語化パッチです。自分が日本語で遊びたくて作ったので、せっかくなので置いておきます。

- 最新版：**ver1.5.0**（Definitive Edition **v1.1.0.5** 対応）
- 配布しているのはパッチファイル（.xdelta）だけです。ROM本体は入っていません

> [!IMPORTANT]
> これは **Definitive Edition 専用** です。本家 Boundless Black 2（v1.1.0 など）には当てられません。本家用の日本語化は別のリポジトリです。
> - https://github.com/gonu-0646/boundless-black-2-jp

Discordサーバー「BB2 FOR JP」でも、不具合の報告や質問、雑談を受け付けています
- https://discord.gg/praDaE3XXb

## 当て方

ブラウザだけで当てられる **Webパッチャー** がかんたんです。ROMを選んでボタンを押すだけで、ROMがどこかにアップロードされることはありません。

持っているROMによって、やり方が少し変わります。

### 日本版『ブラック2』のROMを持っている人

1. Webパッチャーに日本版のROMを入れて、ボタンを押す
   - Webパッチャー：https://gonu-0646.github.io/boundless-black-2-definitive-jp/

これだけです。Definitive Edition のROMを作る必要はありません（パッチが約79MBあるので、読み込みに少し時間がかかります）。

### US版『ブラック2』のROMを持っている人

1. Definitive Edition の配布ページに US版のROMを入れて、Definitive Edition のROMを作る
   - 配布ページ：https://rep0mancer.github.io/boundless-black-2-graf-keks-definitive-edition/
2. できたROMを Webパッチャーに入れて、ボタンを押す
   - Webパッチャー：https://gonu-0646.github.io/boundless-black-2-definitive-jp/

### 使えるROM

どちらも **自分で吸い出した、無改造のROM** を元にしてください。

| ROM | CRC32 |
|---|---|
| 日本版『ポケットモンスター ブラック2』（Rev 1） | **29C68B2B** |
| US版『Pokémon Black Version 2』 | **D4427FD1** |
| Definitive Edition のROM（配布ページで作ったもの） | **7374B69C** |

日本版から作っても、Definitive Edition から作っても、できあがるROMはまったく同じです。

> [!NOTE]
> 512MBのROMを扱うので、一部のスマホではメモリ不足で失敗することがあります。PCがおすすめです。

<details>
<summary>手動でパッチを当てたい人へ</summary>

[Releases](https://github.com/gonu-0646/boundless-black-2-definitive-jp/releases) から、持っているROMに合ったパッチをダウンロードして当ててください。

| 当てるROM | パッチファイル |
|---|---|
| 日本版『ブラック2』 | `boundless-black-2-definitive-jp-ver1.5.0-from-jp-black2.xdelta` |
| Definitive Edition（v1.1.0.5） | `boundless-black-2-definitive-jp-ver1.5.0.xdelta` |

使えるツールの例

- **Delta Patcher**（Windows / Mac / Linux）：「Original file」にROM、「XDelta patch」にパッチを指定して「Apply patch」
- **xdelta UI**（Windows）
- コマンドライン：`xdelta3 -d -s 元のROM パッチファイル 出力.nds`

</details>

## セーブデータについて

- Definitive Edition のセーブは、日本語化したROMでそのまま続きから遊べることを確認しています
- 逆に、日本語化したROMで進めたセーブを元の Definitive Edition に戻して使えるかは、確認できていません
- エミュレータはROMと同じ名前のセーブを読み込むので、**ROMとセーブのファイル名をそろえてください**（例：`bb2-jp-definitive-ver1.5.0.nds` と `bb2-jp-definitive-ver1.5.0.sav`）
- 念のため、セーブのバックアップを取ってからにしてください

## 日本語にしたところ

本家 Boundless Black 2 の日本語化（ver1.5.0）と同じ内容に加えて、Definitive Edition で増えたところも日本語にしています。

- 追加された技 64 個（名前と説明文）
- EV・個体値・性格・とくせい・ボール・すがたなどを変えるメニューの文章
- EV の編集画面
- キャッチ画面（「ねらう」「なげる」など）
- 技の相性の表示
- タイトル画面に「FOR JP」と「DEFINITIVE」、バージョンが出ます

追加された技の名前と説明文は、公式にある技は公式の名前・説明文にしています。公式の日本語がない技は、公式の雰囲気に合わせて自分で付けた**仮の名前と説明**です。

| 英語名 | 日本語名（仮） |
|---|---|
| Aqua Fang | みずのキバ |
| Soul Robbery | ソウルスティール |
| Forbidden Spell | きんだんのじゅもん |
| Sonic Slash | ソニックブレード |
| Draco Barrage | ドラゴンバラージ |

Definitive Edition が効果を変えている技（ダークホール・ときのほうこう・サイコノイズ）は、公式の文を効果に合わせて直してあります。

## まだできていないところ

- スタッフクレジットは英語のままです
- 一部の言葉は、ひらがなのまま残っています
- 本家版の日本語化に入っている「回復アイテムを全種類持てるようにする」は、Definitive Edition 版には入っていません
- **Definitive Edition v1.1.0.5 専用**です。Definitive Edition がアップデートされたら、そのバージョンには当てられません

変な翻訳や表示のおかしいところが残っているかもしれません。見つけたら教えてもらえると直せるかもしれません。

## 更新履歴

<details>
<summary>ver1.5.0</summary>

- 「設定を変える」に「追加の設定」のページを足しました（レベル上限・道具の制限・がくしゅうそうち・もらえる経験値・タマゴ技思い出し・難易度などを、いつでもメニューから変えられます。RボタンかLボタンで切りかえます）
- 戦闘のテンポを「普通」「速い」「最速」から選べるようにしました（追加の設定の3ページ目）
- ダッシュを「ホールド」と「切り替え」から選べるようにしました（追加の設定の3ページ目）
- SELECTボタンのメニューを作り直しました。ボックス・むげんスプレー・手持ちの回復（HP・PP・状態異常）がどこでも使えます。回復を使いたくないときは設定で消せます
- ボックスの画面に「つれていく」と「あずける」を足しました（Yボタンでもできます）
- 相手を倒したときに入れ替えるかどうかを、「設定を変える」の「試合のルール」にまとめました
- つよさ画面の個体値を、数字で出すようにしました
- Wii のチートメニューを使いやすく作り直しました（調べたらすぐ一覧が出て、もらったあとも続けて選べます）
- ボックスなどの「なまえ」の並びとしぼりこみが、あいうえお順になりました
- 努力値・個体値を変える画面を作り直しました（1つの画面でまとめて見ながら変えられます）
- 野生のポケモンにボールを投げる画面を作り直しました（レベル・捕獲ずみかどうか・捕獲率が出ます。操作の説明は STARTボタンで見られます）
- 「3D背景」の設定を、追加の設定の3ページ目に移しました
- ボックス25〜40の名前が「BOX 25」のように英語だったのを直しました（今のセーブでも直ります。自分で付けた名前はそのままです）
- フレア団のアジトで聞けるパスワードが1つ英語のままだったのを「カエンジシのタテガミ」に直しました
- トレーナーの名前が「ユキト」になっていたのを「ダンデ」に直しました
- 会話やバトルの文の「。」を、公式と同じ書き方にそろえました
- 入れ替えの制限を「あり」にしても、入れ替えを聞かれていたのを直しました
- Definitive Edition で追加された技の説明を読みやすく直しました

</details>

<details>
<summary>ver1.4.3</summary>

- ver1.4.2 で、メガシンカのときに文字化けしたり、ゲームが止まったりしていたのを直しました
- メガシンカの文に、トレーナーの名前が出るようにしました（「〇〇の　〇〇ナイトと　トレーナー名の　キーストーンが　反応した！」）

</details>

<details>
<summary>ver1.4.2</summary>

- メガシンカのときの文を、本家ポケモンと同じ言い回しにしました（「〇〇の　〇〇ナイトと　トレーナー名の　キーストーンが　反応した！」）
- わざ忘れの画面とつよさ画面で、名前と性別マークやタイプ札が重なっていたのを直しました
- 伝説のポケモンの鳴き声で、英語のまま残っていたカプ・ブルルを日本語にしました

</details>

<details>
<summary>ver1.4.1</summary>

- 努力値・個体値の編集画面と、手持ちメニューの「努力値・個体値」を日本語にしました（EV・IV の表記をやめました）
- バトル画面の天気の札（WEATHER）を「てんき」にしました
- 伝説のポケモンがやられたときの鳴き声、フロアの案内、ヒントメダルをもらったときの文が英語のままだったのを日本語にしました
- 追加されたメニューやキャッチ画面の文を、本編に合わせた言い方に直しました
- 手持ち画面で、長い名前と性別マークが重なっていたのを直しました

</details>

<details>
<summary>ver1.4.0</summary>

- 最初の公開版です（本家版の ver1.4.0 と同じ内容を土台にしています）
- Definitive Edition で追加された技・メニュー・画面を日本語にしました

</details>

## クレジット

- **Boundless Black 2** © magickappy
  - 公式サイト：https://pokemonboundlessblack2.com/
- **Definitive Edition** © Background_Border_33
  - 配布ページ：https://rep0mancer.github.io/boundless-black-2-graf-keks-definitive-edition/
