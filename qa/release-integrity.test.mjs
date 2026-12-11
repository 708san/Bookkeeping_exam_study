import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chapters,lessons,questions} from '../content.mjs';
import {classificationCards} from '../classification.mjs';
import {quizzes,inYear} from '../quiz.mjs';
import {mockSet} from '../mock.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
test('offline asset manifest includes every application module and all referenced files',()=>{
 const sw=read('sw.js'),html=read('index.html');
 const raw=sw.match(/const ASSETS=\[(.*?)\];/s)[1];
 const assets=[...raw.matchAll(/'([^']+)'/g)].map(m=>m[1]);
 assert.equal(new Set(assets).size,assets.length);
 for(const a of assets)assert.ok(existsSync(resolve(root,a)),a);
 for(const f of readdirSync(root).filter(f=>f.endsWith('.mjs')))assert.ok(assets.includes('./'+f),f);
 for(const f of readdirSync(root).filter(f=>f.endsWith('.mjs'))){
  for(const m of read(f).matchAll(/from\s*['"](\.\/[^'"]+)['"]/g))assert.ok(assets.includes(m[1]),f+' -> '+m[1]);
 }
 for(const f of ['index.html','style.css','manifest.webmanifest','app.mjs'])assert.ok(assets.includes('./'+f));
 assert.equal(sw.match(/bookkeeping-v([0-9.]+)/)[1],html.match(/開発版 ([0-9.]+)/)[1]);
});
test('all lessons have valid chapter membership and globally unique learning identifiers',()=>{
 const ids=new Set(chapters.map(([id])=>id)),known=new Set(lessons.map(l=>l.id));
 for(const l of lessons)assert.ok(ids.has(l.chapter),l.id+' '+l.chapter);
 const all=[...lessons,...questions,...quizzes,...classificationCards].map(x=>x.id);
 assert.equal(new Set(all).size,all.length);
 for(const q of [...questions,...quizzes,...classificationCards])assert.ok(known.has(q.lesson),q.id);
 for(const y of ['2026','2027'])for(const round of ['1','2','3','4'])assert.equal(mockSet(round,y).questions.length,15);
});
