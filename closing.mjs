export const closingCases=[{"id":"d01","title":"商品売買と決算整理","rows":[["現金",120000,0],["仕入",40000,0],["売上",0,60000],["資本金",0,100000]],"adjustments":[{"text":"期首商品なし。期末商品の棚卸高は10,000円。三分法、仕入勘定で売上原価を計算する。","debits":[["繰越商品",10000]],"credits":[["仕入",10000]],"why":"売れ残った商品は翌期以降に販売する資産。仕入40,000円から10,000円を除く。"}]},{"id":"d02","title":"複数の決算整理と財務諸表","rows":[["普通預金",90000,0],["売掛金",50000,0],["備品",60000,0],["仕入",70000,0],["支払家賃",24000,0],["買掛金",0,30000],["資本金",0,150000],["売上",0,114000]],"adjustments":[{"text":"期末商品15,000円。期首商品はゼロ。三分法、仕入勘定で売上原価を計算する。","debits":[["繰越商品",15000]],"credits":[["仕入",15000]],"why":"仕入70,000円から売れ残り15,000円を除く。"},{"text":"備品は期首取得・通年使用、耐用年数5年、残存価額ゼロ、定額法・間接法。当期償却未記帳。","debits":[["減価償却費",12000]],"credits":[["備品減価償却累計額",12000]],"why":"60,000÷5＝12,000。"},{"text":"支払家賃24,000円のうち6,000円は翌期分。","debits":[["前払家賃",6000]],"credits":[["支払家賃",6000]],"why":"翌期分は当期の費用でなく資産。"},{"text":"売掛金に2%の貸倒引当金を設定。既存残高なし。","debits":[["貸倒引当金繰入",1000]],"credits":[["貸倒引当金",1000]],"why":"50,000×2%＝1,000。"}]}];
closingCases.push({
  "id": "d03",
  "title": "総合決算：4つの経過勘定・借越・純損失",
  "rows": [
    [
      "現金",
      30000,
      0
    ],
    [
      "売掛金",
      80000,
      0
    ],
    [
      "備品",
      120000,
      0
    ],
    [
      "繰越商品",
      20000,
      0
    ],
    [
      "仕入",
      100000,
      0
    ],
    [
      "支払家賃",
      36000,
      0
    ],
    [
      "給料",
      50000,
      0
    ],
    [
      "通信費",
      8000,
      0
    ],
    [
      "支払利息",
      4000,
      0
    ],
    [
      "買掛金",
      0,
      50000
    ],
    [
      "当座預金",
      0,
      12000
    ],
    [
      "備品減価償却累計額",
      0,
      24000
    ],
    [
      "貸倒引当金",
      0,
      2000
    ],
    [
      "資本金",
      0,
      150000
    ],
    [
      "繰越利益剰余金",
      0,
      40000
    ],
    [
      "売上",
      0,
      150000
    ],
    [
      "受取家賃",
      0,
      20000
    ]
  ],
  "adjustments": [
    {
      "text": "期末商品棚卸高25,000円。仕入勘定で売上原価を計算する。",
      "debits": [
        [
          "仕入",
          20000
        ],
        [
          "繰越商品",
          25000
        ]
      ],
      "credits": [
        [
          "繰越商品",
          20000
        ],
        [
          "仕入",
          25000
        ]
      ],
      "why": "期首商品20,000＋仕入100,000−期末商品25,000＝売上原価95,000円。修正記入欄には借貸の発生額をそれぞれ記入する。"
    },
    {
      "text": "備品はすべて期首以前の取得。耐用年数5年、残存価額0、定額法・間接法。当期は全期間使用、当期償却未記帳。",
      "debits": [
        [
          "減価償却費",
          24000
        ]
      ],
      "credits": [
        [
          "備品減価償却累計額",
          24000
        ]
      ],
      "why": "120,000÷5＝当期償却24,000円。既存累計24,000円に加え、期末累計48,000円、帳簿価額72,000円。"
    },
    {
      "text": "期末売掛金に対して2%の貸倒引当金を差額補充法で設定する。",
      "debits": [
        [
          "貸倒引当金",
          400
        ]
      ],
      "credits": [
        [
          "貸倒引当金戻入",
          400
        ]
      ],
      "why": "必要額80,000×2%＝1,600円。既存2,000円との差400円は戻入収益。引当金の期末貸方残高は1,600円。"
    },
    {
      "text": "支払家賃のうち6,000円は翌期分である。全額費用計上済み。",
      "debits": [
        [
          "前払家賃",
          6000
        ]
      ],
      "credits": [
        [
          "支払家賃",
          6000
        ]
      ],
      "why": "翌期分を費用から資産へ振り替える。当期家賃30,000円。"
    },
    {
      "text": "受取家賃のうち8,000円は翌期分である。全額収益計上済み。",
      "debits": [
        [
          "受取家賃",
          8000
        ]
      ],
      "credits": [
        [
          "前受家賃",
          8000
        ]
      ],
      "why": "翌期分を収益から負債へ振り替える。当期受取家賃12,000円。"
    },
    {
      "text": "当期発生の未収利息3,000円を計上する。未記帳。",
      "debits": [
        [
          "未収利息",
          3000
        ]
      ],
      "credits": [
        [
          "受取利息",
          3000
        ]
      ],
      "why": "現金受取前でも当期の収益と受取権を認識する。"
    },
    {
      "text": "当期発生の未払利息2,000円を計上する。未記帳。",
      "debits": [
        [
          "支払利息",
          2000
        ]
      ],
      "credits": [
        [
          "未払利息",
          2000
        ]
      ],
      "why": "支払前でも当期の費用と支払義務を認識する。整理後支払利息6,000円。"
    },
    {
      "text": "通信費として購入・記帳した切手の期末未使用額は2,000円。",
      "debits": [
        [
          "貯蔵品",
          2000
        ]
      ],
      "credits": [
        [
          "通信費",
          2000
        ]
      ],
      "why": "未使用分を資産とし、当期通信費6,000円。"
    },
    {
      "text": "当座預金は一勘定制。貸方残高を当座借越に振り替える。",
      "debits": [
        [
          "当座預金",
          12000
        ]
      ],
      "credits": [
        [
          "当座借越",
          12000
        ]
      ],
      "why": "当座預金の貸方残高を消去し、実際の借越額を負債に表示する。"
    }
  ],
  "notes": "期末配当・増資・法人税等の追加整理はないものとする。金額は円。純損失の集計欄と繰越利益剰余金の欠損は負数で入力する。ただし精算表・勘定式損益計算書の純損失は所定側に正の金額で記入する。"
});
const types={"前受家賃":"liability","受取家賃":"revenue","当座預金":"asset","当座借越":"liability","給料":"expense","未払給料":"liability","貸倒引当金戻入":"revenue","未収利息":"asset","受取利息":"revenue","繰越利益剰余金":"equity","通信費":"expense","貯蔵品":"asset","支払利息":"expense","未払利息":"liability","現金":"asset","普通預金":"asset","売掛金":"asset","備品":"asset","繰越商品":"asset","前払家賃":"asset","貸倒引当金":"asset","備品減価償却累計額":"asset","買掛金":"liability","資本金":"equity","売上":"revenue","仕入":"expense","支払家賃":"expense","減価償却費":"expense","貸倒引当金繰入":"expense"};
export function close(c){const m=new Map();const put=(a,d,k)=>{if(!types[a]||![d,k].every(n=>Number.isSafeInteger(n)&&n>=0))throw Error("invalid account/amount");m.set(a,(m.get(a)||0)+d-k)};for(const [a,d,k] of c.rows)put(a,d,k);if([...m.values()].reduce((s,n)=>s+n,0)!==0)throw Error("opening imbalance");for(const j of c.adjustments){if(j.debits.reduce((s,r)=>s+r[1],0)!==j.credits.reduce((s,r)=>s+r[1],0))throw Error("adjustment imbalance");for(const [a,n]of j.debits)put(a,n,0);for(const [a,n]of j.credits)put(a,0,n)}const r={assets:0,liabilities:0,equity:0,revenue:0,expenses:0,profit:0,rows:[]};for(const [a,n]of m){const type=types[a];r.rows.push({account:a,debit:Math.max(n,0),credit:Math.max(-n,0),type});if(type==="asset")r.assets+=n;if(type==="liability")r.liabilities-=n;if(type==="equity")r.equity-=n;if(type==="revenue")r.revenue-=n;if(type==="expense")r.expenses+=n}r.profit=r.revenue-r.expenses;r.equity+=r.profit;if(r.assets!==r.liabilities+r.equity)throw Error("balance sheet imbalance");return r}
export function checkNumber(raw,expected){return /^-?\d+$/.test(String(raw))&&Number.isSafeInteger(Number(raw))&&Number(raw)===expected}
