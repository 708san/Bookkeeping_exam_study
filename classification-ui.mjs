import{categories,classificationCards,classificationPool,classificationStats,classificationGrade}from'./classification.mjs';
export function mountClassification(main,getState,year,onRecord,onLesson,initialId){
 const el=(parent,tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;parent.append(e);return e};
 let mode='all',status='all',id=initialId||'';
 function render(){main.replaceChildren();const s=el(main,'section');el(s,'h2','勘定科目トレーニング');el(s,'p','科目の意味と増加側を結び付け、似た科目を取引の発生原因から選びます。資産の控除項目は負債と区別します。現金過不足・損益は残高が状況で変わるため分類問題の対象外です。');
 const stat=classificationStats(classificationCards,getState(),year);el(s,'p','挑戦 '+stat.tried+'/'+stat.total+'・最新正解 '+stat.correct+'/'+stat.total);
 function select(parent,label,opts,value,onChange){const lab=el(parent,'label',label),x=el(lab,'select');x.setAttribute('aria-label',label);for(const [v,t]of opts){const o=el(x,'option',t);o.value=v}x.value=value;if(onChange)x.onchange=()=>onChange(x.value);return x}
 select(s,'練習内容',[['all','すべて'],['account','科目の性質・増加側'],['choice','取引から科目を選ぶ']],mode,v=>{mode=v;id='';render()});
 select(s,'解答状況',[['all','すべて'],['untried','未解答'],['wrong','最新誤答']],status,v=>{status=v;id='';render()});
 const pool=classificationPool(classificationCards,getState(),year,mode,status);if(!pool.length){el(s,'p','該当する問題はありません。条件を変えてください。');return}
 const q=pool.find(x=>x.id===id)||pool[0];id=q.id;
 select(s,'問題を選ぶ',pool.map((x,i)=>[x.id,(i+1)+'. '+(x.account||x.text)]),id,v=>{id=v;render()});el(s,'h3',q.options?q.text:q.account);if(!q.options)el(s,'p','この科目の性質と、金額が増える側を選んでください。控除項目は通常の資産とは反対側です。');
 const form=el(s,'form');let a,c,d;if(q.options){a=select(form,'勘定科目',[['','選択'],...q.options.map(x=>[x,x])],'');a.required=true}else{c=select(form,'性質',[['','選択'],...categories.map(x=>[x,x])],'');d=select(form,'増加側',[['','選択'],['借方','借方（左）'],['貸方','貸方（右）']],'');c.required=d.required=true}
 const sub=el(form,'button','採点する');sub.type='submit';const out=el(s,'div');out.setAttribute('aria-live','polite');
 form.onsubmit=e=>{e.preventDefault();if(sub.disabled)return;const ans=q.options?{account:a.value}:{category:c.value,side:d.value};const result=classificationGrade(q,ans);onRecord(q.id,result.correct);form.querySelectorAll('select,button').forEach(x=>x.disabled=true);const h=el(out,'h3',result.correct?'正解':'不正解');h.className=result.correct?'good':'bad';if(q.options){el(out,'p','正答：'+q.answer);el(out,'p',q.why)}else{el(out,'p','性質：'+q.category+'（'+(result.category?'正解':'要復習')+'）／増加側：'+q.side+'（'+(result.side?'正解':'要復習')+'）');el(out,'p',q.account+'は'+q.why+'を表します。');el(out,'p',q.category==='資産の控除項目'?'資産を減額する性質なので増加は貸方。負債ではありません。':q.category+'の増加・発生は'+q.side+'に記録します。')}
 const next=el(out,'button','次の問題');next.type='button';next.onclick=()=>{const remaining=classificationPool(classificationCards,getState(),year,mode,status);id=remaining.find(x=>classificationCards.indexOf(x)>classificationCards.indexOf(q))?.id||remaining[0]?.id||'';render()};const retry=el(out,'button','この問題をもう一度');retry.type='button';retry.onclick=()=>{status='all';id=q.id;render()};const link=el(out,'button','関連単元を読む');link.type='button';link.onclick=()=>onLesson(q.lesson)};
 }render();main.focus()
}
