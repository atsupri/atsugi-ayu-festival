# あつぎ鮎まつり案内 Web v1.7.3（通知設定修正版）

## 今回の変更

- 通知設定を「通知を許可する」ボタン1つに統合しました。
- 「Web Pushを有効にする」の追加操作と二段階表示を削除しました。
- 通知許可後、FCMトークン取得とRealtime Databaseへの端末登録を自動で続けて実行します。
- 登録失敗時は、画面に原因となるエラー情報を表示し、再登録できるようにしました。
- FCM登録がRealtime Databaseへの保存まで成功してから「設定済み」と判定するように変更しました。
- Firebase Messaging Service WorkerのFirebase APIキーをWebサイト本体と一致させ、Firebase SDKを本体と同じ9.23.0に統一しました。
- バージョン表示をv1.7.3に更新しました。

## 変更していないもの

- 店舗・施設情報、マップ、スケジュール、遅延情報
- お気に入り登録とlocalStorageへの保存
- notificationTokensへのお気に入り・通知設定の同期
- Firebase Authenticationによる管理者ログイン
- notification-worker.mjsの通知送信ロジック
- Google Analytics、アンケート、その他の既存画面・機能

## ファイル

- `index.html`：Webサイト本体
- `firebase-messaging-sw.js`：バックグラウンド通知用Service Worker
- `notification-worker.mjs`：サーバー側の通知処理

## 確認したこと

- HTML内のJavaScript構文チェック：成功
- Service WorkerのJavaScript構文チェック：成功
- notification-worker.mjsの構文チェック：成功
- Webサイト本体とService WorkerのFirebase APIキー、SDKバージョンの整合：確認済み
- 追加の「Web Pushを有効にする」ボタンと関連処理：削除確認済み

## 未確認・公開後に必要な確認

この作業環境から実際のFirebaseプロジェクトや利用者のブラウザへ接続して通知を送る実機テストは行っていません。GitHub Pagesへ3ファイルを配置した後、HTTPSの公開URLで通知許可から端末登録まで確認してください。

登録に失敗した場合は画面に表示されるエラーを確認してください。特にRealtime Databaseのセキュリティルールで `notificationTokens/{tokenHash}` への書き込みが許可されている必要があります。ルールを広く公開する変更は行わないでください。

Service Workerを更新した後、ブラウザに古いService Workerが残っている場合は、サイトを再読み込みして更新状態を確認してください。
