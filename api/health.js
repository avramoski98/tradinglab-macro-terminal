import economicArchive from '../assets/economic-archive.json' with { type: 'json' };
import calendarHandler from './calendar.js';
import ratesHandler from './rates.js';
import economicHandler from './economic.js';
import marketsHandler from './markets.js';
import newsHandler from './news.js';
import sectorsHandler from './sectors.js';
import commodityCalendarHandler from './commodity-calendar.js';

const G10=['USD','EUR','GBP','JPY','CHF','CAD','AUD','NZD','SEK','NOK'];
const handlers={
 calendar:calendarHandler,
 rates:ratesHandler,
 economic:economicHandler,
 markets:marketsHandler,
 news:newsHandler,
 sectors:sectorsHandler,
 'commodity-calendar':commodityCalendarHandler
};
async function invoke(handler,query={}){
 let status=200,data=null;
 const res={
  status(code){status=Number(code)||status;return this;},
  setHeader(){return this;},
  json(value){data=value;return this;},
  send(value){data=value;return this;},
  end(value){if(value!==undefined)data=value;return this;},
  writeHead(code){status=Number(code)||status;return this;}
 };
 const req={method:'GET',headers:{host:'localhost'},query,url:'/'};
 await handler(req,res);
 return {status,ok:status>=200&&status<300,data};
}
async function read(name,query=''){
 const handler=handlers[name];
 if(!handler)throw new Error('Unknown local health-check handler: '+name);
 const params=new URLSearchParams(String(query).replace(/^\?/,''));
 const parsed=Object.fromEntries(params.entries());
 return invoke(handler,parsed);
}
export function pastScheduledG10Events(events,checkedAt){
 const now=Date.parse(checkedAt);
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Skopje',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(checkedAt));
 return (events||[]).filter(e=>{
  const currency=String(e.currency||e.ccy||'').toUpperCase();
  if(!G10.includes(currency))return false;
  const state=String(e.releaseState||e.status||'').toLowerCase();
  const label=String(e.label||'').toLowerCase();
  // Released and overdue are terminal; awaiting-confirmation is tracked separately.
  if(['released','published','complete','completed','overdue','awaiting-confirmation'].includes(state))return false;
  const pending=['pending','scheduled','checking'].includes(state)||label.includes('pending');
  if(!pending)return false;
  const day=String(e.date||'').slice(0,10);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
  const timeUnverified=e.releaseTimeVerified===false||String(e.timeLabel||e.time||'').toUpperCase()==='TBA';
  const past=timeUnverified?day<today:(Number.isFinite(Date.parse(e.date))&&Date.parse(e.date)<now);
  return past;
 }).map(e=>({date:e.date,currency:e.currency||e.ccy,event:e.event,releaseState:e.releaseState||e.status||null,label:e.label||null,source:e.source||null,verificationStatus:e.verificationStatus||null}));
}
export function awaitingConfirmationG10Events(events,checkedAt){
 const now=Date.parse(checkedAt);
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Skopje',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(checkedAt));
 return (events||[]).filter(e=>{
  const currency=String(e.currency||e.ccy||'').toUpperCase();
  if(!G10.includes(currency)||String(e.releaseState||e.status||'').toLowerCase()!=='awaiting-confirmation')return false;
  const day=String(e.date||'').slice(0,10);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
  const timeUnverified=e.releaseTimeVerified===false||String(e.timeLabel||e.time||'').toUpperCase()==='TBA';
  return timeUnverified?day<today:(Number.isFinite(Date.parse(e.date))&&Date.parse(e.date)<now);
 }).map(e=>({date:e.date,currency:e.currency||e.ccy,event:e.event,releaseState:e.releaseState||e.status||null,label:e.label||null,source:e.source||null,verificationStatus:e.verificationStatus||null}));
}
function auditSeries(events,currency,checkedAt){
 const now=Date.parse(checkedAt);
 const start=new Date(checkedAt);
 start.setUTCMonth(start.getUTCMonth()-6);
 start.setUTCDate(1);
 start.setUTCHours(0,0,0,0);
 const groups=new Map();
 for(const row of events||[]){
  if(!row.event||!['inflation','labor','growth'].includes(String(row.category||'').toLowerCase()))continue;
  if(/weekly|jobless claims/i.test(row.event))continue;
  const key=String(row.category||'')+'|'+String(row.event);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(row);
 }
 return [...groups].map(([key,rows])=>{
  const [category,...parts]=key.split('|'),name=parts.join('|');
  const quarterly=/q\/q|quarter|GDP/i.test(name)||(currency==='NZD'&&/unemployment rate/i.test(name));
  const frequency=quarterly?'quarterly':'monthly',required=quarterly?2:6;
  const visible=rows.filter(row=>{
   const date=Date.parse(row.releaseDate||row.referenceDate||'');
   return Number.isFinite(date)&&date>=+start&&date<=now&&row.actual!==null&&row.actual!==undefined&&Number.isFinite(Number(row.actual));
  });
  const verified=visible.filter(row=>row.verificationStatus==='verified-primary'&&row.sourceUrl&&row.releaseDate&&row.sourceUpdatedAt&&row.referenceDate&&Number.isFinite(Number(row.actual)));
  const periods=[...new Set(verified.map(row=>String(row.reference||row.referenceDate||'').slice(0,7)).filter(Boolean))].sort();
  const sourceTimes=verified.map(row=>Date.parse(row.sourceUpdatedAt||'')).filter(Number.isFinite);
  const lastUpdate=sourceTimes.length?new Date(Math.max(...sourceTimes)).toISOString():null;
  const ageDays=lastUpdate?(now-Date.parse(lastUpdate))/86400000:null;
  const freshness=ageDays===null?'NO_PRIMARY_LAST_UPDATE':ageDays<0?'FUTURE_DATE_ERROR':ageDays>(quarterly?120:50)?'STALE':'FRESH';
  return {category,name,frequency,visibleObservations:visible.length,primaryVerified:periods.length,secondaryVerified:visible.filter(row=>row.verificationStatus==='verified-secondary').length,required,coverageComplete:periods.length>=required,periods,lastUpdate,ageDays:ageDays===null?null:Number(ageDays.toFixed(1)),freshness};
 }).sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name));
}

async function readVerifiedArchive(checkedAt){
 // Read the same versioned archive bundled with this deployment. Do not self-fetch
 // the protected Vercel alias: SSO protection blocks unauthenticated server-to-server probes.
 const archive=economicArchive;
 const start=new Date(checkedAt);
 start.setUTCMonth(start.getUTCMonth()-6);
 start.setUTCDate(1);
 start.setUTCHours(0,0,0,0);
 const currencies=G10.map(currency=>{
  const groups=new Map();
  for(const row of archive.currencies?.[currency]||[]){
   if(!['inflation','labor','growth'].includes(row.category)||!row.event)continue;
   if(/weekly|jobless claims/i.test(row.event))continue;
   const key=row.category+'|'+row.event;
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(row);
  }
  const series=[...groups].map(([key,rows])=>{
   const [category,...parts]=key.split('|'),name=parts.join('|');
   const quarterly=/q\/q|quarter|GDP/i.test(name)||(currency==='NZD'&&/unemployment rate/i.test(name));
   const frequency=quarterly?'quarterly':'monthly',required=quarterly?2:6;
   const visible=rows.filter(row=>{
    const date=Date.parse(row.releaseDate||row.referenceDate||'');
    return Number.isFinite(date)&&date>=+start&&date<=Date.parse(checkedAt)&&row.actual!==null&&row.actual!==undefined&&Number.isFinite(Number(row.actual));
   });
   const verified=visible.filter(row=>row.verificationStatus==='verified-primary'&&row.releaseDate&&row.sourceUrl&&row.sourceUpdatedAt&&row.referenceDate&&Number.isFinite(Number(row.actual)));
   const periods=[...new Set(verified.map(row=>String(row.reference||row.referenceDate||'').slice(0,7)).filter(Boolean))].sort();
   const sourceTimes=verified.map(row=>Date.parse(row.sourceUpdatedAt||'')).filter(Number.isFinite);
   const lastUpdate=sourceTimes.length?new Date(Math.max(...sourceTimes)).toISOString():null;
   const ageDays=lastUpdate?(Date.parse(checkedAt)-Date.parse(lastUpdate))/86400000:null;
   const freshness=ageDays===null?'NO_PRIMARY_LAST_UPDATE':ageDays<0?'FUTURE_DATE_ERROR':ageDays>(quarterly?120:50)?'STALE':'FRESH';
   return {category,name,frequency,visibleObservations:visible.length,primaryVerified:periods.length,secondaryVerified:visible.filter(row=>row.verificationStatus==='verified-secondary').length,required,coverageComplete:periods.length>=required,periods,lastUpdate,ageDays:ageDays===null?null:Number(ageDays.toFixed(1)),freshness};
  }).sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name));
  return {currency,series,complete:series.filter(s=>s.coverageComplete).length,total:series.length};
 });
 const all=currencies.flatMap(c=>c.series);
 return {
  mode:'verified-static-archive',checkedAt,archiveCheckedAt:archive.audit?.checkedAt||null,
  windowStart:start.toISOString(),windowMonths:6,
  complete:all.filter(s=>s.coverageComplete).length,total:all.length,
  fresh:all.filter(s=>s.freshness==='FRESH').length,
  stale:all.filter(s=>s.freshness==='STALE').length,
  noPrimaryLastUpdate:all.filter(s=>s.freshness==='NO_PRIMARY_LAST_UPDATE').length,
  futureDateErrors:all.filter(s=>s.freshness==='FUTURE_DATE_ERROR').length,
  incomplete:all.filter(s=>!s.coverageComplete).map(s=>({currency:currencies.find(c=>c.series.includes(s))?.currency,category:s.category,name:s.name,primaryVerified:s.primaryVerified,required:s.required,lastUpdate:s.lastUpdate,freshness:s.freshness})),
  currencies,
  notice:'Primary-only six-month archive audit, matching the Economic Data UI. Monthly series require six distinct verified reference periods and a primary sourceUpdatedAt within 50 days; quarterly series require two periods and a sourceUpdatedAt within 120 days. Publication/release dates are not substituted for missing sourceUpdatedAt.'
 };
}

export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 const checkedAt=new Date().toISOString(),configured=!!process.env.TRADING_ECONOMICS_KEY;
 if(req.query?.deep!=='1')return res.status(200).json({ok:true,service:'tradinglab-macro-terminal',checkedAt,version:'data-quality-v6',economicProviderConfigured:configured,dataReady:null,notice:'Liveness only; use deep=1 for provider and history checks.'});
 const names=['calendar','rates','economic','markets','news','sectors','commodity-calendar'];
 const checks=[];
 for(const name of names){
  try{
   const {ok,status,data:d}=await read(name);
   let ready=ok&&d.mode==='live',reason=ready?'live':d.mode||'upstream error',overdue=0,overdueEvents=[],pastScheduledEvents=[],awaitingConfirmationEvents=[];
   if(name==='calendar'){
    overdueEvents=(d.events||[]).filter(e=>e.releaseState==='overdue').map(e=>({date:e.date,currency:e.currency,event:e.event,source:e.source||null,verificationStatus:e.verificationStatus||null}));
    overdue=overdueEvents.length;
    pastScheduledEvents=pastScheduledG10Events(d.events,checkedAt);
    awaitingConfirmationEvents=awaitingConfirmationG10Events(d.events,checkedAt);
    if(overdue||pastScheduledEvents.length||awaitingConfirmationEvents.length){
     ready=false;
     reason=[overdue?overdue+' overdue releases':null,pastScheduledEvents.length?pastScheduledEvents.length+' past scheduled/pending G10 events':null,awaitingConfirmationEvents.length?awaitingConfirmationEvents.length+' past G10 events awaiting confirmation':null].filter(Boolean).join('; ');
    }
   }
   if(name==='commodity-calendar'){
    overdueEvents=(d.events||[]).filter(e=>e.releaseState==='overdue').map(e=>({date:e.date,currency:e.currency,event:e.event,source:e.source||null,verificationStatus:e.verificationStatus||null}));
    overdue=overdueEvents.length;
    if(overdue){ready=false;reason=overdue+' overdue or unverified commodity reports';}
   }
   if(name==='rates'&&d.liveCount<d.totalCount){ready=false;reason=(d.liveCount||0)+'/'+d.totalCount+' banks available';}
   if(name==='markets'&&(!d.quoteTimestamp||!Number.isFinite(Date.parse(d.quoteTimestamp))||Date.now()-Date.parse(d.quoteTimestamp)>15*60000)){ready=false;reason='Provider returned last-available prices without a verifiable quote timestamp';}
   if(name==='sectors'&&(!d.quoteTimestamp||!Number.isFinite(Date.parse(d.quoteTimestamp))||Date.now()-Date.parse(d.quoteTimestamp)>15*60000)){ready=false;reason='Provider returned last-available sector data without a verifiable quote timestamp';}
   if(name==='news'){
    const latest=Date.parse(d.latestPublishedAt||''),age=Date.now()-latest;
    const fresh=Number(d.freshItemCount)>0&&Number.isFinite(latest)&&age>=-5*60000&&age<=48*60*60*1000;
    if(!fresh||!(d.financialJuiceLive===true||d.reutersLive===true)){ready=false;reason='No live news provider returned a verifiable publication within 48 hours';}
   }
   checks.push({service:name,ready,httpStatus:status,mode:d.mode||null,reason,overdue,overdueEvents,pastScheduled:pastScheduledEvents.length,pastScheduledEvents,awaitingConfirmation:awaitingConfirmationEvents.length,awaitingConfirmationEvents,sourceUpdatedAt:d.sourceUpdatedAt||null});
  }catch(e){
   checks.push({service:name,ready:false,reason:'timeout or invalid response',error:String(e?.message||e)});
  }
 }
 const economicHistory=await Promise.all(G10.map(async currency=>{
  if(!configured)return {currency,ready:false,mode:'not-configured',series:[]};
  try{
   const {ok,status,data}=await read('economic','?currency='+currency+'&months=12');
   const series=auditSeries(data.events,currency,checkedAt);
   return {currency,ready:ok&&data.mode==='live'&&series.length>0&&series.every(x=>x.coverageComplete),mode:data.mode,httpStatus:status,series,sourceUpdatedAt:data.sourceUpdatedAt||null};
  }catch(e){return {currency,ready:false,mode:'unavailable',error:String(e?.message||e),series:[]};}
 }));
 const archiveHistory=await readVerifiedArchive(checkedAt).catch(error=>({mode:'unavailable',checkedAt,error:String(error?.message||error),complete:null,total:null}));
 return res.status(200).json({ok:true,dataReady:checks.every(x=>x.ready)&&economicHistory.every(x=>x.ready)&&archiveHistory.complete===archiveHistory.total,checkedAt,version:'data-quality-v6',checks,economicHistory,archiveHistory,notice:'Archive primary-source coverage is audited independently of the unavailable live economic provider. Quote retrieval time is not market quote time.'});
}
