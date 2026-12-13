// Conservative subset confirmed in both published 3rd-grade tables.
// Do not merge generic names with other canonical accounts (e.g. 仮払金).
export const aliases={"前払金":["前渡金"],"未収入金":["未収金"],"旅費交通費":["旅費","交通費"],"給料":["給料手当","賃金給料"],"広告宣伝費":["広告費","広告料","宣伝費"],"消耗品費":["事務用消耗品費"],"貸倒引当金繰入":["貸倒引当金繰入額"],"雑損":["雑損失"],"租税公課":["公租公課"],"法人税、住民税及び事業税":["法人税等"],"未収利息":["未収収益"],"未払利息":["未払費用"],"前払家賃":["前払費用"],"前受家賃":["前受収益"]};
Object.assign(aliases,{"発送費":["支払運賃","発送運賃"],"法定福利費":["社会保険料"],"支払手数料":["販売手数料"],"水道光熱費":["光熱水費"],"保険料":["支払保険料","火災保険料"],"修繕費":["修繕料","支払修繕料","修理費"],"保管費":["保管料","倉庫料"],"車両運搬具":["車両","運搬具"],"借入金":["銀行借入金"],"雑益":["雑収入","雑収益"],"貸倒引当金戻入":["貸倒引当金戻入益"],"前払保険料":["前払費用"],"未収家賃":["未収収益"],"前受地代":["前受収益"],"前受手数料":["前受収益"],"未払給料":["未払費用"]});
export const aliasOptions=Object.values(aliases).flat();
export function matchesName(expected,actual,strict=false){return expected===actual||(!strict&&(aliases[expected]||[]).includes(actual))}

// 2026/2027 A/B tables: conditional names are kept separate from unconditional aliases.
export const conditionalAliases={
  "普通預金": [
    "銀行預金"
  ],
  "定期預金": [
    "銀行預金"
  ],
  "手形貸付金": [
    "貸付金"
  ],
  "従業員貸付金": [
    "貸付金"
  ],
  "役員貸付金": [
    "貸付金"
  ],
  "従業員立替金": [
    "立替金"
  ],
  "役員借入金": [
    "借入金"
  ],
  "手形借入金": [
    "借入金"
  ],
  "当座借越": [
    "借入金"
  ],
  "仮払消費税": [
    "仮払金"
  ],
  "仮払法人税等": [
    "仮払金"
  ],
  "仮受消費税": [
    "仮受金"
  ],
  "未払消費税": [
    "未払金"
  ],
  "従業員預り金": [
    "預り金"
  ],
  "所得税預り金": [
    "預り金"
  ],
  "住民税預り金": [
    "預り金"
  ],
  "社会保険料預り金": [
    "預り金"
  ],
  "建物減価償却累計額": [
    "減価償却累計額"
  ],
  "備品減価償却累計額": [
    "減価償却累計額"
  ],
  "車両運搬具減価償却累計額": [
    "車両減価償却累計額",
    "減価償却累計額"
  ],
  "租税公課": [
    "固定資産税",
    "印紙税"
  ]
};
const assetAliases={
  "減価償却費": {
    "建物": [
      "建物減価償却費"
    ],
    "備品": [
      "備品減価償却費"
    ]
  },
  "固定資産売却益": {
    "建物": [
      "建物売却益"
    ],
    "備品": [
      "備品売却益"
    ],
    "土地": [
      "土地売却益"
    ]
  },
  "固定資産売却損": {
    "建物": [
      "建物売却損"
    ],
    "備品": [
      "備品売却損"
    ],
    "土地": [
      "土地売却損"
    ]
  },
  "固定資産除却損": {
    "建物": [
      "建物除却損"
    ],
    "備品": [
      "備品除却損"
    ]
  }
};
const oldOnly=new Set(['受取手形','支払手形','手形貸付金','手形借入金']);
const newOnly=new Set(['商品','固定資産除却損','固定資産廃棄損','備品除却損','建物除却損']);
export function accountAvailable(a,year='all'){return year==='2026'?!newOnly.has(a):year==='2027'?!oldOnly.has(a):true}
const expectedNames=q=>[...new Set([...(q.debits??[[q.debit,q.amount]]),...(q.credits??[[q.credit,q.amount]])].map(r=>r[0]))];
function candidates(q,expected){const names=expectedNames(q);const out=[...(aliases[expected]||[]),...(conditionalAliases[expected]||[])];if(expected==='当座預金'&&q.year==='2027')out.push('銀行預金');if(expected==='未払配当金'&&q.year!=='2027')out.push('未払株主配当金');if(['支払家賃','支払地代'].includes(expected)&&q.year==='2026')out.push('地代家賃','賃借料','支払賃借料','不動産賃借料','支払不動産賃借料');if(expected==='固定資産除却損'&&q.year!=='2026')out.push('固定資産廃棄損');const map=assetAliases[expected];if(map){const types=Object.keys(map).filter(a=>names.includes(a)||names.includes(a+'減価償却累計額'));if(types.length===1)out.push(...map[types[0]])}return out}
// If a generic label could stand for multiple different required accounts, it cannot identify either one.
// Explicit account requirements (strictAccounts) always override the permitted-name table.
export function matchesQuestionName(q,expected,actual){if(expected===actual)return true;if(q.strictAccounts===true)return false;if(!accountAvailable(actual,q.year))return false;const names=expectedNames(q);if(names.includes(actual))return false;if(!candidates(q,expected).includes(actual))return false;return !names.some(a=>a!==expected&&candidates(q,a).includes(actual))}
export function accountOptionsForYear(accounts,year='all',required=[]){const extras=[...aliasOptions,...Object.values(conditionalAliases).flat(),...Object.values(assetAliases).flatMap(v=>Object.values(v).flat()),'未払株主配当金','地代家賃','賃借料','支払賃借料','不動産賃借料','支払不動産賃借料','固定資産廃棄損'];const yearSpecific=year==='2027'?extras.filter(x=>!['未払株主配当金','地代家賃','賃借料','支払賃借料','不動産賃借料','支払不動産賃借料'].includes(x)):extras;return [...new Set([...accounts,...yearSpecific].filter(a=>accountAvailable(a,year)).concat(required))].sort((a,b)=>a.localeCompare(b,'ja'))}
