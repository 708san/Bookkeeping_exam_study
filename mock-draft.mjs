export const DRAFT_KEY='bookkeeping-mock-draft-v1';
export const MOCK_DURATION=3600000;
export function validateDraft(d){if(!d||d.version!==1||!['1','2','3','4'].includes(d.round)||!['2026','2027'].includes(d.year)||!Number.isSafeInteger(d.startedAt)||d.startedAt<0||d.startedAt>8640000000000000-MOCK_DURATION||d.deadline!==d.startedAt+MOCK_DURATION||!d.answers||typeof d.answers!=='object'||Array.isArray(d.answers))throw Error('invalid draft');const entries=Object.entries(d.answers);if(entries.length>500||entries.some(([k,v])=>!(/^(j(?:[0-9]|1[0-4])(?:debits|credits)[0-2]n?|n[0-6]|revenue|expenses|profit|assets|liabilities|equity|t[23]_[0-2]_(?:[0-9]|[1-4][0-9])_[0-8])$/.test(k))||typeof v!=='string'||v.length>100))throw Error('invalid answers');return{version:1,round:d.round,year:d.year,startedAt:d.startedAt,deadline:d.deadline,answers:Object.fromEntries(entries)}}
export function newDraft(round,year,now){return validateDraft({version:1,round,year,startedAt:now,deadline:now+MOCK_DURATION,answers:{}})}
export function remainingSeconds(d,now){return Math.max(0,Math.ceil((d.deadline-now)/1000))}
export function readDraft(store){const raw=store.getItem(DRAFT_KEY);return raw===null?null:validateDraft(JSON.parse(raw))}
export function writeDraft(store,d){store.setItem(DRAFT_KEY,JSON.stringify(validateDraft(d)))}
export function clearDraft(store,startedAt){const current=readDraft(store);if(current&&current.startedAt===startedAt)store.removeItem(DRAFT_KEY)}
