# Spinelのしくみ

RubyのAOTコンパイラ「Spinel」の使い方から内部実装までを、実際の出力とソースで追う日本語のオンラインブックです。

**https://yuuu.github.io/spinel-book/**

## 内容

| 部 | 章 | テーマ |
|---|---|---|
| 第I部 使ってみる | 1〜7 | Spinelとは何か、最初のプログラム、spin、書けるRuby、型を意識して書く、Cとつなぐ、検証と計測のツール |
| 第II部 ビルドする | 8〜9 | Spinelをビルドする、Rubyがバイナリになるまで |
| 第III部 コンパイラの内部 | 10〜17 | 全体像、フロントエンド、型と表現、解析の流れ、型が決まるまで繰り返す（不動点）、呼び出しの解決、C生成、最適化 |
| 第IV部 ランタイムの内部 | 18〜20 | 文字列・配列・ハッシュ・正規表現、ガベージコレクタ、例外・Fiber・Thread |
| 第V部 その先へ | 21〜22 | ソースを読み、手を入れる、付録 |

対象はSpinelのリリース **2026.12.22**(コミット `fc782a4d42`)です。ほかの版では、本文中の行番号や生成コードが異なる場合があります。

## 誤りの報告・修正の提案

内容に誤りや分かりにくい箇所を見つけたら、[Issues](https://github.com/yuuu/spinel-book/issues) または [Pull Requests](https://github.com/yuuu/spinel-book/pulls) でお知らせください。

## ファイル構成

ビルド手順のない静的なHTMLです。`main` ブランチのルートをGitHub Pagesでそのまま公開しています。

- `index.html` — 表紙と目次
- `01-*.html` 〜 `22-*.html` — 各章
- `style.css` — 全ページ共通のスタイル
- `script.js` — 見出しのリンクコピー、TOPへ戻るボタン、スマホ用の章メニュー
- `favicon.svg` / `favicon.png` / `apple-touch-icon.png` — アイコン
- `og-image.png` — SNSで共有したときに表示されるOGP画像

手元で確認するときは、リポジトリのルートで任意の静的サーバーを起動します。

```sh
ruby -run -e httpd . -p 8000
# または
python3 -m http.server 8000
```
