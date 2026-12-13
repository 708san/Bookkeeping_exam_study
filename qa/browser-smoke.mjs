import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,webkit,devices} from 'playwright';
import {questions,lessons} from '../content.mjs';
import {classificationCards} from '../classification.mjs';
import {bookCases} from '../books.mjs';
import {closingCases,close} from '../closing.mjs';
import {statementRows} from '../advanced-books.mjs';
import {worksheet} from '../worksheet.mjs';
import {DRAFT_KEY} from '../mock-draft.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)).replace(/[\\/]$/,'');
const mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost'),rel=decodeURIComponent(url.pathname).replace(/^\/+/, '')||'index.html',p=resolve(root,rel);if(!p.startsWith(root+sep))throw Error('path');const buf=await readFile(p);res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Cache-Control':'no-store'});res.end(buf)}catch{res.writeHead(404);res.end('not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const progressKey='bookkeeping-study-v1';
try{
 for(const [name,type,options]of [['chromium',chromium,{viewport:{width:1280,height:800}}],['webkit-mobile',webkit,devices['iPhone 13']]]){
  const browser=await type.launch({headless:true});
  try{
   const context=await browser.newContext(options),page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   page.on('dialog',d=>d.accept());
   const nav=view=>page.locator('nav [data-view="'+view+'"]').click();
   const btn=name=>page.getByRole('button',{name,exact:true});
   const heading=async name=>{await page.getByRole('heading',{name,exact:true}).waitFor()};
   const storage=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),progressKey);
   const noOverflow=async label=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),name+' horizontal overflow '+label);
   await page.goto(url);await heading('今日の学習');await noOverflow('home');
   await nav('learn');await btn(lessons[0].title).click();await heading(lessons[0].title);await heading('一つの会社を追ってみる');const introWorked=page.locator('.worked-path[data-lesson=l01]');await introWorked.waitFor();assert.equal(await introWorked.locator('.worked-stage').count(),1);await introWorked.getByRole('button',{name:'全段階を表示',exact:true}).click();assert.equal(await introWorked.locator('.worked-stage').count(),3);await noOverflow('first lesson worked path');await page.locator('.concept-map[data-lesson=l01]').waitFor();assert.ok(await page.locator('.concept-check[data-lesson=l01]').evaluate(e=>!!(e.previousElementSibling?.classList.contains('textbook-block'))));const micro=page.locator('.concept-check[data-lesson=l01]');await micro.getByRole('button',{name:'1万円減る',exact:true}).click();await micro.getByText('もう一度考えてみよう',{exact:true}).waitFor();await micro.getByRole('button',{name:'変わらない',exact:true}).click();await micro.getByText('正解 — 理由を確認',{exact:true}).waitFor();await micro.getByRole('button',{name:'もう一度解く',exact:true}).click();assert.equal(await micro.locator('.concept-choice:disabled').count(),0);assert.equal(await page.locator('.balance-stage').count(),3);assert.equal(await page.locator('.concept-why').count(),1);assert.equal(await page.locator('.concept-map').evaluate(e=>!!e.closest('details')),false);await page.locator('main table').first().waitFor();await noOverflow('guided textbook');
   await heading('段階練習：一部を自分で解く');await page.getByText('ヒント',{exact:true}).click();await page.getByText('ヒント',{exact:true}).click();await page.getByText('解答と考え方を表示',{exact:true}).click();
   assert.equal(await page.locator('details[open]').count(),1);
   await btn('読了として記録').click();assert.ok((await storage()).read.includes(lessons[0].id));await btn(lessons.find(l=>l.id==='l03').title).click();const worked=page.locator('.worked-path[data-lesson=l03]');await worked.waitFor();assert.equal(await worked.locator('.worked-stage').count(),1);await worked.getByRole('button',{name:'次の段階',exact:true}).click();assert.equal(await worked.locator('.worked-stage').count(),2);await worked.getByRole('button',{name:'全段階を表示',exact:true}).click();assert.equal(await worked.locator('.worked-stage').count(),4);assert.equal(await worked.locator('.worked-side').count(),2);await noOverflow('worked journal');await worked.getByRole('button',{name:'前の段階',exact:true}).click();assert.equal(await worked.locator('.worked-stage').count(),3);
   await nav('learn');await btn(lessons.find(l=>l.id==='l04').title).click();await page.locator('.posting-example').waitFor();assert.equal(await page.locator('.posting-target').count(),2);await noOverflow('posting diagram');await nav('practice');const q=questions[0];await page.getByLabel('問題を選ぶ').selectOption(q.id);
   await btn('採点する').click();await heading('不正解');assert.ok((await storage()).attempts.some(a=>a.id===q.id&&a.diagnosis.includes('missing')));
   await btn('この問題を解き直す').click();
   for(const [side,rows]of [['debit',q.debits],['credit',q.credits]])for(const [i,[a,n]]of rows.entries()){await page.locator('select[name="'+side+i+'"]').selectOption({label:a});await page.locator('input[name="'+side+'Amount'+i+'"]').fill(String(n))}
   await btn('採点する').click();await heading('正解');await noOverflow('practice');
   assert.equal((await storage()).attempts.filter(a=>a.id===q.id).at(-1).correct,true);
   await nav('classify');await heading('勘定科目トレーニング');const c=classificationCards.find(c=>!c.options);await page.getByLabel('問題を選ぶ').selectOption(c.id);await page.getByLabel('性質',{exact:true}).selectOption(c.category);await page.getByLabel('増加側',{exact:true}).selectOption(c.side);await btn('採点する').click();await heading('正解');
   assert.ok((await storage()).attempts.some(a=>a.id===c.id&&a.correct));
   await nav('ledger');await heading('帳簿・試算表演習');await btn('補助簿の入力演習').click();await btn(bookCases[0].title).click();await page.locator('main table').first().waitFor();await noOverflow('books');const bi=page.locator('main table input');for(const [i,n]of bookCases[0].answers.entries())await bi.nth(i).fill(String(n));await btn('採点').click();assert.ok((await storage()).attempts.some(a=>a.id===bookCases[0].id&&a.correct));
   await nav('ledger');await btn('補助簿の入力演習').click();const petty=bookCases.find(c=>c.id==='b13');await btn(petty.title).click();await noOverflow('petty cash');await btn('採点').click();assert.ok((await storage()).attempts.some(a=>a.id===petty.id&&!a.correct));await heading('行ごとの判断理由');await btn('この問題を解き直す').click();const pi=page.locator('main table input');for(const [i,n]of petty.answers.entries())await pi.nth(i).fill(String(n));await btn('採点').click();assert.equal((await storage()).attempts.filter(a=>a.id===petty.id).at(-1).correct,true);
   await nav('ledger');await btn('補助簿の入力演習').click();const slips=bookCases.find(c=>c.id==='b19');await btn(slips.title).click();await noOverflow('slips');const si=page.locator('main table input,main table select');assert.equal(await si.count(),slips.answers.length);for(const [i,v]of slips.answers.entries()){if(typeof v==='string')await si.nth(i).selectOption(v);else await si.nth(i).fill(String(v))}await btn('採点').click();assert.ok((await storage()).attempts.some(a=>a.id===slips.id&&a.correct));await heading('行ごとの判断理由');
   await nav('closing');await heading('決算・財務諸表');await btn('8桁精算表の入力演習').click();await btn(closingCases[0].title).click();await page.locator('main table').first().waitFor();await noOverflow('worksheet');const w=worksheet(closingCases[0]),wi=page.locator('main table input'),values=[...w.rows,{...w.total}].flatMap(row=>w.keys.slice(2).map(k=>row[k]));assert.equal(await wi.count(),values.length);for(const [i,n]of values.entries())if(n!==0)await wi.nth(i).fill(String(n));await btn('採点').click();assert.ok((await storage()).attempts.some(a=>a.id==='w'+closingCases[0].id.slice(1)&&a.correct));await heading('科目別の計算根拠');await page.locator('.table-core-score').waitFor();await btn('この問題を解き直す').click();assert.equal(await page.locator('main table input').first().inputValue(),'');
   await nav('closing');await btn('勘定式財務諸表の入力演習').click();const complex=closingCases.find(c=>c.id==='d03');await btn(complex.title).click();const statement=statementRows(close(complex));const deficit=page.getByLabel('貸方 繰越利益剰余金（決算後）',{exact:true});await deficit.fill('-5600');assert.equal(await deficit.inputValue(),'-5600');await noOverflow('complex statements');await nav('mock');await page.getByLabel('受験年度').selectOption('2027');await page.getByLabel('問題セット').selectOption('3');await btn('開始').click();const field=page.locator('input[name="j0debits0n"]');await field.fill('12345');await field.dispatchEvent('change');
   const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),DRAFT_KEY);assert.equal(saved.answers.j0debits0n,'12345');
   await page.reload();await nav('mock');await btn('途中から再開').click();assert.equal(await field.inputValue(),'12345');
   await btn('提出して採点').click();await heading('第1問：仕訳の復習');await heading('第3問：決算の計算根拠');assert.ok((await storage()).attempts.some(a=>a.id==='m05'&&a.mock?.year==='2027'&&a.mock.score===0));assert.equal(await page.evaluate(key=>localStorage.getItem(key),DRAFT_KEY),null);const review=page.locator('button[data-review-lesson="l59"]').first();await review.click();await heading(lessons.find(l=>l.id==='l59').title);
   await nav('closing');await btn('自力答案演習（科目名・左右・金額）').click();await heading('自力答案演習');await btn('解答を開始').first().click();await heading('試算表：取引資料だけから残高を求める');const box=page.locator('.free-side').first();await box.getByRole('button',{name:'行を追加',exact:true}).click();await noOverflow('free answer');await btn('採点する').click();await heading('要復習');assert.ok((await storage()).attempts.some(a=>a.id==='x01'&&!a.correct));await btn('同じ問題を解き直す').click();const names=[['普通預金',135000],['現金',16500],['売掛金',43000],['仕入',42000],['支払家賃',12000],['消耗品費',1500]],credits=[['資本金',150000],['買掛金',22000],['売上',78000]];const left=page.locator('.free-side').first();await left.getByRole('button',{name:'行を追加',exact:true}).click();await left.getByRole('button',{name:'行を追加',exact:true}).click();for(const [label,values]of [['借方（左）',names],['貸方（右）',credits]]){for(const [i,[a,n]]of values.entries()){await page.getByLabel('残高試算表 '+label+' 科目 '+(i+1),{exact:true}).fill(a);await page.getByLabel('残高試算表 '+label+' 金額 '+(i+1),{exact:true}).fill(String(n))}await page.getByLabel('残高試算表 '+label+' 合計',{exact:true}).fill('250000')}await btn('採点する').click();await heading('完全正答');assert.ok((await storage()).attempts.some(a=>a.id==='x01'&&a.correct));await nav('progress');await heading('学習記録');assert.ok((await storage()).read.includes(lessons[0].id));await noOverflow('progress');
   assert.deepEqual(errors,[],name+' page errors');await context.close();console.log('PASS '+name);
  }finally{await browser.close()}
 }
}finally{await new Promise(r=>server.close(r))}
