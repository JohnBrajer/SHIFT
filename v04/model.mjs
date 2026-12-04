export const M = (function makeModel(){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const num=(n,max)=>typeof n==="number"&&Number.isFinite(n)&&n>=0&&n<=max;
 const str=(s,max)=>typeof s==="string"&&s.length<=max;
 const dateOK=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s+"T12:00:00Z").toISOString().slice(0,10)===s;
 const date=t=>{const d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
 const kinds=["Client visit","Meeting","Travel","Errands","Other"];
 const fresh=()=>({version:4,settings:{name:"",billTo:"",hourly:2500,mileRate:76,terms:""},active:null,items:[]});
 function settings(s){assert(s&&str(s.name,120)&&str(s.billTo,200)&&str(s.terms,200)&&Number.isInteger(s.hourly)&&num(s.hourly,10000000)&&Number.isInteger(s.mileRate)&&num(s.mileRate,10000),"Invalid invoice settings.");return s}
 function work(w){assert(w&&dateOK(w.date)&&kinds.includes(w.kind)&&str(w.client,120)&&str(w.note,1000)&&Number.isInteger(w.rate)&&num(w.rate,10000000),"Invalid assignment.");assert(w.kind!=="Client visit"||w.client.trim(),"Enter a client or property.");return w}
 function item(x){assert(x&&str(x.id,120)&&x.id&&dateOK(x.date)&&str(x.note,1000),"Invalid record.");
 if(x.type==="labor"){work(x);assert(Number.isInteger(x.minutes)&&x.minutes>0&&x.minutes<=1440,"Enter between 1 and 1,440 minutes.");}
 else if(x.type==="mileage"){assert(str(x.client,120)&&Number.isInteger(x.miles100)&&x.miles100>0&&x.miles100<=1000000&&Number.isInteger(x.rate)&&num(x.rate,10000),"Invalid mileage.");}
 else if(x.type==="expense"){assert(str(x.client,120)&&x.note.trim()&&Number.isInteger(x.cents)&&x.cents>0&&x.cents<=100000000,"Invalid expense.");}
 else throw Error("Unknown record type.");return x}
 function validate(s){assert(s?.version===4&&Array.isArray(s.items),"Invalid SHIFT v0.4 backup.");settings(s.settings);const seen=new Set();for(const x of s.items){item(x);assert(!seen.has(x.id),"Duplicate record ID.");seen.add(x.id)}if(s.active!==null){work(s.active);assert(Number.isFinite(s.active.start)&&s.active.start>0,"Invalid active assignment.")}return s}
 function put(s,x){item(x);return {...s,items:[...s.items.filter(y=>y.id!==x.id),x]}}
 function begin(s,w,t){assert(!s.active,"An assignment is already running.");work(w);assert(Number.isFinite(t)&&t>0,"Invalid start time.");return {...s,active:{...w,start:t}}}
 function end(s,t,id,note){assert(s.active,"No active assignment.");const a=s.active;assert(Number.isFinite(t)&&t>=a.start,"Invalid end time.");const minutes=Math.round((t-a.start)/60000);assert(minutes>0&&minutes<=1440,"Record must be 1–1,440 minutes. For longer shifts, use manual entries.");return put({...s,active:null},{type:"labor",id,date:a.date,kind:a.kind,client:a.client,note,rate:a.rate,minutes})}
 function switchTo(s,w,t,id,note){return begin(end(s,t,id,note),w,t)}
 const amount=x=>x.type==="labor"?Math.round(x.minutes*x.rate/60):x.type==="mileage"?Math.round(x.miles100*x.rate/100):x.cents;
 function summary(items){return items.reduce((a,x)=>{const c=amount(x);a.total+=c;if(x.type==="labor"){a.labor+=c;a.minutes+=x.minutes}else if(x.type==="mileage"){a.mileage+=c;a.miles100+=x.miles100}else a.expense+=c;return a},{total:0,labor:0,mileage:0,expense:0,minutes:0,miles100:0})}
 function range(items,a,b){assert(dateOK(a)&&dateOK(b)&&a<=b,"Select a valid date range.");return items.filter(x=>x.date>=a&&x.date<=b).sort((a,b)=>a.date.localeCompare(b.date))}
 function groups(items){const m=new Map();for(const x of items){if(!m.has(x.date))m.set(x.date,[]);m.get(x.date).push(x)}return [...m].sort((a,b)=>a[0].localeCompare(b[0]))}
 return {fresh,validate,settings,put,begin,end,switchTo,amount,summary,range,groups,date,dateOK,kinds};
})();
