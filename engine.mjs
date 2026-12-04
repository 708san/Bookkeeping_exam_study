import{matchesName}from'./account-aliases.mjs';
export function grade(q,a){
 const normalize=rows=>{if(!Array.isArray(rows))return null;const out=new Map();for(const row of rows){if(!Array.isArray(row)||row.length!==2)return null;const[name,value]=row;if(name===''&&String(value)==='')continue;if(typeof name!=='string'||!name||!/^\d+$/.test(String(value))||!Number.isSafeInteger(Number(value))||Number(value)<=0||out.has(name))return null;out.set(name,Number(value))}return out};
 const same=(actual,expected)=>{if(actual===null||expected===null||actual.size!==expected.size)return false;const aa=[...actual],ee=[...expected],used=new Set();function match(i){if(i===ee.length)return true;const[k,v]=ee[i];for(let j=0;j<aa.length;j++){if(used.has(j)||aa[j][1]!==v||!matchesName(k,aa[j][0],q.strictAccounts===true))continue;used.add(j);if(match(i+1))return true;used.delete(j)}return false}return match(0)};
 const d=normalize(a.debits??[[a.debit,a.debitAmount]]),c=normalize(a.credits??[[a.credit,a.creditAmount]]);const parts={debit:same(d,normalize(q.debits??[[q.debit,q.amount]])),credit:same(c,normalize(q.credits??[[q.credit,q.amount]]))};return{parts,correct:parts.debit&&parts.credit}
}
