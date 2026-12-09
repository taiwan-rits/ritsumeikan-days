# 立命館デイズ

立命館高校の生徒になり、36か月の学校生活を過ごす非公式のブラウザゲームです。インストールやAPIキーは不要です。

## 遊び方

- 名前を入力して入学すると、性別・能力・1年生のコースなどがランダムに決まります。
- 1か月は通常速度で60秒。日常・行事・部活動の出来事がタイムラインに届きます。
- 部活動、委員会、コースなどを選びます。運動系・文化系・生徒会に対応しています。
- 成績表は年3回、学年末は教科別の5段階評定を確認できます。
- 高2の3月に、高3のコース継続・変更を選べます。SS・SSGからCE・GL、GLからCEへ変更でき、高3の4月から反映されます。
- 卒業画面では、成績の変化や部活動・委員会の経験に応じた担任の先生からのコメントが届きます。
- 恋愛・友達・行事・部活などの青春イベント72種類を追加。交際状況や季節に応じて自動で届き、各イベントは3年間に一度だけ登場します。
- 日本語・英語・中国語、再生速度の変更、自動保存に対応しています。

保存先は利用しているブラウザです。別の端末や別のブラウザには自動で引き継がれません。

## GitHub Pagesで公開

このフォルダーの**中身**をリポジトリのルートに配置してください。`index.html` と `assets/` が同じ階層にある構成です。

1. リポジトリの **Settings → Pages** を開きます。
2. **Source** を **Deploy from a branch** にします。
3. **Branch** を `main`、フォルダーを `/(root)` にして保存します。
4. Pages画面に公開URLが表示されたら、そのURLから遊べます。

ビルド処理は不要です。`.nojekyll` を同梱しています。

公式手順：[GitHub Pagesの公開元の設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## ローカルで起動

`index.html` をブラウザで開きます。HTTPでの確認には、フォルダー内で次を実行します。

```sh
python -m http.server 8765
```

その後、`http://localhost:8765` を開きます。

## ファイル構成

| ファイル | 内容 |
| --- | --- |
| `index.html` | ゲーム画面の入口 |
| `game.js` | 時間進行、成績、保存、画面表示 |
| `content.js` | 基本データ、教科、コース、翻訳 |
| `experiences.js` | 学校生活のイベント |
| `incidents.js` | 自動で発生する出来事 |
| `campus-life.js` | 学校・施設紹介、部活イベント |
| `youth-life.js` | 恋愛・友達・行事などの青春イベント |
| `style.css`, `play.css`, `brand.css`, `campus.css` | 画面デザインと演出 |
| `assets/` | ロゴ、施設写真、画像設定 |
| `check.cjs` | ゲーム進行の検証 |

検証にはNode.jsを使います。

```sh
node check.cjs
```

## 学校情報と画像の出典

- [立命館中学校・高等学校：施設紹介](https://www.ritsumei.ac.jp/nkc/introduce/facilities/)
- [探究](https://www.ritsumei.ac.jp/nkc/education/inquiry/)
- [グローバル教育](https://www.ritsumei.ac.jp/nkc/education/international/)
- [生徒会](https://www.ritsumei.ac.jp/nkc/schoollife/student/)
- [コース紹介](https://www.ritsumei.ac.jp/nkc/course/third2/)
- [地域活動・ボランティア](https://www.ritsumei.ac.jp/nkc/schoollife/volunteer/)

施設写真ごとの参照先は `assets/facilities/sources.json` に記録しています。ロゴ・写真などの第三者素材の権利は各権利者に帰属します。

本作は学校公式の制作物ではありません。登場人物とエピソードは架空です。成績評価、コース人数、TOEFL、修学旅行、進路判定などはゲームの設定であり、現行の正式な学校制度や推薦条件を示すものではありません。
