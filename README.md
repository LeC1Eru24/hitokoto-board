# 今日のひとこと掲示板

Node.js / Express / Pug / Bootstrapを使った簡単な投稿掲示板です。

## ローカルで起動する方法
1. Node.jsをインストールします。
2. このフォルダでターミナルを開きます。
3. `npm install` を実行します。
4. `npm start` を実行します。
5. ブラウザで `http://localhost:3000` を開きます。

## Renderで公開する方法
1. GitHubにこのプロジェクトをアップロードします。
2. RenderでNew Web Serviceを作成し、GitHubリポジトリを接続します。
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Deploy後、Renderが発行したURLを提出します。

※投稿データはメモリ上に保存されるため、サーバーの再起動時に消えます。学習用の簡易アプリです。
