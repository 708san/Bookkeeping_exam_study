import{grade}from'./engine.mjs';
import{matchesName}from'./account-aliases.mjs';
export const errorLabels={input:'入力漏れ・形式',duplicate:'科目の重複',side:'借方・貸方の向き',amount:'金額',missing:'必要科目の不足',extra:'不要な科目',balance:'貸借合計の不一致',unknown:'詳細未記録'};
export const errorAdvice={input:'科目と正の整数の金額を一組で入力し、使わない行は両方空欄にします。',duplicate:'同じ側の同一科目は一行にまとめます。',side:'科目の性質を確認し、増加・減少に応じて記入側を決めます。',amount:'総額と内訳、計算条件をもう一度確認します。',missing:'取引によって変化した財産・義務・収益・費用を一つずつ列挙します。',extra:'今回の取引で本当に増減する科目か、過去の取引を二重計上していないか確認します。',balance:'借方と貸方の合計が一致するか、内訳に漏れがないか確認します。',unknown:'以前の解答には詳細が保存されていません。再挑戦で診断できます。'};
const sides=['debit','credit'],other=s=>s==='debit'?'credit':'debit',label=s=>s==='debit'?'借方':'貸方';
export function diagnoseJournal(q,a){
 const result=grade(q,a),issues=[],add=(code,message)=>issues.push({code,message});
 if(result.correct)return{...result,issues,codes:[]};
 const expected=sides.flatMap(side=>(q[side+'s']??[[q[side],q.amount]]).map(([account,amount])=>({side,account,amount})));
 const actual=[];let malformed=false,duplicate=false;const totals={debit:0,credit:0};
 for(const side of sides){const rows=a[side+'s']??[[a[side],a[side+'Amount']]];if(!Array.isArray(rows)){malformed=true;add('input',label(side)+'の入力形式を確認してください。');continue}
 const seen=new Set();for(const [i,row]of rows.entries()){
 if(!Array.isArray(row)||row.length!==2){malformed=true;add('input',label(side)+' '+(i+1)+'行目の形式を確認してください。');continue}
 const [account,value]=row;if(account===''&&String(value)==='')continue;
 if(typeof account!=='string'||!account||!/^\d+$/.test(String(value))||!Number.isSafeInteger(Number(value))||Number(value)<=0){malformed=true;add('input',label(side)+' '+(i+1)+'行目は科目と正の整数の金額を両方入力してください。');continue}
 if(seen.has(account)){duplicate=true;add('duplicate',label(side)+'の「'+account+'」が重複しています。')}
 seen.add(account);totals[side]+=Number(value);actual.push({side,account,amount:Number(value)});
 }}
 // Invalid/duplicated input prevents a reliable account comparison. Explain input first.
 if(!malformed&&!duplicate){
 const used=new Set(),matched=new Set(),matches=(e,x)=>matchesName(e.account,x.account,q.strictAccounts===true);
 // Prefer exact same-side amount, then same-side account, then opposite-side account.
 for(const phase of [0,1,2,3])for(const [i,e]of expected.entries()){
 if(matched.has(i))continue;
 const j=actual.findIndex((x,j)=>!used.has(j)&&matches(e,x)&&(phase<2?x.side===e.side:x.side===other(e.side))&&(phase%2===1||x.amount===e.amount));
 if(j<0)continue;used.add(j);matched.add(i);const x=actual[j];
 if(x.side!==e.side)add('side','「'+x.account+'」は'+label(e.side)+'に記入します（入力は'+label(x.side)+'）。');
 if(x.amount!==e.amount)add('amount',label(e.side)+'「'+e.account+'」は'+e.amount.toLocaleString('ja-JP')+'円です（入力 '+x.amount.toLocaleString('ja-JP')+'円）。');
 }
 for(const [i,e]of expected.entries())if(!matched.has(i))add('missing',label(e.side)+'の「'+e.account+'」が不足しています。');
 for(const [j,x]of actual.entries())if(!used.has(j))add('extra',label(x.side)+'の「'+x.account+'」はこの仕訳では不要です。');
 if(Number.isSafeInteger(totals.debit)&&Number.isSafeInteger(totals.credit)&&totals.debit!==totals.credit)add('balance','入力合計：借方 '+totals.debit.toLocaleString('ja-JP')+'円／貸方 '+totals.credit.toLocaleString('ja-JP')+'円。');
 }
 if(!issues.length)add('unknown','正答と入力を照合してください。');
 return{...result,issues,codes:[...new Set(issues.map(x=>x.code))]};
}
export function journalErrorStats(questions,state){const latest=new Map();for(const a of state.attempts){const prev=latest.get(a.id);if(!prev||Date.parse(a.at)>=Date.parse(prev.at))latest.set(a.id,a)}const counts=Object.fromEntries(Object.keys(errorLabels).map(k=>[k,0]));let wrong=0;for(const q of questions){const a=latest.get(q.id);if(a?.correct!==false)continue;wrong++;for(const k of a.diagnosis?.length?a.diagnosis:['unknown'])if(Object.hasOwn(counts,k))counts[k]++}return{wrong,counts}}
