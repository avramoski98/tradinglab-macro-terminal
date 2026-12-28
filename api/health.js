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
   // Non-release speech/remarks updates may remain visible in Calendar, but must not block macro-release readiness.
   if(/\b(?:speaks|speech|remarks|interview)\b/i.test(String(e.event||'')))return false;
  const day=String(e.date||'').slice(0,10);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
  const timeLabel=String(e.timeLabel||e.time||'');
  const timeUnverified=e.releaseTimeVerified===false||timeLabel.toUpperCase()==='TBA';
  const providerClockUnverified=timeUnverified&&/\b\d{1,2}:\d{2}\b/.test(timeLabel)&&!/TBA/i.test(timeLabel);
  const scheduledTime=Date.parse(e.date);
  return timeUnverified?day<today||(providerClockUnverified&&Number.isFinite(scheduledTime)&&scheduledTime<=now):(Number.isFinite(scheduledTime)&&scheduledTime<now);
 }).map(e=>({date:e.date,currency:e.currency||e.ccy,event:e.event,releaseState:e.releaseState||e.status||null,label:e.label||null,source:e.source||null,verificationStatus:e.verificationStatus||null}));
}
export function awaitingConfirmationCommodityEvents(events){
 return (events||[]).filter(e=>String(e.releaseState||e.status||'').toLowerCase()==='awaiting-confirmation')
  .map(e=>({date:e.date,currency:e.currency,event:e.event,releaseState:e.releaseState||e.status||null,label:e.label||null,source:e.source||null,verificationStatus:e.verificationStatus||null}));
}
export function serviceSourceTimestamp(name,data){
 if(data?.sourceUpdatedAt)return data.sourceUpdatedAt;
 if(name==='news'&&data?.latestPublishedAt)return data.latestPublishedAt;
 return null;
}
function periodKey(row){
 const ref=String(row.reference||'');
 if(/^\d{4}-Q[1-4]$/.test(ref))return ref;
 return String(row.referenceDate||ref).slice(0,7);
}
function periodMonthIndex(period){
 const q=String(period||'').match(/^(\d{4})-Q([1-4])$/);
 if(q)return Number(q[1])*12+Number(q[2])*3;
 const m=String(period||'').match(/^(\d{4})-(\d{2})/);
 return m?Number(m[1])*12+Number(m[2]):NaN;
}
function freshnessFromDate(date,quarterly,now){
 if(!date)return 'NO_VERIFIED_LAST_UPDATE';
 const ageDays=(now-Date.parse(date))/86400000;
 if(!Number.isFinite(ageDays)||ageDays<0)return ageDays<0?'FUTURE_DATE_ERROR':'NO_VERIFIED_LAST_UPDATE';
 const fresh=quarterly?110:45,watch=quarterly?155:75;
 return ageDays<=fresh?'FRESH':ageDays<=watch?'WATCH':'STALE';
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
  const hasProvenance=row=>['verified-primary','verified-secondary'].includes(row.verificationStatus)&&row.sourceUrl&&row.releaseDate&&row.sourceUpdatedAt&&row.referenceDate&&Number.isFinite(Number(row.actual));
  const verified=visible.filter(hasProvenance);
  const primary=verified.filter(row=>row.verificationStatus==='verified-primary');
  const secondary=verified.filter(row=>row.verificationStatus==='verified-secondary');
  const distinct=items=>[...new Set(items.map(row=>periodKey(row)).filter(Boolean))].sort();
  const periods=distinct(verified),primaryPeriods=distinct(primary),secondaryPeriods=distinct(secondary);
  const spanFor=ps=>ps.length>1?periodMonthIndex(ps[ps.length-1])-periodMonthIndex(ps[0]):0;
  const spanMonths=spanFor(periods),primarySpanMonths=spanFor(primaryPeriods);
  const latestPeriodIndex=periods.length?periodMonthIndex(periods[periods.length-1]):null;
  const nowMonth=new Date(checkedAt).getUTCFullYear()*12+new Date(checkedAt).getUTCMonth()+1;
  const recent=latestPeriodIndex!==null&&nowMonth-latestPeriodIndex<=(quarterly?6:3);
  const coverageComplete=periods.length>=required&&spanMonths>=(quarterly?3:5)&&recent;
  const primaryCoverageComplete=primaryPeriods.length>=required&&primarySpanMonths>=(quarterly?3:5);
  const latestOf=items=>{
   const sorted=items.map(row=>({row,time:Date.parse(row.sourceUpdatedAt||'')})).filter(x=>Number.isFinite(x.time)).sort((a,b)=>a.time-b.time);
   return sorted.length?{date:new Date(sorted[sorted.length-1].time).toISOString(),tier:sorted[sorted.length-1].row.verificationStatus}:null;
  };
  const latest=latestOf(verified),primaryLatest=latestOf(primary),secondaryLatest=latestOf(secondary);
  const ageDays=latest?(now-Date.parse(latest.date))/86400000:null;
  const freshness=latest?freshnessFromDate(latest.date,quarterly,now):'NO_VERIFIED_LAST_UPDATE';
  const primaryFreshness=primaryLatest?freshnessFromDate(primaryLatest.date,quarterly,now):'NO_PRIMARY_LAST_UPDATE';
  return {
   category,name,frequency,visibleObservations:visible.length,
   verifiedObservations:periods.length,primaryVerified:primaryPeriods.length,secondaryVerified:secondaryPeriods.length,
   required,spanMonths,coverageComplete,primaryCoverageComplete,
   periods,primaryPeriods,secondaryPeriods,
   lastUpdate:latest?.date||null,lastUpdateTier:latest?.tier||null,
   primaryLastUpdate:primaryLatest?.date||null,primaryFreshness,
   secondaryLastUpdate:secondaryLatest?.date||null,
   ageDays:ageDays===null?null:Number(ageDays.toFixed(1)),freshness
  };
 }).sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name));
}

async function readVerifiedArchive(checkedAt){
 // Read the same versioned archive bundled with this deployment.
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
  const series=auditSeries([...groups.values()].flat(),currency,checkedAt);
  return {currency,series,complete:series.filter(s=>s.coverageComplete).length,total:series.length};
 });
 const all=currencies.flatMap(c=>c.series);
 return {
  mode:'verified-static-archive',checkedAt,archiveCheckedAt:archive.audit?.checkedAt||null,
  windowStart:start.toISOString(),windowMonths:6,
  complete:all.filter(s=>s.coverageComplete).length,total:all.length,
  fresh:all.filter(s=>s.freshness==='FRESH').length,
  watch:all.filter(s=>s.freshness==='WATCH').length,
  stale:all.filter(s=>s.freshness==='STALE').length,
  noVerifiedLastUpdate:all.filter(s=>s.freshness==='NO_VERIFIED_LAST_UPDATE').length,
  noPrimaryLastUpdate:all.filter(s=>s.primaryVerified===0).length,
  primaryStale:all.filter(s=>s.primaryFreshness==='STALE').length,
  futureDateErrors:all.filter(s=>s.freshness==='FUTURE_DATE_ERROR').length,
  incomplete:all.filter(s=>!s.coverageComplete).map(s=>({currency:currencies.find(c=>c.series.includes(s))?.currency,category:s.category,name:s.name,verifiedObservations:s.verifiedObservations,primaryVerified:s.primaryVerified,secondaryVerified:s.secondaryVerified,required:s.required,lastUpdate:s.lastUpdate,freshness:s.freshness})),
  primaryIncomplete:all.filter(s=>!s.primaryCoverageComplete).map(s=>({currency:currencies.find(c=>c.series.includes(s))?.currency,category:s.category,name:s.name,verifiedObservations:s.verifiedObservations,primaryVerified:s.primaryVerified,secondaryVerified:s.secondaryVerified,required:s.required,primaryLastUpdate:s.primaryLastUpdate,primaryFreshness:s.primaryFreshness})),
  currencies,
  notice:'Source-tiered six-month archive audit. Monthly series require six distinct source-verified reference periods spanning at least five months; quarterly series require two periods spanning at least three months. Primary and secondary observations count toward verified coverage but are reported separately. Each counted observation requires a numeric Actual, reference period, release date, source URL and sourceUpdatedAt.'
 };
}

export default async function handler(req,res){
 const deep=req.query?.deep==='1';
 // The dashboard polls deep health every 15s, and this endpoint fans out to seven providers.
 // Edge-cache the deep snapshot for 60s so the health pulse does not duplicate upstream requests
 // and trigger provider rate limits. checkedAt remains in the payload so snapshot age is visible.
 res.setHeader('Cache-Control',deep?'s-maxage=60, stale-while-revalidate=60':'no-store');
 const checkedAt=new Date().toISOString(),configured=!!process.env.TRADING_ECONOMICS_KEY;
 if(!deep)return res.status(200).json({ok:true,service:'tradinglab-macro-terminal',checkedAt,version:'data-quality-v7',economicProviderConfigured:configured,dataReady:null,notice:'Liveness only; use deep=1 for provider and history checks.'});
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
     reason=[overdue?overdue+' overdue releases':null,pastScheduledEvents.length?pastScheduledEvents.length+' past scheduled/pending G10 events':null,awaitingConfirmationEvents.length?awaitingConfirmationEvents.length+' past G10 releases awaiting confirmation':null].filter(Boolean).join('; ');
    }
   }
   if(name==='commodity-calendar'){
    overdueEvents=(d.events||[]).filter(e=>e.releaseState==='overdue').map(e=>({date:e.date,currency:e.currency,event:e.event,source:e.source||null,verificationStatus:e.verificationStatus||null}));
    overdue=overdueEvents.length;
    awaitingConfirmationEvents=awaitingConfirmationCommodityEvents(d.events);
    if(overdue||awaitingConfirmationEvents.length){
     ready=false;
     reason=[overdue?overdue+' overdue commodity reports':null,awaitingConfirmationEvents.length?awaitingConfirmationEvents.length+' commodity reports awaiting publication confirmation':null].filter(Boolean).join('; ');
    }
   }
   if(name==='rates'&&d.liveCount<d.totalCount){ready=false;reason=(d.liveCount||0)+'/'+d.totalCount+' live; '+(d.snapshotCount||0)+'/'+d.totalCount+' last-market-close snapshots';}
   if(name==='markets'&&(!d.quoteTimestamp||!Number.isFinite(Date.parse(d.quoteTimestamp))||Date.now()-Date.parse(d.quoteTimestamp)>15*60000)){ready=false;reason='Provider returned last-available prices without a verifiable quote timestamp';}
   if(name==='sectors'&&(!d.quoteTimestamp||!Number.isFinite(Date.parse(d.quoteTimestamp))||Date.now()-Date.parse(d.quoteTimestamp)>15*60000)){ready=false;reason='Provider returned last-available sector data without a verifiable quote timestamp';}
   if(name==='news'){
    const latest=Date.parse(d.latestPublishedAt||''),age=Date.now()-latest;
    const fresh=Number(d.freshItemCount)>0&&Number.isFinite(latest)&&age>=-5*60000&&age<=48*60*60*1000;
    if(!fresh||!(d.financialJuiceLive===true||d.reutersLive===true)){ready=false;reason='No live news provider returned a verifiable publication within 48 hours';}
   }
   checks.push({service:name,ready,httpStatus:status,mode:d.mode||null,reason,overdue,overdueEvents,pastScheduled:pastScheduledEvents.length,pastScheduledEvents,awaitingConfirmation:awaitingConfirmationEvents.length,awaitingConfirmationEvents,sourceUpdatedAt:serviceSourceTimestamp(name,d)});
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
 return res.status(200).json({ok:true,dataReady:checks.every(x=>x.ready)&&economicHistory.every(x=>x.ready)&&archiveHistory.complete===archiveHistory.total,checkedAt,version:'data-quality-v7',checks,economicHistory,archiveHistory,notice:'Archive coverage counts source-linked primary and secondary observations separately from the unavailable live economic provider. Quote retrieval time is not market quote time.'});
}
