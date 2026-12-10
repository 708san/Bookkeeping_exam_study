# v0.19 回帰検証記録
対象実装コミット: c8492b5532f6bed1c421fdc2bb5218f9a0faa10e
固定コミットのソースを取得し、JavaScriptの同期簡易互換ランナーで実行（node:test, node:assert/strictの使用メソッドを模倣）。Node.js標準ランナー・ブラウザ試験とは異なる。

|グループ|ファイル|ケース|成功|失敗|アサーション|
|---|---:|---:|---:|---:|---:|
|仕訳・決算・元帳・模試・復旧|8|141|141|0|1107|
|補助簿・教材・年度・進捗|7|25|25|0|1417|
|合計|15|166|166|0|2524|

対象ファイルはリポジトリツリー上の全15件と一致：
- qa/advanced-books.test.mjs
- qa/closing.test.mjs
- qa/engine.test.mjs
- qa/learning-guide.test.mjs
- qa/ledger.test.mjs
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

第4回固有の検証114件も成功（別集計）。決算期待値の独立算定: 売上255,000＋貸倒引当金戻入1,280＋受取利息1,200＝257,480。売上原価154,000＋家賃40,000＋給料70,000＋償却24,000＝288,000。純損失30,520。資産308,480、負債59,000、純資産249,480。繰越利益剰余金80,000−30,520＝49,480。

残る制約: 実ブラウザ、iPhone、Pages配信、Node.js標準ランナー、本番難易度、科目を選択して配置する技能の測定、独立した教材評価は未検証。第4回の財務諸表は科目の位置を与え、金額を入力させる独自様式。控除額は正の数で入力。
