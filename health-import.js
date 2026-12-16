'use strict';
(function(root){
function parse(input){let o=JSON.parse(input), rows=o.records;if(typeof rows==='string')rows=rows.trim()?rows.trim().split(/\r?\n/).map(s=>JSON.parse(s)):[];if(!Array.isArray(rows)||!rows.length)throw Error('歩数データがありません');let days=new Map();for(let r of rows){let m=typeof r.date==='string'&&r.date.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})(?:[ T].*)?$/);if(!m)throw Error('日付が不正です');let d=`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`, t=new Date(d+'T00:00:00Z');if(!Number.isFinite(+t)||t.toISOString().slice(0,10)!==d)throw Error('日付が不正です');let v=r.steps;if(typeof v==='string'&&/^\d+$/.test(v.trim()))v=Number(v);if(!Number.isSafeInteger(v)||v<0)throw Error('歩数が不正です');if(days.has(d)&&days.get(d)!==v)throw Error('同じ日付に異なる歩数があります');days.set(d,v);}return [...days].map(([d,steps])=>({id:'apple-steps-'+d,type:'activity',date:d+'T00:00',values:{steps},note:'Appleヘルスケア（日別・ショートカット）'}));}
function merge(old, incoming){let ids=new Set(incoming.map(r=>r.id));return [...old.filter(r=>!ids.has(r.id)),...incoming];}
root.HealthImport={parse,merge};if(typeof module!=='undefined')module.exports=root.HealthImport;
})(globalThis);
