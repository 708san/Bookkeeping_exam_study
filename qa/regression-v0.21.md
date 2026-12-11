# v0.21 全体回帰検証
対象実装コミット 244215a84aa6b7d05a6ab138bc11b33d4746c0a2
GitHubの固定コミットからソースを取得し、同期JavaScript簡易互換ランナーで node:test および node:assert/strict の使用メソッドを模倣して実行。一括取得上限のため3グループに分割。標準Node.jsランナー・実ブラウザの試験ではない。
|対象|ファイル|ケース|成功|失敗|アサーション|
|---|---:|---:|---:|---:|---:|
|教材・学習進捗|5|9|9|0|1737|
|仕訳・決算・元帳・模試・保存|8|141|141|0|1107|
|補助簿・財務諸表・年度|3|18|18|0|60|
|合計|16|168|168|0|2904|
リポジトリ内の全16ファイルと一致:
- qa/advanced-books.test.mjs
- qa/closing.test.mjs
- qa/engine.test.mjs
- qa/learning-guide.test.mjs
- qa/ledger.test.mjs
- qa/lesson-revisions.test.mjs
- qa/mock-sets.test.mjs
- qa/mock-statements.test.mjs
- qa/mock-tables.test.mjs
- qa/mock.test.mjs
- qa/pedagogy.test.mjs
- qa/quiz.test.mjs
- qa/recovery-draft.test.mjs
- qa/tables.test.mjs
- qa/training.test.mjs
- qa/year-books.test.mjs
新規実装の個別671検証も成功（別集計）。
限界：教材の正確性・理解しやすさ・合格相当の習熟を自動テストで保証しない。実読者評価、独立専門家評価、標準Node.js・ブラウザ・iPhone・Pages配信は未検証。残34単元の本文改訂、条件不足の確認問題の全件監査を継続する。
