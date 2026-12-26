(function(root){
function stamp(s){return s.replace(',','.').split(':').reduce((a,b)=>a*60+Number(b),0)}
function parse(raw){return raw.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split(/\n\s*\n/).flatMap(b=>{const l=b.split('\n');if(/^(NOTE|STYLE|REGION)(\s|$)/.test(l[0]))return [];const i=l.findIndex(s=>/^\s*(?:\d+:)?\d{2}:\d{2}[,.]\d{3}\s+-->/.test(s));if(i<0)return [];const m=l[i].trim().match(/^(\S+)\s+-->\s+(\S+)/);if(!m)return [];const start=stamp(m[1]),end=stamp(m[2]),text=l.slice(i+1).join('\n').replace(/<[^>]*>/g,'').trim();return Number.isFinite(start)&&Number.isFinite(end)&&end>start&&text?[{start,end,text}]:[]}).sort((a,b)=>a.start-b.start||a.end-b.end)}
function index(cues){let end=0;return {cues,prefix:cues.map(c=>end=Math.max(end,c.end))}}
function active({cues,prefix},t){let lo=0,hi=cues.length;while(lo<hi){const m=(lo+hi)>>1;if(cues[m].start<=t)lo=m+1;else hi=m}const r=[];for(let i=lo-1;i>=0&&prefix[i]>t;i--)if(cues[i].end>t)r.push(cues[i]);return r.reverse()}
root.Subtitles={parse,index,active};if(typeof module!=='undefined')module.exports=root.Subtitles;
})(globalThis);