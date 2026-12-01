import io from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V='#VALUE!',U='#NUM!',D='#DIV/0!',A='#N/A',G='#REF!',M='#NAME?',Q='#CIRC!';
const E=c=>({e:c}),isE=v=>v&&typeof v=='object',fi=x=>isFinite(x)?x:E(U);
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:E(V))(NR.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const BT={TRUE:true,FALSE:false};
const B=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:BT[v.toUpperCase()]??E(V);
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const C=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=K(a),y=K(b);if(x!==y)return x-y;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return(s>t)-(s<t);}return a-b;};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||isE(x)||K(x)!==K(v))continue;const o=C(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const cn=s=>s[0]==="'"?s.slice(1):BT[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
let NS,ts,i,CV,FN;
const tk=s=>[...s.matchAll(R)];
const isO=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5])){const o=ts[i++][5];a=mb(o,a,nx());}return a;};
const mb=(o,a,b)=>()=>{const x=a(),y=b();
 if(o==='&'){const s=T(x);if(isE(s))return s;const t=T(y);return isE(t)?t:s+t;}
 if(/^[<>=]/.test(o)){if(isE(x))return x;if(isE(y))return y;const r=C(x,y);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;}
 const p=N(x),q=N(y);if(isE(p))return p;if(isE(q))return q;
 if(o==='^'){if(p===0&&q===0)return E(U);if(p===0&&q<0)return E(D);const z=p**q;return z!==z?E(U):fi(z);}
 if(o==='/'&&q===0)return E(D);
 return fi(o==='+'?p+q:o==='-'?p-q:o==='*'?p*q:p/q);
};
const prim=()=>{
 const t=ts[i++];
 if(t[1]!==undefined)return()=>+t[1];
 if(t[2]!==undefined)return()=>t[2].slice(1,-1).replaceAll('""','"');
 if(t[3]!==undefined){const s=t[3].replaceAll('$',''),p=s.split(':'),a=co(p[0]);if(p.length<2){const f=()=>CV(a[0],a[1]);f.q=[a[0],a[1],a[0],a[1]];NS.push(f);return f;}const b=co(p[1]),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],f=()=>E(V);f.q=q;NS.push(f);return f;}
 if(t[4]!==undefined){const w=t[4].toUpperCase();if(isO('(')){i++;const a=[];while(!isO(')')){a.push(cmp());if(isO(','))i++;else break;}i++;return()=>{try{const f=FN[w];return f?f(a):E(M);}catch(e){return e;}};}return w==='TRUE'?()=>true:w==='FALSE'?()=>false:()=>E(M);}
 const e=cmp();i++;return e;
};
const un=()=>{if(isO('-')||isO('+')){const o=ts[i++][5],a=un();return()=>{const v=a();if(o==='+')return v;const x=N(v);return isE(x)?x:-x||0;};}return prim();};
const pc=()=>{let a=un();while(isO('%')){i++;const b=a;a=()=>{const x=N(b());return isE(x)?x:x/100;};}return a;};
const pw=bin(pc,'^'),pr=bin(pw,'*/'),sm=bin(pr,'+-'),cc=bin(sm,'&'),cmp=bin(cc,'=<> < > <= >=');
const pf=s=>{NS=[];ts=tk(s);i=0;return cmp();};
const ct=(a,l,h)=>{if(a.length<l|a.length>h)throw E(V);};
const wb=tx=>{
const at=[],fs=[];
for(const ln of tx.split('\n')){if(!ln)continue;const m=/^([A-Z])([1-9]\d{0,2})\t(.*)$/.exec(ln),s=m[3],c={ref:m[1]+m[2],c:m[1].charCodeAt(0)-64,r:+m[2]};c.f=s[0]==='=';c.a=c.f?pf(s.slice(1)):null;if(c.f)c.ns=NS;c.v=c.f?undefined:cn(s);at[c.r*32+c.c]=c;if(c.f)fs.push(c);}
const ci=new Set();
for(const f of fs){const q=[f],s=new Set([f]);L:while(q.length){const u=q.pop();for(const r of u.ns){const g=r.q;for(const h of fs)if(h.c>=g[0]&&h.c<=g[2]&&h.r>=g[1]&&h.r<=g[3]){if(h===f){ci.add(f);break L;}else if(!s.has(h)){s.add(h);q.push(h);}}}}}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return E(Q);if(x.v===undefined)x.v=x.a()??0;return x.v;};
CV=cv;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const g of a){const q=g.q;if(q)for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}else{const v=N(g());if(isE(v))return v;o.push(v);}}return o;};
const wn=a=>{const x=N(a());return isE(x)?x:Math.trunc(x);};
const sd=(a,l)=>{ct(a,1,2);const t=T(a[0]());if(isE(t))return t;const n=a.length===2?wn(a[1]):1;if(isE(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{ct(a,1,1);let n=N(a[0]());if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(U);const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const ag=(a,f)=>{const x=nums(a);return Array.isArray(x)?f(x):x;};
const VQ=a=>{const v=a[0]();if(isE(v))throw v;if(v===null)throw E(A);const q=a[1].q;if(!q)throw E(V);return[v,q];};
const F={
SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v)/x.length):E(D)),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const g of a){const q=g.q;if(q){for(const v of cs(q))if(typeof v=='number')n++;continue;}const v=g();if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!isE(N(v)))n++;}return n;},
IF:a=>{ct(a,2,3);const c=B(a[0]());if(isE(c))return c;return c?a[1]():a.length===3?a[2]():false;},
VLOOKUP:a=>{ct(a,3,4);const[v,q]=VQ(a);const col=wn(a[2]);if(isE(col))return col;const ap=a.length===4?B(a[3]()):true;if(isE(ap))return ap;if(col<1||col>q[2]-q[0]+1)return E(col<1?V:G);const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return E(A);return cv(q[0]+col-1,q[1]+k);},
INDEX:a=>{ct(a,2,3);const q=a[0].q;if(!q)return E(V);let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(isE(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return E(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(G);return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{ct(a,2,3);const[v,q]=VQ(a);let t=1;if(a.length===3){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return E(A);const k=lk(v,cs(q),t);return k<0?E(A):k+1;},
CONCAT:a=>{let s='';for(const g of a){const q=g.q;for(const v of q?cs(q):[g()]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{ct(a,1,1);const t=T(a[0]());return isE(t)?t:t.length;},
DATE:a=>{ct(a,3,3);const p=a.map(g=>{const x=wn(g);if(isE(x))throw x;return x;});if(p[0]<1900||p[0]>9999)return E(U);const t=new Date(0);t.setUTCFullYear(p[0],p[1]-1,1);const s=t.getTime()/864e5+25569+(p[2]-1);if(s!==s||s<61||s>2958465)return E(U);return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
FN=F;
let out='';
for(const c of fs){const v=cv(c.c,c.r);out+=c.ref+'\t'+(isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v)+'\n';}
return out;
};
for(const id of io.readdirSync(I).sort()){const o=O+'/'+id;io.mkdirSync(o,{recursive:true});io.writeFileSync(o+'/values.txt',wb(io.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
