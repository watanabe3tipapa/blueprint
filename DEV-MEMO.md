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

## GitHub 公開情報

| 項目 | 値 |
|---|---|
| リモートリポジトリ | `https://github.com/watanabe3tipapa/blueprint` |
| GitHub Pages URL | `https://watanabe3tipapa.github.io/blueprint/` |
| 初回コミット | `56056e7` (32 files, 2302 insertions) |

### push / 初回デプロイ手順（実施済み）

```bash
git init
git add .
git commit -m "Initial commit: Blueprint URL converter"
gh repo create watanabe3tipapa/blueprint --public --source=. --remote=origin --push
# または既存リポジトリの場合:
# git remote add origin https://github.com/watanabe3tipapa/blueprint.git
# git push -u origin main
```

push 後、GitHub Actions の `build-deploy.yml` が自動起動:
1. `npm ci` + `npm run build` で全サイト変換 & アセットコピー & ポータル生成
2. `peaceiris/actions-gh-pages` で `dist/` → `gh-pages` ブランチにデプロイ
3. GitHub Pages が再デプロイ → `https://watanabe3tipapa.github.io/blueprint/` で公開

### サイト追加フロー

1. **CLI (ローカル)**: `node src/cli.js add <slug> <url>` → commit → push
2. **GitHub Actions (Web)**: Actions タブ → Add Site → Run workflow → slug / url 入力
3. **Webポータル**: `dist/index.html` → フォーム送信 → GitHub API (workflow_dispatch) 起動
4. いずれの場合も `build-deploy.yml` が発火し、gh-pages に自動デプロイ

### テンプレートファイル一覧（READMEテンプレートリポジトリ準拠）

```
blueprint/
├── README.md              # 英語版 README
├── README_ja.md           # 日本語版 README
├── CONTRIBUTING.md        # コントリビューションガイド (英語)
├── CONTRIBUTING_ja.md     # コントリビューションガイド (日本語)
├── CODE_OF_CONDUCT.md     # 行動規範 (英語)
├── CODE_OF_CONDUCT_ja.md  # 行動規範 (日本語)
├── SECURITY.md            # セキュリティポリシー (英語)
├── SECURITY_ja.md         # セキュリティポリシー (日本語)
├── CHANGELOG.md           # 変更履歴 (Keep a Changelog 準拠)
└── .github/
    ├── FUNDING.yml              # スポンサー設定
    ├── ISSUE_TEMPLATE/
    │   ├── bug_report.md        # バグ報告テンプレート
    │   └── feature_request.md   # 機能リクエストテンプレート
    ├── PULL_REQUEST_TEMPLATE.md # PRテンプレート
    └── workflows/
        ├── build-deploy.yml     # メインCI/CD（変換→デプロイ）
        ├── add-site.yml         # URL追加ワークフロー
        └── test.yml            # テストワークフロー
```

## Phase 2 候补 (未着手)

- 画像のBlueprint化（2値化/白線化）の改善
- コードブロック/テーブルの専用スタイル強化
- キャッシュ戦略（同一URLの再変換スキップ）
- Cloudflare Worker 方式の Webフォーム（リアルタイム変換プレビュー）
