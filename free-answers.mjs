// Original independent exercises, not generated from existing solved examples.
import {aliases} from './account-aliases.mjs';
export const freeCases=[
  {
    "id": "x01",
    "title": "試算表：取引資料だけから残高を求める",
    "lessons": [
      "l04",
      "l17"
    ],
    "intro": "新設会社。期首残高なし。三分法、税・手数料なし。以下の取引から残高試算表を作成する。決算整理はまだ行わない。残高が0の科目は記入しない。",
    "events": [
      "6/1 株主から150,000円の出資を受け、全額普通預金・資本金とした。",
      "6/2 普通預金から30,000円を現金で引き出した。",
      "6/3 商品42,000円を掛けで仕入れた。",
      "6/5 商品78,000円を掛けで販売した。",
      "6/8 売掛金35,000円を普通預金で回収した。",
      "6/12 買掛金20,000円を普通預金から支払った。",
      "6/20 当月の家賃12,000円を現金で支払った。",
      "6/25 当月使用する事務用品1,500円を現金で購入し、全額費用とした。"
    ],
    "sections": [
      {
        "title": "残高試算表",
        "left": [
          [
            "普通預金",
            135000
          ],
          [
            "現金",
            16500
          ],
          [
            "売掛金",
            43000
          ],
          [
            "仕入",
            42000
          ],
          [
            "支払家賃",
            12000
          ],
          [
            "消耗品費",
            1500
          ]
        ],
        "right": [
          [
            "資本金",
            150000
          ],
          [
            "買掛金",
            22000
          ],
          [
            "売上",
            78000
          ]
        ],
        "total": 250000
      }
    ],
    "explanations": [
      "普通預金：150,000−30,000＋35,000−20,000＝135,000円。",
      "現金：30,000−12,000−1,500＝16,500円。",
      "売掛金：78,000−35,000＝43,000円。買掛金：42,000−20,000＝22,000円。",
      "三分法の整理前残高では、仕入42,000円と売上78,000円をそのまま残す。商品原価の決算整理はまだ行わない。",
      "借方135,000＋16,500＋43,000＋42,000＋12,000＋1,500＝250,000円。貸方150,000＋22,000＋78,000＝250,000円。"
    ]
  },
  {
    "id": "x02",
    "title": "決算：複数の整理事項と純利益",
    "lessons": [
      "l18",
      "l22",
      "l19",
      "l34",
      "l37",
      "l49",
      "l33",
      "l64"
    ],
    "intro": "12月末決算。三分法・仕入勘定で原価算定。整理前残高試算表と整理事項から勘定式の損益計算書と貸借対照表を作成する。すべての整理仕訳は未記帳。他の取引・配当・税の追加処理なし。",
    "trial": [
      [
        "現金",
        58000,
        0
      ],
      [
        "普通預金",
        92000,
        0
      ],
      [
        "売掛金",
        64000,
        0
      ],
      [
        "繰越商品",
        24000,
        0
      ],
      [
        "備品",
        180000,
        0
      ],
      [
        "仕入",
        136000,
        0
      ],
      [
        "支払家賃",
        36000,
        0
      ],
      [
        "給料",
        72000,
        0
      ],
      [
        "通信費",
        9000,
        0
      ],
      [
        "買掛金",
        0,
        57000
      ],
      [
        "資本金",
        0,
        210000
      ],
      [
        "繰越利益剰余金",
        0,
        40000
      ],
      [
        "備品減価償却累計額",
        0,
        36000
      ],
      [
        "貸倒引当金",
        0,
        1000
      ],
      [
        "売上",
        0,
        327000
      ]
    ],
    "events": [
      "期末商品30,000円。",
      "備品は期首以前に取得、耐用年数5年、残存0、通年使用、定額法・間接法。",
      "期末売掛金に対し2%の貸倒引当金を差額補充法で設定する。",
      "支払家賃のうち翌期分6,000円。",
      "当期未払給料8,000円。",
      "通信費として記帳した切手の未使用分1,000円。",
      "当期未収利息2,000円。"
    ],
    "sections": [
      {
        "title": "損益計算書",
        "left": [
          [
            "売上原価",
            130000
          ],
          [
            "減価償却費",
            36000
          ],
          [
            "貸倒引当金繰入",
            280
          ],
          [
            "支払家賃",
            30000
          ],
          [
            "給料",
            80000
          ],
          [
            "通信費",
            8000
          ],
          [
            "当期純利益",
            44720
          ]
        ],
        "right": [
          [
            "売上",
            327000
          ],
          [
            "受取利息",
            2000
          ]
        ],
        "total": 329000
      },
      {
        "title": "貸借対照表",
        "left": [
          [
            "現金",
            58000
          ],
          [
            "普通預金",
            92000
          ],
          [
            "売掛金",
            62720
          ],
          [
            "繰越商品",
            30000
          ],
          [
            "備品",
            108000
          ],
          [
            "前払家賃",
            6000
          ],
          [
            "貯蔵品",
            1000
          ],
          [
            "未収利息",
            2000
          ]
        ],
        "right": [
          [
            "買掛金",
            57000
          ],
          [
            "未払給料",
            8000
          ],
          [
            "資本金",
            210000
          ],
          [
            "繰越利益剰余金",
            84720
          ]
        ],
        "total": 359720
      }
    ],
    "explanations": [
      "売上原価＝期首商品24,000＋仕入136,000−期末商品30,000＝130,000円。",
      "当期償却180,000÷5＝36,000円。期末累計72,000円、備品純額108,000円。",
      "引当必要額64,000×2%＝1,280円。既存1,000円との差280円を繰入。売掛金純額62,720円。",
      "家賃36,000−6,000＝30,000円、給料72,000＋8,000＝80,000円、通信費9,000−1,000＝8,000円。",
      "未収利息2,000円を当期収益に追加。収益327,000＋2,000＝329,000円、費用130,000＋36,000＋280＋30,000＋80,000＋8,000＝284,280円。純利益44,720円を損益借方へ。",
      "繰越利益剰余金40,000＋44,720＝84,720円。負債65,000円＋純資産294,720円＝資産359,720円。"
    ]
  },
  {
    "id": "x03",
    "title": "決算：借越・引当戻入・純損失と欠損",
    "lessons": [
      "l22",
      "l35",
      "l42",
      "l34",
      "l33",
      "l64",
      "l18",
      "l49"
    ],
    "intro": "12月末決算。三分法・仕入勘定で原価算定。整理前残高試算表と整理事項から勘定式財務諸表を作成する。すべての整理仕訳は未記帳。他の取引・配当・税の追加処理なし。",
    "trial": [
      [
        "現金",
        18000,
        0
      ],
      [
        "売掛金",
        50000,
        0
      ],
      [
        "繰越商品",
        20000,
        0
      ],
      [
        "備品",
        100000,
        0
      ],
      [
        "仕入",
        86000,
        0
      ],
      [
        "支払家賃",
        24000,
        0
      ],
      [
        "給料",
        50000,
        0
      ],
      [
        "支払利息",
        2000,
        0
      ],
      [
        "当座預金",
        0,
        9000
      ],
      [
        "買掛金",
        0,
        35000
      ],
      [
        "備品減価償却累計額",
        0,
        20000
      ],
      [
        "貸倒引当金",
        0,
        2000
      ],
      [
        "資本金",
        0,
        100000
      ],
      [
        "繰越利益剰余金",
        0,
        15000
      ],
      [
        "売上",
        0,
        157000
      ],
      [
        "受取家賃",
        0,
        12000
      ]
    ],
    "events": [
      "期末商品18,000円。",
      "備品は期首以前に取得、耐用年数5年、残存0、通年使用、定額法・間接法。",
      "期末売掛金に対し2%の貸倒引当金を差額補充法で設定する。",
      "受取家賃のうち翌期分4,000円。",
      "当期未払利息3,000円。",
      "当座預金は一勘定制。決算で貸方残高を当座借越へ振り替える。"
    ],
    "sections": [
      {
        "title": "損益計算書",
        "left": [
          [
            "売上原価",
            88000
          ],
          [
            "減価償却費",
            20000
          ],
          [
            "支払家賃",
            24000
          ],
          [
            "給料",
            50000
          ],
          [
            "支払利息",
            5000
          ]
        ],
        "right": [
          [
            "売上",
            157000
          ],
          [
            "受取家賃",
            8000
          ],
          [
            "貸倒引当金戻入",
            1000
          ],
          [
            "当期純損失",
            21000
          ]
        ],
        "total": 187000
      },
      {
        "title": "貸借対照表",
        "left": [
          [
            "現金",
            18000
          ],
          [
            "売掛金",
            49000
          ],
          [
            "繰越商品",
            18000
          ],
          [
            "備品",
            60000
          ]
        ],
        "right": [
          [
            "当座借越",
            9000
          ],
          [
            "買掛金",
            35000
          ],
          [
            "前受家賃",
            4000
          ],
          [
            "未払利息",
            3000
          ],
          [
            "資本金",
            100000
          ],
          [
            "繰越利益剰余金",
            -6000
          ]
        ],
        "total": 145000
      }
    ],
    "explanations": [
      "売上原価＝20,000＋86,000−18,000＝88,000円。",
      "当期償却100,000÷5＝20,000円、期末累計40,000円、備品純額60,000円。",
      "引当必要額50,000×2%＝1,000円。既存2,000円から1,000円を戻入し収益計上。債権純額49,000円。",
      "受取家賃12,000−4,000＝8,000円、支払利息2,000＋3,000＝5,000円。当座預金の貸方9,000円を借越負債へ移す。",
      "収益157,000＋8,000＋1,000＝166,000円、費用88,000＋20,000＋24,000＋50,000＋5,000＝187,000円。純損失21,000円は損益貸方に記入する。",
      "期末繰越利益剰余金15,000−21,000＝−6,000円。負債51,000円＋純資産94,000円＝資産145,000円。欠損は純資産の控除であり負債ではない。"
    ]
  }
];
const normalize=v=>String(v??'').normalize('NFKC').trim().replace(/\s+/g,'');
function parseAmount(v){const s=normalize(v).replace(/^[−－]/,'-');if(!/^-?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(s))return null;const n=Number(s.replace(/,/g,''));return Number.isSafeInteger(n)?n:null}
function nameMatch(expected,actual){const specific={'繰越商品':['商品'],'売掛金':['売掛金純額','売掛金(純額)','売掛金差引額'],'備品':['備品純額','備品(純額)','備品差引額'],'繰越利益剰余金':['繰越利益剰余金(決算後)']};return [expected,...(aliases[expected]||[]),...(specific[expected]||[])].map(normalize).includes(normalize(actual))}
export function gradeFreeSection(section,answer){const outcomes=[],details=[];let extra=0,correct=0,required=0;for(const side of ['left','right']){const expected=section[side],used=new Set();required+=expected.length;for(const [index,row]of (answer[side]||[]).entries()){const name=normalize(row[0]),raw=normalize(row[1]);if(!name&&!raw)continue;const amount=parseAmount(raw),match=expected.findIndex(([a])=>nameMatch(a,name));let reason='';if(!name||amount===null)reason='科目または金額が未入力・形式不正';else if(match<0){reason=section[side==='left'?'right':'left'].some(([a])=>nameMatch(a,name))?'反対側に記入する科目':'この側に不要な科目'}else if(used.has(match))reason='同じ科目を重複記入';else{used.add(match);if(amount===expected[match][1])correct++;else reason='金額が異なる（正答 '+expected[match][1].toLocaleString('ja-JP')+'円）'}if(reason){if(match<0||!name||amount===null||reason.includes('重複'))extra++;details.push({side,index,name,reason})}outcomes.push({side,index,ok:!reason})}for(const [i,[name,amount]]of expected.entries())if(!used.has(i))details.push({side,index:null,name,reason:'必要な科目が未記入（'+amount.toLocaleString('ja-JP')+'円）'});required++;const totalOk=parseAmount(answer[side+'Total'])===section.total;if(totalOk)correct++;else details.push({side,index:null,name:'合計',reason:'正答 '+section.total.toLocaleString('ja-JP')+'円'});outcomes.push({side,index:'total',ok:totalOk})}return {correct,required,extra,passed:correct===required&&extra===0,details,outcomes}}
export function gradeFreeCase(c,answers){const sections=c.sections.map((s,i)=>gradeFreeSection(s,answers[i]||{}));return {sections,correct:sections.reduce((n,s)=>n+s.correct,0),required:sections.reduce((n,s)=>n+s.required,0),extra:sections.reduce((n,s)=>n+s.extra,0),passed:sections.every(s=>s.passed)}}
