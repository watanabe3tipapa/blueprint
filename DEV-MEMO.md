# DEV-MEMO — Blueprint

## 概要

URLを入力すると、そのページのコンテンツを抽出し、**2色（スカイブルー + 白）の方眼紙デザイン**（Blueprint）に変換した静的HTMLを生成するツール。

## デザイン仕様

| 要素 | 値 |
|---|---|
| ベースカラー | `#2a6ba0`（スカイブルー） |
| テキスト/ライン色 | `#ffffff`（白） |
| グリッド背景 | CSS `linear-gradient` 2方向で方眼紙風（40×40px） |
| フォント | `"Courier New", Courier, monospace` |
| 角丸 | なし（直線のみ） |
| ボーダー | `2px solid #fff` |

## アーキテクチャ

```
[入力: URL] → fetch HTML → Readabilityで本文抽出 → Nunjucksテンプレート適用 → 静的HTML出力
```

## ディレクトリ構成

```
blueprint/
├── src/
│   ├── cli.js              # CLI (commander: add, remove, list, build)
│   ├── convert.js          # 中核: fetch → extract → render → write
│   ├── extract.js          # Readability + jsdom でコンテンツ抽出
│   ├── render.js           # Nunjucks テンプレート適用
│   └── config.js           # sites/*.json のCRUD
├── sites/                  # 管理サイト設定 (1サイト=1JSON)
│   └── example.json
├── templates/
│   ├── blueprint.html      # Blueprintテンプレート (Nunjucks)
│   ├── portal.html         # Webポータル
│   └── assets/
│       ├── blueprint.css   # 2色デザイン + 方眼紙グリッド
│       ├── portal.css      # ポータルUI
│       └── portal.js       # ポータルインタラクション
├── dist/                   # GitHub Pages 公開ルート
├── tools/
│   └── build-all.js        # 全サイト一括変換 + アセットコピー + ポータル生成
├── .github/workflows/
│   ├── build-deploy.yml    # push main → 全変換 → gh-pages deploy
│   └── add-site.yml        # workflow_dispatch: フォームからURL追加
├── package.json
├── DEV-MEMO.md
└── .gitignore
```

## CLI コマンド

| コマンド | 動作 |
|---|---|
| `npm run blueprint add <slug> <url>` | サイト追加 + 即変換 |
| `npm run blueprint remove <slug>` | サイト削除 |
| `npm run blueprint list` | 管理サイト一覧 |
| `npm run blueprint build [slug]` | 全部/指定のみ再変換 |
| `npm run build` | 全サイト変換 + アセットコピー + ポータル生成 |

## 処理フロー: convert

```
URL → fetch (User-Agent付き) → jsdomでパース → Readability.parse() → {title, content} → Nunjucks renderString → dist/<slug>/index.html
```

## 処理フロー: フルビルド (npm run build)

1. sites/*.json を全読み込み
2. 各URLを convert → dist/<slug>/index.html
3. templates/assets/ → dist/assets/ にコピー
4. templates/portal.html → dist/index.html にコピー
5. sites.json を生成（ポータル用一覧データ）

## Webポータル連携

- `dist/index.html` が Webポータル（管理サイト一覧 + URL追加フォーム）
- フォーム送信 → GitHub API 経由で `add-site.yml` の `workflow_dispatch` を起動
- Actions 内で convert → commit → push → `build-deploy.yml` が自動発火 → gh-pages deploy
- ユーザーは `https://<user>.github.io/blueprint/<slug>/` で表示確認

## GitHub Actions

| ワークフロー | トリガー | 処理 |
|---|---|---|
| `build-deploy.yml` | push to main | `npm ci → npm run build → peaceiris/gh-pages deploy` |
| `add-site.yml` | workflow_dispatch | `npm ci → node src/cli.js add <slug> <url> → commit & push` |

## 技術スタック

| レイヤー | 技術 |
|---|---|
| ランタイム | Node.js 18+ (ESM) |
| HTML取得 | ビルトイン fetch (globalThis) |
| コンテンツ抽出 | `@mozilla/readability` + `jsdom` |
| テンプレート | `nunjucks` |
| CLI | `commander` |

## 開発メモ

- 相対パス: blueprint.html から assets へのパスは `../assets/blueprint.css`（dist/<slug>/ から dist/assets/ への相対）
- ポータルから blueprint.css を参照するときは `assets/blueprint.css`（dist/ からの相対）
- `add-site.yml` の `workflow_dispatch` には `repository_dispatch` の権限が必要。GitHub PAT を secret に設定するか、public repo では actions workflow の直接起動が可能。
- Readability が取得できないページは `content: '<p>No content extracted.</p>'` でフォールバック
