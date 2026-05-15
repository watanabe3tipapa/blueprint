[![Blueprint](https://via.placeholder.com/150x50?text=Blueprint)](https://github.com/watanabe3tipapa/blueprint)

<!-- badges -->
[![License](https://img.shields.io/github/license/watanabe3tipapa/blueprint.svg)](LICENSE)
[![Version](https://img.shields.io/github/v/release/watanabe3tipapa/blueprint.svg)](https://github.com/watanabe3tipapa/blueprint/releases)
[![Node](https://img.shields.io/node/v/blueprint.svg)](https://nodejs.org)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Maintenance](https://img.shields.io/badge/Maintenance-Active-brightgreen.svg)](https://github.com/watanabe3tipapa/blueprint)
[![Changelog](https://img.shields.io/badge/Changelog-Keep%20a%20Changelog-green.svg)](CHANGELOG.md)
[![Build](https://github.com/watanabe3tipapa/blueprint/actions/workflows/build-deploy.yml/badge.svg)](https://github.com/watanabe3tipapa/blueprint/actions)

[English](README.md) | [日本語](README_ja.md)

# Blueprint

任意のWebページのURLを入力すると、**2色（スカイブルー `#2a6ba0` + 白）の方眼紙デザイン**（Blueprint）に変換した静的HTMLを生成するツールです。

## 特徴

- **URL → Blueprint変換** — URLをFetchし、Readabilityで本文抽出、Blueprintテーマでラップ
- **CLIツール** — `add` / `remove` / `list` / `build` コマンドでサイト管理
- **Webポータル** — ブラウザ上で管理サイト一覧表示、フォームから新規URL追加・変換
- **複数サイト管理** — 複数URLを一括管理、1コマンドで全再変換
- **GitHub Actions CI/CD** — push時に自動変換＆GitHub Pagesへデプロイ

## インストール

```bash
git clone https://github.com/watanabe3tipapa/blueprint.git
cd blueprint
npm install
```

## 使い方

```bash
# URLを追加して変換
node src/cli.js add my-site https://example.com

# 管理サイト一覧
node src/cli.js list

# 全サイト（または特定サイト）を再変換
node src/cli.js build
node src/cli.js build my-site

# サイト削除
node src/cli.js remove my-site

# フルビルド（全変換 + アセットコピー + ポータル生成）
npm run build
```

### CLI コマンド一覧

| コマンド | 説明 |
|---|---|
| `blueprint add <slug> <url>` | サイト追加 & 変換 |
| `blueprint remove <slug>` | サイト削除 |
| `blueprint list` | 管理サイト一覧表示 |
| `blueprint build [slug]` | 全サイト or 特定サイトを再変換 |

### Webポータル

`dist/index.html` を開くと、変換済みサイトの一覧とURL追加フォームが表示されます。  
フォーム送信でGitHub Actionsのworkflow_dispatchを起動し、自動変換＆デプロイまで実行します。

### プロジェクト構成

```
blueprint/
├── src/                 # コアロジック
│   ├── cli.js           # CLIエントリ
│   ├── convert.js       # fetch → extract → render → write
│   ├── extract.js       # Readabilityラッパー
│   ├── render.js        # Nunjucksテンプレート適用
│   └── config.js        # sites/*.json CRUD
├── templates/           # Blueprintテーマ & ポータル
│   ├── blueprint.html   # Blueprintページテンプレート
│   ├── portal.html      # Webポータルテンプレート
│   └── assets/          # CSS / JS
├── sites/               # サイト設定 (JSON)
├── dist/                # ビルド出力 (GitHub Pages公開ルート)
├── tools/build-all.js   # 一括ビルドスクリプト
└── .github/workflows/   # CI/CD ワークフロー
```

## コントリビューション

コントリビューションは大歓迎です！まず[CONTRIBUTING.md](CONTRIBUTING.md)と[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)をお読みください。

## ライセンス

MITライセンス — 詳細は[LICENSE](LICENSE)ファイルを参照してください。

## 連絡先

GitHub: [https://github.com/watanabe3tipapa/blueprint](https://github.com/watanabe3tipapa/blueprint)
