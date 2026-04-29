Scientific Calculator PWA 🚀
モダンな技術スタックを採用した、オフライン対応の多機能関数電卓アプリです。
Rails 8 と Hotwire をベースに、math.js を活用した高度な計算機能と、ネットワーク状態に左右されないユーザー体験を提供します。

✨ 主な機能
高度な数学計算: math.js を統合し、三角関数、対数、定数（π, e）などの複雑な数式に対応。

オフライン・ファースト: Service Worker と LocalStorage を活用し、インターネット接続がない環境でも計算と履歴保存が可能。

自動バックグラウンド同期: ネットワーク復帰時に、オフライン中の計算履歴を自動的にサーバーへ同期。

リアルタイム通知: 同期状態をバッジとトースト通知で視覚的にフィードバック。

ユーザー認証: Devise によるセキュアなログイン管理と、ユーザーごとの計算履歴保存。

モダン UI: グラスモフィズムを採用したデザイン、ダークモード/ライトモードの自動切替・保存機能。

データエクスポート: 計算履歴を CSV フォーマットでダウンロード可能。

🛠 技術スタック
Framework: Ruby on Rails 8.x

Frontend: Hotwire (Turbo / Stimulus), Tailwind CSS

Database: SQLite3 (Development) / PostgreSQL (Production)

Library: math.js (Calculation engine)

Authentication: Devise

🚀 セットアップ
このプロジェクトをローカル環境で実行するには、以下の手順に従ってください。

Bash
# リポジトリのクローン
git clone https://github.com/あなたのユーザー名/scientific_calculator.git
cd scientific_calculator

# 依存関係のインストール
bundle install
bin/rails db:prepare

# サーバーの起動
bin/dev
📂 フォルダ構成のポイント
app/javascript/controllers/calculator_controller.js: 計算ロジック、オフライン同期、UI制御のコア。

app/models/user.rb: ユーザーと計算履歴（Calculations）のアソシエーション。

app/controllers/calculations_controller.rb: 履歴の永続化と CSV 生成ロジック。

📝 ライセンス
このプロジェクトは MIT ライセンスの下で公開されています。

💡 GitHubへのアップロード手順（コマンド例）
まだリポジトリを作成・プッシュしていない場合は、以下の手順で進めてください。

GitHub上で新しいリポジトリを作成する。

以下のコマンドをターミナルで実行する：

Bash
# Gitの初期化
git init
git add .
git commit -m "Initial commit: Complete Scientific Calculator with Offline Sync"

# GitHubのリポジトリと紐付け
git remote add origin https://github.com/あなたのユーザー名/scientific_calculator.git
git branch -M main
git push -u origin main
<img width="1915" height="999" alt="スクリーンショット 2026-04-30 080252" src="https://github.com/user-attachments/assets/6cde76f1-da89-4499-9304-b3034ae3b62d" />
