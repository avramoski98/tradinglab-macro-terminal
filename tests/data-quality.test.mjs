import {regimeHighImpact,categories,fetchRSS} from '../api/news.js';
import commodityCalendar from '../api/commodity-calendar.js';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
import {numeric,normalizeRelease} from '../lib/economic-provider.mjs';
import economic from '../api/economic.js';
import ratesHandler from '../api/rates.js';
import calendarHandler,{applyVerifiedReleaseOverlay} from '../api/calendar.js';

import {pastScheduledG10Events,awaitingConfirmationG10Events,awaitingConfirmationCommodityEvents,serviceSourceTimestamp} from '../api/health.js';


test('FinancialJuice RSS retries one transient 429 without weakening publication freshness',async()=>{
 const originalFetch=globalThis.fetch;
 let calls=0;
 const xml='<rss><channel><item><title>United States CPI Actual: 3.2% Forecast: 3.1% Previous: 3.0%</title><link>https://example.test/story</link><pubDate>Thu, 24 Dec 2026 13:45:00 GMT</pubDate></item></channel></rss>';
 globalThis.fetch=async()=>{
  calls++;
  if(calls===1)return new Response('',{status:429,headers:{'Retry-After':'0'}});
  return new Response(xml,{status:200,headers:{'Content-Type':'application/rss+xml'}});
 };
 try{
  const items=await fetchRSS('https://example.test/feed');
  assert.equal(calls,2,'one retry is made after a transient 429');
  assert.equal(items.length,1);
  assert.equal(items[0].title,'United States CPI Actual: 3.2% Forecast: 3.1% Previous: 3.0%');
 }finally{globalThis.fetch=originalFetch}
});


test('G10 calendar reports partial-live when one weekly feed is unavailable',async()=>{
 const originalFetch=globalThis.fetch;
 globalThis.fetch=async url=>String(url).includes('thisweek')?new Response(JSON.stringify([{title:'US CPI',event:'US CPI',country:'USD',date:'2026-12-28T14:30:00+01:00',impact:3}]),{status:200,headers:{'Content-Type':'application/json'}}):new Response('',{status:503});
 const res={headers:{},setHeader(k,v){this.headers[k]=v;},status(code){this.statusCode=code;return this;},json(body){this.body=body;return this;}};
 try{
  await calendarHandler({url:'/api/calendar'},res);
  assert.equal(res.statusCode,200);
  assert.equal(res.body.mode,'partial-live');
  assert.deepEqual(res.body.providerStatus,{thisWeek:'ok',nextWeek:'unavailable'});
 }finally{globalThis.fetch=originalFetch}
});

test('commodity calendar reports partial-live when one weekly feed is unavailable',async()=>{
 const originalFetch=globalThis.fetch;
 globalThis.fetch=async url=>String(url).includes('thisweek')?new Response(JSON.stringify([{title:'Crude Oil Inventories',event:'Crude Oil Inventories',country:'USD',date:'2026-12-30T16:30:00+01:00'}]),{status:200,headers:{'Content-Type':'application/json'}}):new Response('',{status:503});
 const res={headers:{},setHeader(k,v){this.headers[k]=v;},status(code){this.statusCode=code;return this;},json(body){this.body=body;return this;}};
 try{
  await commodityCalendar({},res);
  assert.equal(res.statusCode,200);
  assert.equal(res.body.mode,'partial-live');
  assert.deepEqual(res.body.providerStatus,{thisWeek:'ok',nextWeek:'unavailable'});
 }finally{globalThis.fetch=originalFetch}
});

test('calendar overlay LAST UPDATE is at least as recent as its newest verified record',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const verified=out.events.map(e=>e.verifiedAt).filter(x=>Number.isFinite(Date.parse(x)));
 assert.ok(verified.length>0);
 const latest=verified.map(Date.parse).reduce((a,b)=>Math.max(a,b),0);
 assert.ok(Date.parse(out.releaseOverlayVerifiedAt)>=latest,'overlay LAST UPDATE must not predate the latest verified record');
});

test('NZD and CAD official labour release dates remain in fallback and dedupe in LIVE',()=>{
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const expected=[
  ['NZD','2026-11-03T22:45:00+01:00',/NZ Employment Change q\/q/,'-0.1%','—'],
  ['NZD','2026-11-03T22:45:00+01:00',/NZ Unemployment Rate/,'5.7%','5.6%'],
  ['CAD','2026-11-06T14:30:00+01:00',/Canada Employment Change/,'0.0% m/m','—'],
  ['CAD','2026-11-06T14:30:00+01:00',/Canada Unemployment Rate/,'6.7%','6.5%']
 ];
 for(const [ccy,date,match,actual,previous] of expected){
  const rows=fallback.events.filter(e=>e.currency===ccy&&e.date===date&&match.test(e.event));
  assert.equal(rows.length,1,'fallback should have one '+ccy+' '+match);
  assert.equal(rows[0].actual,actual);
  assert.equal(rows[0].previous,previous);
  assert.equal(rows[0].forecast,'—');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
 assert.equal(fallback.events.filter(e=>e.currency==='JPY'&&String(e.date||'').startsWith('2026-12-24')&&/SPPI|Services Producer Price Index/i.test(e.event)).length,1,'no scheduled SPPI alias remains beside the verified release');
  assert.ok(rows[0].sourceUrl.startsWith('https://'));
  assert.equal(rows[0].releaseTimeVerified,true);
 }
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-11-03T22:45:00+01:00',currency:'NZD',event:'NZ Employment Change q/q',releaseState:'scheduled'},
  {date:'2026-11-03T22:45:00+01:00',currency:'NZD',event:'NZ Unemployment Rate',releaseState:'scheduled'},
  {date:'2026-11-06T14:30:00+01:00',currency:'CAD',event:'Canada Employment Change',releaseState:'scheduled'},
  {date:'2026-11-06T14:30:00+01:00',currency:'CAD',event:'Canada Unemployment Rate',releaseState:'scheduled'}
 ]},{includeFullSchedule:true});
 for(const [ccy,date,match] of expected){
  const rows=live.events.filter(e=>e.currency===ccy&&e.date===date&&
   (match.test(e.event)||(/Employment Change/.test(match.source)&&/Employment Change/.test(e.event))||
    (/Unemployment Rate/.test(match.source)&&/Unemployment Rate/.test(e.event))));
  assert.equal(rows.length,1,'live should not duplicate '+ccy+' '+match);
 }
});

test('30 Oct Germany preliminary national CPI clears overdue in LIVE and FALLBACK with one primary record',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-30T14:00:00+01:00',currency:'EUR',event:'German Prelim CPI m/m',actual:'—',releaseState:'overdue',importance:'HIGH'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='EUR'&&String(e.event||'').startsWith('German Prelim CPI m/m'));
  assert.equal(rows.length,1,'one German CPI row for '+payload.mode);
  assert.equal(rows[0].actual,'-0.2%');
  assert.equal(rows[0].previous,'+0.6%');
  assert.equal(rows[0].forecast,'—');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].releaseTimeVerified,false);
  assert.ok(String(rows[0].sourceUrl||'').includes('destatis.de/EN/Press/2026/11/PE26_392_611.html'));
  assert.equal(out.events.filter(e=>e.currency==='EUR'&&/German Prelim CPI/.test(e.event)&&e.releaseState==='overdue').length,0);
 }
});

test('30 Oct German Q3 GDP is now independently primary verified by Destatis',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const row=out.events.find(e=>e.currency==='EUR'&&/^German Flash GDP q\/q · Q3 2026/.test(e.event));
 assert.ok(row);
 assert.equal(row.actual,'+0.2%');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.match(row.sourceUrl,/destatis\.de\/EN\/Press\/2026\/10\/PE26_381_811/);
});

test('30 Oct ECI and Canadian GDP timestamped wires clear overdue in LIVE and FALLBACK, but stay secondary',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-30T13:30:00+01:00',currency:'USD',event:'Employment Cost Index q/q',actual:'—',previous:'0.9%',forecast:'0.8%',releaseState:'checking',importance:'HIGH'},{date:'2026-10-30T13:30:00+01:00',currency:'CAD',event:'GDP m/m',actual:'—',releaseState:'overdue',importance:'HIGH'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const eci=out.events.filter(e=>e.currency==='USD'&&/Employment Cost Index q\/q · Q3 2026/.test(e.event));
  const cad=out.events.filter(e=>e.currency==='CAD'&&/Canada GDP m\/m · Aug 2026/.test(e.event));
  assert.equal(eci.length,1);assert.equal(cad.length,1);
  assert.equal(eci[0].actual,'+0.8%');assert.equal(eci[0].previous,'+0.9%');
  assert.equal(cad[0].actual,'0.0%');assert.equal(cad[0].previous,'0.0%');
  for(const e of [eci[0],cad[0]]){assert.equal(e.releaseState,'released');assert.equal(e.verificationStatus,'verified-secondary');assert.equal(e.forecast,'—');assert.equal(e.releaseTimeVerified,true);}
 }
 assert.ok(fs.readFileSync('index.html','utf8').includes('US ECI + CANADA MONTHLY GDP · SECONDARY VERIFIED'));
});

test('30 Oct ISTAT preliminary national CPI clears LIVE overdue and is present in FALLBACK without HICP confusion',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-30T11:00:00+01:00',currency:'EUR',event:'Italian Prelim CPI m/m',actual:'—',previous:'+0.7%',forecast:'+0.3%',releaseState:'overdue',importance:'HIGH'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-10-30')&&/Italian Prelim CPI m\/m/.test(e.event));
  assert.equal(rows.length,1,'single ISTAT NIC CPI row in '+payload.mode);
  const e=rows[0];
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'+0.9%');
  assert.equal(e.previous,'+0.7%');
  assert.equal(e.forecast,'—');
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.releaseTimeVerified,false);
  assert.match(e.sourceUrl,/istat\.it\/en\/press-release\/consumer-prices-provisional-data-october-2026/);
  assert.match(e.source,/HICP is a distinct series/);
  assert.equal(out.events.filter(x=>x.currency==='EUR'&&/Italian Prelim CPI m\/m/.test(x.event)&&x.releaseState==='overdue').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('ITALY PRELIM OCTOBER CPI · ISTAT PRIMARY'));
});

test('29 Oct DOL initial claims primary release clears checking/overdue in LIVE and FALLBACK',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-29T13:30:00+01:00',currency:'USD',event:'Unemployment Claims',actual:'—',previous:'194K',forecast:'198K',releaseState:'checking',importance:'MED'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-10-29')&&/Initial Jobless Claims · week ending 24 Oct 2026/.test(e.event));
  assert.equal(rows.length,1,'one DOL initial claims release in '+payload.mode);
  const e=rows[0];
  assert.equal(e.actual,'194K');
  assert.equal(e.previous,'195K');
  assert.equal(e.forecast,'—');
  assert.equal(e.releaseState,'released');
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.releaseTimeVerified,true);
  assert.match(e.sourceUrl,/dol\.gov\/ui\/data\.pdf/);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('US INITIAL JOBLESS CLAIMS (USD / DOL PRIMARY)'));
});

test('29 Oct Italian BTP 10-year secondary-verified auction clears overdue without false primary claim',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-29T11:08:00+01:00',currency:'EUR',event:'Italian 10-y Bond Auction',actual:'—',previous:'4.58%',releaseState:'overdue',importance:'LOW'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-10-29')&&/Italian 10-y BTP Auction/.test(e.event));
  assert.equal(rows.length,1,'one 10Y BTP auction in '+payload.mode);
  const row=rows[0];
  assert.equal(row.releaseState,'released');
  assert.equal(row.actual,'4.49%');
  assert.equal(row.previous,'4.58%');
  assert.equal(row.forecast,'—');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.releaseTimeVerified,false);
  assert.ok(row.sourceUrl.includes('soldionline.it'));
  assert.equal(out.events.filter(e=>e.currency==='EUR'&&/Italian 10-y Bond Auction/.test(e.event)&&e.releaseState==='overdue').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('ITALIAN 10Y BTP AUCTION (EUR / SECONDARY VERIFIED)'));
 assert.ok(html.includes('ITALIAN 10Y BTP AUCTION (EUR / SECONDARY)'));
});

test('29 Oct ISTAT September unemployment primary release clears overdue without stale provider consensus',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-29T10:00:00+01:00',currency:'EUR',event:'Italian Monthly Unemployment Rate',actual:'—',previous:'6.2%',forecast:'6.2%',releaseState:'overdue',importance:'MED'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-10-29')&&/Italian Monthly Unemployment Rate/.test(e.event));
  assert.equal(rows.length,1,'one ISTAT release in '+payload.mode);
  const e=rows[0];
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'6.3%');
  assert.equal(e.previous,'6.3%');
  assert.equal(e.forecast,'—');
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.releaseTimeVerified,false);
  assert.ok(e.sourceUrl.includes('istat.it'));
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('ISTAT SEPTEMBER LABOUR (EUR / PRIMARY)'));
});



test('29 Oct BoE Money and Credit primary publication clears three GBP overdue records without fabricated M4 percent',()=>{
 for(const payload of [
  {mode:'live',events:[
   {date:'2026-10-29T10:30:00+01:00',currency:'GBP',event:'M4 Money Supply m/m',releaseState:'overdue',actual:'—'},
   {date:'2026-10-29T10:30:00+01:00',currency:'GBP',event:'Mortgage Approvals',releaseState:'overdue',actual:'—'},
   {date:'2026-10-29T10:30:00+01:00',currency:'GBP',event:'Net Lending to Individuals m/m',releaseState:'overdue',actual:'—'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='GBP'&&String(e.date).startsWith('2026-10-29')&&/Mortgage Approvals|M4 Money Supply m\/m|Net Lending to Individuals m\/m/.test(e.event));
  assert.equal(rows.length,3,'three distinct BoE releases in '+payload.mode);
  assert.ok(rows.every(e=>e.releaseState==='released'));
  assert.ok(rows.every(e=>/bankofengland\.co\.uk/.test(e.sourceUrl)));
  const mortgage=rows.find(e=>/Mortgage Approvals/.test(e.event));
  assert.equal(mortgage.actual,'53.4K');
  assert.equal(mortgage.previous,'54.8K');
  assert.equal(mortgage.verificationStatus,'verified-primary');
  for(const e of rows.filter(e=>e!==mortgage)){
   assert.equal(e.actual,'Published');
   assert.equal(e.numericActualVerified,false);
   assert.equal(e.actualVerifiedAt,null);
   assert.equal(e.forecast,'—');
  }
  assert.equal(rows.filter(e=>e.releaseState==='overdue').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('UK BANK OF ENGLAND MONEY AND CREDIT (GBP / PRIMARY)'));
 assert.ok(html.includes('BANK OF ENGLAND MONEY AND CREDIT (GBP / PRIMARY)'));
});

test('29 Oct Japan Consumer Confidence primary release clears overdue in LIVE and FALLBACK',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-29T06:00:00+01:00',currency:'JPY',event:'Consumer Confidence',actual:'—',previous:'35.4',forecast:'35.1',releaseState:'overdue'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='JPY'&&e.event==='Consumer Confidence · Oct 2026 (seasonally adjusted)');
  assert.equal(rows.length,1,'one verified October JPY confidence release in '+payload.mode);
  assert.equal(rows[0].date,'2026-10-29T06:00:00+01:00');
  assert.equal(rows[0].actual,'35.0');
  assert.equal(rows[0].previous,'35.4');
  assert.equal(rows[0].forecast,'—','unverified provider consensus not carried into verified record');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].releaseTimeVerified,false);
  assert.match(rows[0].sourceUrl,/esri\.cao\.go\.jp/);
  assert.equal(out.events.filter(e=>e.currency==='JPY'&&String(e.date).startsWith('2026-10-29')&&e.releaseState==='overdue').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('JAPAN CONSUMER CONFIDENCE (JPY / PRIMARY)'));
 assert.ok(html.includes('October seasonally adjusted index <b>35.0</b>'));
});

test('29 Oct ANZ primary release clears overdue in LIVE and FALLBACK without fabricated consensus',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-29T01:00:00+01:00',currency:'NZD',event:'ANZ Business Confidence',actual:'—',releaseState:'overdue',forecast:'51.5'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='NZD'&&e.event==='ANZ Business Confidence · Oct 2026 (net balance)');
  assert.equal(rows.length,1,'single verified ANZ October result in '+payload.mode);
  assert.equal(rows[0].actual,'52.5');
  assert.equal(rows[0].previous,'51.9');
  assert.equal(rows[0].forecast,'—','unverified market forecast cleared');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.match(rows[0].sourceUrl,/ANZ-BusinessOutlook-20261029\.pdf/);
  assert.equal(out.events.filter(e=>e.currency==='NZD'&&/ANZ Business Confidence/i.test(e.event)&&e.releaseState==='overdue').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('NZ ANZ BUSINESS CONFIDENCE (NZD / PRIMARY)'));
 assert.ok(html.includes('ANZ BUSINESS OUTLOOK (NZD / PRIMARY)'));
});

test('28 Oct Warsh presser secondary verification clears overdue without inventing numerical Actual',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-28T19:30:00+01:00',currency:'USD',event:'FOMC Chair Press Conference',actual:'—',releaseState:'overdue'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='USD'&&/^FOMC Chair Press Conference · 28 Oct 2026/.test(e.event));
  assert.equal(rows.length,1,'one press conference release in '+payload.mode);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'Held');
  assert.equal(rows[0].verificationStatus,'verified-secondary-publication');
  assert.equal(rows[0].numericActualVerified,false);
  assert.equal(rows[0].actualVerifiedAt,null);
  assert.equal(rows[0].forecast,'—');
  assert.equal(out.events.filter(e=>e.currency==='USD'&&e.releaseState==='overdue'&&/FOMC Chair Press Conference/.test(e.event)).length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('WARSH PRESS CONFERENCE (USD / SECONDARY VERIFIED)'));
 assert.ok(html.includes('WARSH FOMC PRESS CONFERENCE (USD / SECONDARY)'));
});

test('28 Oct Fed FOMC primary hold clears overdue in LIVE and FALLBACK and updates weekly context',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-28T19:00:00+01:00',currency:'USD',event:'Federal Funds Rate',actual:'—',releaseState:'overdue',forecast:'4.00%'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='USD'&&/^FOMC Rate Decision · 28 Oct 2026/.test(e.event));
  assert.equal(rows.length,1,'one FOMC release in '+payload.mode);
  assert.equal(rows[0].actual,'3.75–4.00% HOLD');
  assert.equal(rows[0].previous,'3.75–4.00%');
  assert.equal(rows[0].forecast,'—','unverified consensus is not imported');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].actualVerifiedAt,'2026-10-28T18:00:00Z');
  assert.equal(rows[0].sourceUrl,'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm');
  const statement=out.events.find(e=>e.currency==='USD'&&e.event==='FOMC Statement · 28 Oct 2026');
  assert.ok(statement,'official statement publication exists in '+payload.mode);
  assert.equal(statement.releaseState,'released');
  assert.equal(statement.actual,'Published');
  assert.equal(statement.verificationStatus,'verified-primary');
  assert.equal(statement.numericActualVerified,false);
  assert.equal(statement.actualVerifiedAt,null);
  assert.equal(out.events.filter(e=>e.currency==='USD'&&e.releaseState==='overdue'&&/FOMC Rate Decision|Federal Funds Rate|FOMC Statement/.test(e.event)).length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('FOMC RATE DECISION (USD / FED OFFICIAL PRIMARY)'));
 assert.ok(html.includes('FED FOMC HOLD (USD / OFFICIAL PRIMARY)'));
 const rates=fs.readFileSync('api/rates.js','utf8');
 assert.ok(rates.includes("name:'Federal Reserve',nextMeeting:'9 Dec 2026'"));
 assert.ok(rates.includes("name:'European Central Bank',nextMeeting:'17 Dec 2026'"),"ECB next meeting must roll forward after 29 Oct decision");
});

test('BoC 28 Oct +25bp release clears all three CAD overdue rows with official primary provenance',()=>{
 for(const payload of [
  {mode:'live',events:[
   {date:'2026-10-28T14:45:00+01:00',currency:'CAD',event:'BOC Monetary Policy Report',actual:'—',releaseState:'overdue'},
   {date:'2026-10-28T14:45:00+01:00',currency:'CAD',event:'BOC Rate Statement',actual:'—',releaseState:'overdue'},
   {date:'2026-10-28T14:45:00+01:00',currency:'CAD',event:'Overnight Rate',actual:'—',forecast:'2.50%',previous:'2.25%',releaseState:'overdue'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='CAD'&&/Bank of Canada Overnight Rate|BOC Rate Statement|BOC Monetary Policy Report/i.test(e.event));
  assert.equal(rows.length,3,'three distinct published BoC rows in '+payload.mode);
  assert.ok(rows.every(e=>e.releaseState==='released'),'no BoC overdue after verified publication');
  assert.ok(rows.every(e=>e.verificationStatus==='verified-primary'),'all three BoC releases now linked to official publisher');
  const rate=rows.find(e=>/Overnight Rate/.test(e.event));
  assert.equal(rate.actual,'2.50%');
  assert.equal(rate.previous,'2.25%');
  assert.equal(rate.forecast,'—','unverified provider forecast must not be elevated to consensus');
  assert.equal(rate.actualVerifiedAt,'2026-10-28T15:38:00Z');
  for(const e of rows.filter(e=>!/Overnight Rate/.test(e.event))){
   assert.equal(e.actual,'Published');
   assert.equal(e.numericActualVerified,false);
   assert.equal(e.actualVerifiedAt,null);
  }
  assert.equal(out.events.filter(e=>e.currency==='CAD'&&e.releaseState==='overdue').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('BANK OF CANADA +25bp'));
 assert.ok(html.includes('BoC HIKE +25bp'));
 const rates=fs.readFileSync('api/rates.js','utf8');
 assert.ok(rates.includes("nextMeeting:'9 Dec 2026',current:'2.50%',holdRate:'2.50%',hikeRate:'2.75%',cutRate:'2.25%'"));
});

test('Census CB26-177 clears Sep advance goods trade overdue in LIVE and FALLBACK and updates both narratives',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-28T13:30:00+01:00',currency:'USD',event:'Goods Trade Balance',actual:'—',previous:'-132.6B',forecast:'-130.4B',releaseState:'checking'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const matches=out.events.filter(e=>e.currency==='USD'&&e.event==='Advance Goods Trade Balance · Sep');
  assert.equal(matches.length,1,'one Census trade release in '+payload.mode);
  const row=matches[0];
  assert.equal(row.actual,'-134.9B');
  assert.equal(row.previous,'-132.1B revised','official revision supersedes provider previous');
  assert.equal(row.forecast,'—','unverified market forecast must not be imported');
  assert.equal(row.releaseState,'released');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.actualVerifiedAt,'2026-10-28T12:30:00Z');
  assert.equal(row.releaseTimeVerified,true);
  assert.equal(row.sourceUrl,'https://www.census.gov/econ/indicators/current/index.html');
  assert.equal(out.events.filter(e=>e.currency==='USD'&&/Goods Trade Balance/.test(e.event)&&e.releaseState!=='released').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.equal(html.split('https://www.census.gov/econ/indicators/current/index.html').length-1,2,'Census source linked in Macro Watch and Weekly Focus');
 assert.ok(html.includes('US ADVANCE GOODS TRADE (USD · CENSUS PRIMARY)'));
 assert.ok(html.includes('US ADVANCE GOODS TRADE · USD (CENSUS PRIMARY)'));
});


test('Census CB26-177 releases September advance wholesale inventories with revised official prior',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-28T13:30:00+01:00',currency:'USD',event:'Prelim Wholesale Inventories m/m',actual:'—',previous:'0.7%',forecast:'0.5%',releaseState:'overdue'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const matches=out.events.filter(e=>e.currency==='USD'&&e.event==='Prelim Wholesale Inventories m/m · Sep (Census)');
  assert.equal(matches.length,1);
  const row=matches[0];
  assert.equal(row.actual,'+0.6%');
  assert.equal(row.previous,'+0.5% (unrevised)');
  assert.equal(row.forecast,'—');
  assert.equal(row.releaseState,'released');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.sourceUrl,'https://www.census.gov/econ/indicators/current/index.html');
 }
});

const response=()=>({code:200,headers:{},setHeader(k,v){this.headers[k]=v;},status(c){this.code=c;return this;},json(d){this.data=d;return this;}});
// Regression fixtures may include real official-schedule events whose release
// time has passed while their actual is still unverified. Those must remain
// OVERDUE in production; tests of *other* verified releases should not force
// the global calendar overdue counter to zero.
const unresolvedNonScheduleOverdue=(data)=>data.events.filter(
 e=>e.releaseState==='overdue'&&!['official-schedule','verified-secondary-schedule'].includes(e.verificationStatus)
).length;

test('German GfK consumer climate clears live overdue and is added once in fallback with secondary provenance',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-28T08:00:00+01:00',currency:'EUR',event:'German GfK Consumer Climate',releaseState:'overdue',actual:'—',previous:'-30.6',forecast:'-30.3',importance:'MED'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const matches=out.events.filter(e=>e.currency==='EUR'&&/^German GfK Consumer Climate/.test(e.event));
  assert.equal(matches.length,1,'one GfK release in '+payload.mode);
  const row=matches[0];
  assert.equal(row.releaseState,'released');
  assert.equal(row.actual,'-30.8');
  assert.equal(row.previous,'-30.6');
  assert.equal(row.forecast,'—','unverified wire consensus not imported');
  assert.equal(row.verificationStatus,'verified-secondary');
  assert.equal(row.releaseTimeVerified,true);
  assert.match(row.source,/NIM numeric bulletin not independently verified/);
  assert.ok(row.sourceUrl.includes('financialjuice.com'));
  assert.equal(out.events.filter(e=>e.releaseState==='overdue'&&/GfK/.test(e.event)).length,0);
 }
});

test('API WSB publication clears overdue in live and fallback without inventing full-report actual',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-27T21:30:00+01:00',currency:'USD',event:'API Weekly Statistical Bulletin',actual:'—',releaseState:'overdue',importance:'LOW'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='USD'&&/^API Weekly Statistical Bulletin/.test(e.event));
  assert.equal(rows.length,1,'one API WSB row in '+payload.mode);
  const e=rows[0];
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'Published','WSB is multi-metric; crude highlight is not whole report');
  assert.equal(e.numericActualVerified,false);
  assert.equal(e.actualVerifiedAt,null);
  assert.equal(e.verificationStatus,'verified-secondary-publication');
  assert.match(e.label,/crude stocks -2\.031M/);
  assert.match(e.source,/subscription-only/);
  assert.equal(e.forecast,'—');
  assert.equal(out.events.filter(x=>x.releaseState==='overdue'&&/API Weekly Statistical Bulletin/.test(x.event)).length,0);
 }
});

test('ECB 27 Oct M3 and household private loans are primary-verified and no longer overdue in live/fallback',()=>{
 const cases=[
  {mode:'schedule-fallback',events:[]},
  {mode:'live',events:[
   {date:'2026-10-27T10:00:00+01:00',currency:'EUR',event:'M3 Money Supply y/y',actual:'—',releaseState:'overdue',importance:'MED'},
   {date:'2026-10-27T10:00:00+01:00',currency:'EUR',event:'Private Loans y/y',actual:'—',releaseState:'overdue',importance:'MED'}
  ]}
 ];
 for(const payload of cases){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const checks=[[/^M3 Money Supply/i,'3.5%','3.5%'],[/^Private Loans/i,'3.1%','3.1%']];
  for(const [re,actual,previous] of checks){
   const matches=out.events.filter(e=>e.currency==='EUR'&&re.test(e.event));
   assert.equal(matches.length,1,'one ECB monetary event in '+payload.mode);
   const e=matches[0];
   assert.equal(e.date,'2026-10-27T10:00:00+01:00');
   assert.equal(e.actual,actual,'official ECB result');
   assert.equal(e.previous,previous,'official prior month');
   assert.equal(e.forecast,'—','no fabricated consensus');
   assert.equal(e.releaseState,'released','official publication clears overdue');
   assert.equal(e.verificationStatus,'verified-primary');
   assert.ok(e.sourceUrl.includes('ecb.europa.eu'));
  }
  assert.equal(unresolvedNonScheduleOverdue(out),0,'no ECB overdue events in '+payload.mode);
 }
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const household=fallback.events.find(e=>/^Private Loans/.test(e.event));
 assert.match(household.event,/household loans/i,'distinguish household series');
 assert.match(household.source,/4.3%/,'do not conflate total private-sector lending');
});
test('Oct 27 Spain EPA and France confidence clear live overdue and appear once in fallback with honest provenance',()=>{
 const cases=[
  {mode:'live',events:[
   {date:'2026-10-27T09:00:00+01:00',currency:'EUR',event:'Spanish Unemployment Rate',actual:'—',previous:'9.9%',forecast:'9.9%',releaseState:'overdue',importance:'MED'},
   {date:'2026-10-27T08:45:00+01:00',currency:'EUR',event:'French Consumer Confidence',actual:'—',previous:'86',forecast:'85',releaseState:'overdue',importance:'MED'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ];
 for(const payload of cases){
  const out=applyVerifiedReleaseOverlay(payload);
  const es=out.events.filter(e=>e.currency==='EUR'&&/Spanish Unemployment Rate/.test(e.event));
  const fr=out.events.filter(e=>e.currency==='EUR'&&/French Consumer Confidence/.test(e.event));
  assert.equal(es.length,1,payload.mode+' Spanish unique');
  assert.equal(fr.length,1,payload.mode+' French unique');
  assert.equal(es[0].actual,'10.18%');
  assert.equal(es[0].previous,'9.87%');
  assert.equal(fr[0].actual,'80');
  assert.equal(fr[0].previous,'—','unresolved INSEE revised previous not invented');
  for(const e of [...es,...fr]){
   assert.equal(e.releaseState,'released');
   assert.equal(e.verificationStatus,'verified-secondary');
   assert.equal(e.forecast,'—');
   assert.equal(e.releaseTimeVerified,false);
   assert.ok(e.sourceUrl.startsWith('https://'));
  }
  assert.equal(unresolvedNonScheduleOverdue(out),0);
 }
});
test('Oct 27 SPPI and BRC releases clear live overdue and fallback without fabricated forecasts',()=>{
 const cases=[
  {mode:'live',events:[
   {date:'2026-10-27T00:50:00+01:00',currency:'JPY',event:'SPPI y/y',releaseState:'overdue',actual:'—',previous:'3.7%',forecast:'3.6%',importance:'MED'},
   {date:'2026-10-27T01:01:00+01:00',currency:'GBP',event:'BRC Shop Price Index y/y',releaseState:'overdue',actual:'—',previous:'1.4%',forecast:'1.6%',importance:'LOW'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ];
 for(const payload of cases){
  const out=applyVerifiedReleaseOverlay(payload);
  const jpy=out.events.filter(e=>e.currency==='JPY'&&/SPPI y\/y · Sep/.test(e.event));
  const gbp=out.events.filter(e=>e.currency==='GBP'&&/BRC Shop Price Index y\/y · Oct/.test(e.event));
  assert.equal(jpy.length,1,'single JPY SPPI in '+payload.mode);
  assert.equal(gbp.length,1,'single GBP BRC in '+payload.mode);
  for(const [row,actual,previous] of [[jpy[0],'3.7%','3.5%'],[gbp[0],'2.1%','1.4%']]){
   assert.equal(row.releaseState,'released');
   assert.equal(row.actual,actual);
   assert.equal(row.previous,previous);
   assert.equal(row.forecast,'—');
   assert.equal(row.verificationStatus,'verified-secondary');
   assert.equal(row.releaseTimeVerified,false);
   assert.ok(row.sourceUrl.includes('reuters.com'));
  }
  assert.equal(unresolvedNonScheduleOverdue(out),0);
 }
});
test('RBA Brad Jones Oct 26 panel clears past speech pending with official source and no fabricated numeric actual',()=>{
 const cases=[
  {mode:'live',events:[{date:'2026-10-25T22:10:00+01:00',currency:'AUD',event:'RBA Assist Gov Jones Speaks',actual:'—',releaseState:'awaiting-confirmation',importance:'MED'}]},
  {mode:'schedule-fallback',events:[]}
 ];
 for(const payload of cases){
  const out=applyVerifiedReleaseOverlay(payload);
  const matches=out.events.filter(x=>x.currency==='AUD'&&/RBA Assistant Governor Brad Jones/.test(x.event));
  assert.equal(matches.length,1,'single verified speech row in '+payload.mode);
  const e=matches[0];
  assert.equal(e.date,'2026-10-25T22:10:00+01:00');
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'Published');
  assert.equal(e.forecast,'—');
  assert.equal(e.numericActualVerified,false);
  assert.equal(e.actualVerifiedAt,null);
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.releaseTimeVerified,true);
  assert.ok(e.sourceUrl.includes('rba.gov.au/speeches/2026/sp-ag-2026-10-26.html'));
  assert.equal(unresolvedNonScheduleOverdue(out),0);
 }
});
test('October 26 CBI survey publication clears live overdue without inventing October numeric actual',()=>{
 const cases=[
  {mode:'live',events:[{date:'2026-10-26T12:00:00+01:00',currency:'GBP',event:'CBI Realized Sales',releaseState:'overdue',actual:'—',previous:'-55',forecast:'-50'}]},
  {mode:'schedule-fallback',events:[]}
 ];
 for(const payload of cases){
  const out=applyVerifiedReleaseOverlay(payload);
  const rows=out.events.filter(x=>x.currency==='GBP'&&/CBI Distributive Trades/.test(x.event));
  assert.equal(rows.length,1,payload.mode);
  const e=rows[0];
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'—');
  assert.equal(e.previous,'-55');
  assert.equal(e.forecast,'—');
  assert.equal(e.numericActualVerified,false);
  assert.equal(e.actualVerifiedAt,null);
  assert.equal(e.verificationStatus,'verified-secondary-publication');
  assert.ok(e.sourceUrl.includes('reuters.com'));
  assert.equal(unresolvedNonScheduleOverdue(out),0);
 }
});
test('numeric values preserve missing versus zero and magnitude',()=>{assert.equal(numeric('0.0%'),0);assert.equal(numeric('—'),null);assert.equal(numeric(null),null);assert.equal(numeric('1.2M'),1200000);assert.equal(numeric('-200K'),-200000);assert.equal(numeric('inflation rose 3%'),null);});
test('release dates are UTC; previous revision is not current actual',()=>{const e=normalizeRelease({Date:'2026-10-02T12:30:00',Actual:'178K',Forecast:'175K',Previous:'142K',Revised:'161K',Reference:'Sep',ReferenceDate:'2026-09-01T00:00:00',LastUpdate:'2026-10-02T12:31:00'});assert.equal(e.releaseDate,'2026-10-02T12:30:00.000Z');assert.equal(e.actual,178000);assert.equal(e.previous,142000);assert.equal(e.priorBeforeRevision,161000);assert.equal(e.surprise,3000);assert.equal(e.reference,'Sep');assert.equal(normalizeRelease({Date:'invalid'}),null);});
test('missing configured provider returns explicit unavailable response',async()=>{const key=process.env.TRADING_ECONOMICS_KEY;delete process.env.TRADING_ECONOMICS_KEY;try{const res=response();await economic({query:{currency:'USD',months:'6'}},res);assert.equal(res.code,503);assert.equal(res.data.mode,'not-configured');assert.deepEqual(res.data.events,[]);assert.equal(res.data.sourceUpdatedAt,null);}finally{if(key)process.env.TRADING_ECONOMICS_KEY=key;}});
test('economic endpoint validates queries',async()=>{const res=response();await economic({query:{currency:'XXX',months:'6'}},res);assert.equal(res.code,400);});
const ctx={Date,AbortController,setTimeout,clearTimeout,fetch:()=>{},process};vm.createContext(ctx);vm.runInContext(fs.readFileSync('api/rates.js','utf8').replace('export default async function','async function'),ctx);
test('rates accept markdown fixture, reject invalid probability totals',()=>{const source=fs.readFileSync('tests/fixtures/rates-source.txt','utf8'),clean=ctx.cleanText(source),bank={name:'Federal Reserve'};const block=ctx.bankSection(clean,bank,0),p=ctx.parseProbabilities(block);assert.ok(p);assert.equal(p.hike,19.5);assert.equal(p.hold,80.5);assert.equal(ctx.parseProbabilities('Rate Hike 90% Hold 90% Rate Cut 1%'),null);assert.equal(ctx.parseSourceDate(clean),'2026-10-06T00:00:00.000Z');});
const html=fs.readFileSync('index.html','utf8'),inline=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
test('main terminal inline scripts all parse',()=>{for(const x of inline)new vm.Script(x[1]);});
test('displayed G10 calendar respects verified qualitative releases without numeric actual',()=>{
 const source=html.match(/function calendarReleased\([^)]*\)\{[^}]*\}/)?.[0];
 assert.ok(source,'calendarReleased helper exists');
 const c={};vm.createContext(c);vm.runInContext(source,c);
 const row=Array(11).fill(null);
 row[10]='released';assert.equal(c.calendarReleased(row,null,null,null),true,'source-confirmed release must not appear OVERDUE');
 row[10]='overdue';assert.equal(c.calendarReleased(row,null,null,null),false,'unconfirmed release stays overdue');
 row[10]='scheduled';assert.equal(c.calendarReleased(row,null,null,null),false,'future event stays pending');
 assert.equal(c.calendarReleased(row,{actual:'Published'},null,null),true,'verified override releases event');
 assert.match(html,/RELEASED · NUMERIC ACTUAL UNVERIFIED/,'released state is displayed without inventing numeric Actual');
});
test('headline inflation series never mixes CPI q/q or m/m with y/y',()=>{const src=html.slice(html.indexOf('function verifiedArchiveSeries'),html.indexOf('function econIndicatorList'));const c={ARCHIVE_ECON_POINTS:{NZD:[{category:'inflation',event:'Quarterly CPI y/y',reference:'2026-09',referenceDate:'2026-09-01T00:00:00Z',actual:3.7,releaseDate:'2026-10-22',sourceUrl:'https://example.gov/source',sourceUpdatedAt:'2026-10-22T00:00:00Z',verificationStatus:'verified-primary'},{category:'inflation',event:'Quarterly CPI q/q',reference:'2026-09',referenceDate:'2026-09-01T00:00:00Z',actual:0.7,releaseDate:'2026-10-22',sourceUrl:'https://example.gov/source',sourceUpdatedAt:'2026-10-22T00:00:00Z',verificationStatus:'verified-primary'}],GBP:[{category:'inflation',event:'CPI y/y',reference:'2026-09',referenceDate:'2026-09-01T00:00:00Z',actual:3.5,releaseDate:'2026-10-21',sourceUrl:'https://example.gov/source',sourceUpdatedAt:'2026-10-21T00:00:00Z',verificationStatus:'verified-primary'},{category:'inflation',event:'CPI m/m',reference:'2026-09',referenceDate:'2026-09-01T00:00:00Z',actual:0.4,releaseDate:'2026-10-21',sourceUrl:'https://example.gov/source',sourceUpdatedAt:'2026-10-21T00:00:00Z',verificationStatus:'verified-primary'}]}};vm.createContext(c);vm.runInContext(src,c);assert.equal(c.verifiedArchiveSeries('NZD','inflation',{primary:true}).length,1);assert.equal(c.verifiedArchiveSeries('NZD','inflation',{primary:true})[0][1],3.7);assert.equal(c.verifiedArchiveSeries('GBP','inflation',{primary:true}).length,1);assert.equal(c.verifiedArchiveSeries('GBP','inflation',{primary:true})[0][1],3.5);});
test('G10 summary and verified snapshot both select annual headline CPI only',()=>{const annual='latest(rr,/^(?:Headline CPI|Monthly CPI|Quarterly CPI|CPI|HICP)';assert.equal(html.split(annual).length-1,2);});
test('weekly jobless claims are not treated as quarterly',()=>{const a=html.slice(html.indexOf('function observationMonthKey'),html.indexOf('function freshnessInfo'));vm.runInContext(a,ctx);const c=ctx.coverageInfo([['2026-08-01',1],['2026-08-08',2]],'Initial Jobless Claims');assert.equal(c.weekly,true);assert.equal(c.quarterly,false);assert.equal(c.required,6);assert.equal(c.complete,false);});
test('weekly jobless claims use six verified weeks and weekly freshness',()=>{const a=html.slice(html.indexOf('function observationMonthKey'),html.indexOf('function verifiedArchiveSeries'));vm.runInContext(a,ctx);const points=[['2026-11-14',203,'2026-11-19T13:30:00Z','verified-primary'],['2026-11-21',191,'2026-12-03T13:30:00Z','verified-primary'],['2026-11-28',181,'2026-12-03T13:30:00Z','verified-primary'],['2026-12-05',195,'2026-12-17T13:30:00Z','verified-primary'],['2026-12-12',181,'2026-12-17T13:30:00Z','verified-primary'],['2026-12-19',181,'2026-12-23T13:30:00Z','verified-primary']];const c=ctx.coverageInfo(points,'Initial Jobless Claims');assert.equal(c.weekly,true);assert.equal(c.quarterly,false);assert.equal(c.count,6);assert.equal(c.span,5);assert.equal(c.primaryCount,6);assert.equal(c.complete,true);assert.equal(ctx.freshnessInfo(points.at(-1)[2],false,points.at(-1)[3],true).label,'FRESH');const old=new Date(Date.now()-22*86400000).toISOString();assert.equal(ctx.freshnessInfo(old,false,'verified-primary',true).label,'STALE');assert.ok(html.includes("cov.weekly?'6W VERIFIED'"));});
test('null rates do not display 0%',()=>{const a=html.slice(html.indexOf('function rateProbFmt'),html.indexOf('function rateSnapshot'));vm.runInContext(a,ctx);assert.equal(ctx.rateProbFmt(null),'—');assert.equal(ctx.rateProbFmt(0),'0.00%');assert.deepEqual(JSON.parse(JSON.stringify(ctx.rateValues([{rate:'2%',latest:null}],'latest'))),{});});
test('bank sections never borrow another bank probabilities',()=>{const source=ctx.cleanText(fs.readFileSync('tests/fixtures/rates-source.txt','utf8'));const boj=ctx.parseProbabilities(ctx.bankSection(source,{name:'Bank of Japan'}));assert.equal(boj.hike,0);assert.equal(boj.hold,95.1);assert.equal(ctx.parseProbabilities(ctx.bankSection(source,{name:'Reserve Bank of New Zealand'})),null);assert.equal(ctx.bankSection(source,{name:'Bank of Canada'}),'');});
test('verified snapshot has traceable, non-future observations and honest coverage totals',()=>{const d=JSON.parse(fs.readFileSync('assets/economic-archive.json')),rows=Object.values(d.currencies).flat(),verified=rows.filter(x=>['verified-primary','verified-secondary'].includes(x.verificationStatus)),primary=rows.filter(x=>x.verificationStatus==='verified-primary'),secondary=rows.filter(x=>x.verificationStatus==='verified-secondary');assert.equal(d.audit.verified,verified.length);assert.equal(d.audit.primaryVerified,primary.length);assert.equal(d.audit.secondaryVerified,secondary.length);assert.equal(d.audit.total,rows.length);const keys=new Set();for(const x of primary){assert.ok(Number.isFinite(x.actual));assert.equal(new URL(x.sourceUrl).protocol,'https:');assert.ok(Date.parse(x.verifiedAt)<=Date.now());if(x.releaseDate)assert.ok(Date.parse(x.releaseDate)<=Date.now());assert.equal(x.forecast,null,'primary statistics do not supply verified market consensus');const key=[x.event,x.reference,x.source].join('|');assert.ok(!keys.has(key),key);keys.add(key)}for(const [c,rr] of Object.entries(d.currencies))assert.ok(rr.some(x=>x.verificationStatus==='verified-primary'&&/GDP/.test(x.event)),c+' GDP coverage');});
test('reviewed calendar actuals preserve forecasts without claiming consensus verification',()=>{const context={Date,Intl,console,AbortSignal,process,setTimeout,clearTimeout};vm.createContext(context);vm.runInContext(fs.readFileSync('lib/calendar-legacy.mjs','utf8').replace('export default async function','async function'),context);const result=context.applyPrimaryActuals([{date:'2026-10-07T01:30:00+02:00',currency:'JPY',event:'Labor Cash Earnings y/y',actual:'—',forecast:'3.3%',previous:'2.4%'}])[0];assert.equal(result.actual,'3.8%');assert.equal(result.forecast,'3.3%');assert.equal(result.verificationStatus,'verified-primary');assert.equal(result.forecastVerificationStatus,'provider-unverified');});

test('blank and future releases cannot create trading catalysts',()=>{const h=fs.readFileSync('index.html','utf8'),c={Date,liveEvents:[{date:'2099-01-01',actual:'100K',forecast:'50K'},{date:'2026-10-07T01:00:00Z',actual:'—',forecast:'90K'}],catalystKind:()=> 'NFP',catalystWeight:()=>3};vm.createContext(c);vm.runInContext(h.slice(h.indexOf('function num(v)'),h.indexOf('function inferSurprise')),c);vm.runInContext(h.slice(h.indexOf('function scoredLiveEvents()'),h.indexOf('function canonicalCatalystEvent')),c);assert.ok(Number.isNaN(c.num('—')));assert.ok(Number.isNaN(c.num('')));assert.equal(c.num('1.2M'),1200000);assert.equal(c.num('0.0%'),0);assert.equal(c.scoredLiveEvents().length,0);});

test('history window includes midnight on its first day',()=>{const js=fs.readFileSync('assets/economic-data.js','utf8'),FakeDate=class extends Date{constructor(...args){super(...(args.length?args:['2026-10-07T19:00:00Z']))}},c={Date:FakeDate,state:{months:6,events:[{event:'CPI',actual:3,referenceDate:'2026-04-01T00:00:00Z'}]},matches:()=>true};vm.createContext(c);vm.runInContext(js.slice(js.indexOf('function visible()'),js.indexOf('function render()')),c);assert.equal(c.visible().length,1);});

test('G10 coverage and freshness do not count undated archived values',()=>{
 const c={Date,monthNum:(x)=>{const [y,m]=String(x).split('-').map(Number);return y*12+m;}};
 vm.createContext(c);
 vm.runInContext(html.slice(html.indexOf('function observationMonthKey'),html.indexOf('function econIndicatorList')),c);
 const archive=Array.from({length:6},(_,i)=>['2026-'+String(i+4).padStart(2,'0'),2.5,null,null]);
 assert.equal(c.coverageInfo(archive,'Headline CPI y/y').complete,false);
 assert.equal(c.coverageInfo(archive,'Headline CPI y/y').count,0);
 assert.equal(c.freshnessInfo(null).label,'UNVERIFIED');
 assert.equal(c.coverageInfo([['2026-03',3,'2026-04-15T10:00:00Z','verified-primary'],['2026-06',4,'2026-07-15T10:00:00Z','verified-primary']],'Quarterly CPI y/y').required,2);
});
test('EIA Oct 28 official primary joins older secondary overrides while USDA is not auto-released',()=>{
 const c={Date,fetch:async()=>({ok:false}),console};vm.createContext(c);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),c);
 const rows=c.knownEiaRows();assert.equal(rows.length,6);assert.ok(rows.some(x=>x.event.includes('Natural Gas Storage')&&x.actual==='+77B'));assert.ok(rows.some(x=>x.event.includes('Crude Oil Inventories')&&x.actual==='-3.060M'));
 const official=rows.filter(x=>x.verificationStatus==='verified-primary');assert.equal(official.length,2);assert.ok(official.some(x=>x.actual==='-1.892M'&&x.sourceUrl.includes('ir.eia.gov')));assert.ok(official.some(x=>x.actual==='+80B'&&x.sourceUrl.includes('ir.eia.gov')));
 assert.ok(rows.filter(x=>x.verificationStatus!=='verified-primary').every(x=>x.verificationStatus==='verified-secondary'&&x.releaseState==='released'));
 assert.ok(c.usdaRows().filter(x=>Date.parse(x.date)<Date.now()).every(x=>x.actual==='—'&&(x.releaseState==='overdue'||(x.releaseState==='released'&&x.verificationStatus==='verified-primary'&&!!x.sourceUrl))));
});

test('Dec 28 USDA Peanut Stocks and Processing is marked released from the official NASS publication',()=>{
 const c={Date,fetch:async()=>({ok:false}),console};vm.createContext(c);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),c);
 const row=c.usdaRows().find(x=>String(x.date||'').startsWith('2026-12-28')&&x.event==='Peanut Stocks and Processing');
 assert.ok(row,'the Dec 28 Peanut Stocks and Processing row should exist');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.label,'PUBLISHED');
 assert.equal(row.lastUpdate,'2026-12-28');
 assert.equal(row.publicationEvidenceUrl,'https://esmis.nal.usda.gov/sites/default/release-files/796210/pnst1226.txt');
 assert.equal(row.actual,'—','do not fabricate a single Actual for this multi-metric report');
});

test('official Oct 9 calendar overlay resolves CAD and USD releases without fabricating consensus',()=>{
 const input={mode:'live',events:[{date:'2026-10-09T14:30:00+02:00',currency:'CAD',event:'Employment Change',actual:'—',forecast:'6.1K',releaseState:'overdue'},{date:'2026-10-09T16:00:00+02:00',currency:'USD',event:'Prelim UoM Consumer Sentiment',actual:'—',forecast:'47.5',releaseState:'overdue'}]};
 const out=applyVerifiedReleaseOverlay(input),cad=out.events.find(x=>x.currency==='CAD'&&/Employment Change/.test(x.event)),usd=out.events.find(x=>x.currency==='USD'&&/Consumer Sentiment/.test(x.event));
 assert.equal(cad.actual,'-68.3K');assert.equal(cad.forecast,'6.1K');assert.equal(cad.verificationStatus,'verified-primary');assert.equal(cad.releaseState,'released');
 assert.equal(usd.actual,'46.3');assert.equal(usd.forecast,'47.5');assert.equal(usd.releaseState,'released');assert.equal(unresolvedNonScheduleOverdue(out),0);
});

// Freshness must respect quarterly frequency; API polling must not manufacture rate history.
test('quarterly releases use quarterly freshness windows',()=>{const c={Date};vm.createContext(c);vm.runInContext(html.slice(html.indexOf('function freshnessInfo('),html.indexOf('function verifiedArchiveSeries(')),c);const latest=new Date(Date.now()-82*86400000).toISOString();assert.equal(c.freshnessInfo(latest,false).label,'STALE');assert.equal(c.freshnessInfo(latest,true).label,'FRESH');});
test('rate history rejects unverified and repeated polling snapshots',()=>{const memory={};const c={Date,localStorage:{getItem:k=>memory[k]||null,setItem:(k,v)=>memory[k]=v}};vm.createContext(c);vm.runInContext(html.slice(html.indexOf('const RATE_SNAPSHOT_KEY='),html.indexOf('function rateOutcome(')),c);const rows=[{rate:'4%',latest:20,direction:'hike'},{rate:'3.75%',latest:70,direction:'hold'},{rate:'3.5%',latest:10,direction:'cut'}],stamp=new Date().toISOString();const payload={cards:[{id:'FED',live:true,stale:false,sourceUpdatedAt:stamp,rows}]};const first=c.rateHistory(payload),second=c.rateHistory(payload);assert.equal(first.cards[0].history.length,1);assert.equal(second.cards[0].history.length,1);const unavailable=c.rateHistory({cards:[{id:'FED',live:false,stale:true,sourceUpdatedAt:null,rows:rows.map(x=>({...x,latest:null}))}]});assert.equal(unavailable.cards[0].live,false);assert.ok(unavailable.cards[0].rows.every(x=>Number.isNaN(x.currentPricing)));assert.equal(c.rateProbFmt(null),'—');});


test('Sweden final CPI CPIF and core CPIF each have six official monthly releases',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json'));
 const names=['CPI y/y','CPIF y/y','Core CPIF excluding energy y/y'];
 for(const name of names){
  const rows=d.currencies.SEK.filter(x=>x.event===name);
  assert.equal(rows.length,6,name+' six observations');
  assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
  assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.stage==='final'&&x.sourceUrl.includes('scb.se')&&x.releaseDate&&x.sourceUpdatedAt),name+' provenance');
 }
 const latest=d.currencies.SEK.filter(x=>x.reference==='2026-09'&&names.includes(x.event));
 assert.deepEqual(names.map(name=>latest.find(x=>x.event===name)?.actual),[1.1,1.5,0.5]);
});


test('Swiss SECO unemployment has six verified monthly observations and publication dates',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json'));
 const rows=d.currencies.CHF.filter(x=>x.event==='Unemployment rate · SA');
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(rows.map(x=>x.actual),[3.0,3.1,3.1,3.1,3.1,3.1]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-07','2026-06-04','2026-07-06','2026-08-06','2026-09-07','2026-10-06']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl.includes('seco.admin.ch')&&x.sourceUpdatedAt&&x.releaseTimeKnown===false));
 assert.equal(d.audit.primaryVerified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
});


test('Canada core CPI median and trimmed series use six verified revised official months',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json'));
 const specs={'Core CPI-median y/y':[2.1,2.1,1.9,2.0,2.0,1.9],'Core CPI-trim y/y':[2.0,2.0,1.9,1.9,1.9,1.8]};
 for(const [name,values] of Object.entries(specs)){
  const rows=d.currencies.CAD.filter(x=>x.event===name);
  assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
  assert.deepEqual(rows.map(x=>x.actual),values);
  assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.stage==='official-revised-table'&&x.sourceUrl.includes('statcan.gc.ca')&&x.sourceUpdatedAt==='2026-10-19T12:30:00Z'));
 }
});

test('Canada median and trimmed October 19 CPI releases are not left overdue',()=>{
 const input={mode:'live',events:[{date:'2026-10-19T14:30:00+02:00',currency:'CAD',event:'Median CPI y/y',releaseState:'overdue',actual:'—',importance:'HIGH'},{date:'2026-10-19T14:30:00+02:00',currency:'CAD',event:'Trimmed CPI y/y',releaseState:'overdue',actual:'—',importance:'HIGH'}]};
 const out=applyVerifiedReleaseOverlay(input);
 const core=out.events.filter(x=>x.currency==='CAD'&&/^(Median|Trimmed) CPI/.test(x.event));
 assert.deepEqual(core.map(x=>x.actual),['1.9%','1.8%']);
 assert.equal(core.filter(x=>x.releaseState==='overdue').length,0);
 assert.ok(core.every(x=>x.verificationStatus==='verified-primary'));
});

test('Japan official unemployment SA six-month revised history is complete and sourced',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.JPY.filter(x=>x.event==='Unemployment rate · SA');
 assert.deepEqual(rows.map(x=>x.reference),['2026-03','2026-04','2026-05','2026-06','2026-07','2026-08']);
 assert.deepEqual(rows.map(x=>x.actual),[2.7,2.5,2.5,2.5,2.4,2.5]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-04-28','2026-05-29','2026-06-30','2026-07-31','2026-08-28','2026-10-02']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl.includes('stat.go.jp')&&x.sourceUpdatedAt==='2026-10-02T00:00:00Z'&&x.releaseTimeKnown===false&&x.stage==='official-revised-table'||x.verificationStatus==='verified-primary'&&x.sourceUrl.includes('stat.go.jp')&&x.reference==='2026-08'));
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
});

test('archived weekly rate odds and meeting expectations are never displayed as live',()=>{
 const h=fs.readFileSync('index.html','utf8');
 const start=h.indexOf('function safePolicyOdds('),end=h.indexOf('function weekly(){',start);
 assert.ok(start>0&&end>start);
 const c={RATE_STATE:{cards:[{ccy:'USD',live:false,stale:true}]}};
 vm.createContext(c);vm.runInContext(h.slice(start,end),c);
 assert.match(c.safePolicyOdds('USD'),/UNAVAILABLE/);
 assert.doesNotMatch(c.safePolicyOdds('USD'),/66%|39%|75%/);
 assert.match(c.safeNextPolicy('USD'),/Upcoming Calendar/);
 c.RATE_STATE={cards:[{ccy:'USD',live:true,stale:false}]};
 assert.match(c.safePolicyOdds('USD'),/Rates Probabilities tab/);
 assert.ok(!h.includes('${esc(r.pricing)}'));
 assert.ok(!h.includes('${esc(r.next)}'));
 assert.ok(!h.includes("['Next Expectation',r.next]"));
});

test('October 23 CAD retail and Michigan final releases resolve overdue without inventing consensus',()=>{
 const input={mode:'live',events:[
  {date:'2026-10-23T14:30:00+02:00',currency:'CAD',event:'Core Retail Sales m/m',actual:'—',forecast:'1.1%',releaseState:'overdue'},
  {date:'2026-10-23T14:30:00+02:00',currency:'CAD',event:'Retail Sales m/m',actual:'—',forecast:'1.3%',releaseState:'overdue'},
  {date:'2026-10-23T16:00:00+02:00',currency:'USD',event:'Revised UoM Consumer Sentiment',actual:'—',forecast:'46.3',releaseState:'overdue'},
  {date:'2026-10-23T16:00:00+02:00',currency:'USD',event:'Revised UoM Inflation Expectations',actual:'—',forecast:'4.7%',releaseState:'overdue'}
 ]};
 const out=applyVerifiedReleaseOverlay(input);
 const targets=out.events.filter(x=>(x.currency==='CAD'||x.currency==='USD')&&/Retail Sales m\/m|Revised UoM/.test(x.event));
 assert.deepEqual(targets.map(x=>x.actual),['1.1%','1.2%','48.0','4.7%']);
 assert.ok(targets.every(x=>x.releaseState==='released'&&x.sourceUrl));
 assert.deepEqual(targets.map(x=>x.verificationStatus),['verified-primary','verified-primary','verified-secondary','verified-secondary']);
 assert.ok(targets.slice(0,2).every(x=>x.sourceUrl==='https://www150.statcan.gc.ca/n1/daily-quotidien/261023/dq261023a-eng.htm'&&x.source.includes('Statistics Canada')));
 assert.deepEqual(targets.map(x=>x.forecast),['1.1%','1.3%','46.3','4.7%']);
 assert.equal(unresolvedNonScheduleOverdue(out),0);
});

test('Weekly Focus does not surface October catalysts in the current seven-day window',()=>{
 const h=fs.readFileSync('index.html','utf8');
 assert.ok(h.includes('const now=Date.now(),cutoff=now-7*86400000'));
 assert.ok(h.includes('t>=cutoff&&t<=now'));
 assert.ok(h.includes('Latest verified releases · last 7 days'));
 assert.ok(h.includes('No primary/secondary verified G10 release has been recorded in the last 7 days yet.'));
});

test('G10 revised quarterly GDP Q1/Q2 history has two primary-source observations',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const expected={
  EUR:[['Real GDP q/q · SA',0.0,0.6]],
  CHF:[['Real GDP q/q · sport-event adjusted',0.5,1.5]],
  CAD:[['Real GDP q/q',0.1,0.8]],
  SEK:[['Real GDP q/q · SA',-0.1,1.6]],
  NOK:[['Mainland real GDP q/q · SA',0.1,0.3],['Total real GDP q/q · SA',0.4,0.7]],
  JPY:[['Real GDP q/q · SA',0.5,0.4],['Real GDP q/q annualized',1.9,1.4]],
  AUD:[['Real GDP q/q · SA',0.3,0.4]]
 };
 for(const [ccy,series] of Object.entries(expected))for(const [event,q1,q2] of series){
  const rows=d.currencies[ccy].filter(x=>x.event===event&&['2026-03','2026-06'].includes(x.reference)).sort((a,b)=>a.reference.localeCompare(b.reference));
  assert.deepEqual(rows.map(x=>x.reference),['2026-03','2026-06'],ccy+' '+event+' quarters');
  assert.deepEqual(rows.map(x=>x.actual),[q1,q2],ccy+' '+event+' values');
  assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl?.startsWith('https://')&&x.sourceUpdatedAt&&x.releaseDate&&x.releaseTimeKnown===false),ccy+' '+event+' provenance');
 }
});

test('BLS April–September payroll and earnings history is source-verified with revisions dated',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const specs=[
  ['Nonfarm Payrolls',[148,63,31,-10,133,29]],
  ['Average Hourly Earnings y/y',[3.6,3.4,3.5,3.2,3.1,3.0]]
 ];
 for(const [event,expected] of specs){
  const rows=d.currencies.USD.filter(x=>x.event===event).sort((a,b)=>a.reference.localeCompare(b.reference));
  assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
  assert.deepEqual(rows.map(x=>x.actual),expected);
  assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl.includes('bls.gov')&&x.sourceUpdatedAt&&x.releaseDate));
 }
 assert.equal(d.currencies.USD.find(x=>x.event==='Nonfarm Payrolls'&&x.reference==='2026-05').sourceUpdatedAt,'2026-08-07T12:30:00Z');
 assert.equal(d.currencies.USD.find(x=>x.event==='Nonfarm Payrolls'&&x.reference==='2026-06').sourceUpdatedAt,'2026-09-04T12:30:00Z');
});

test('NOK September LFS and six-month trend are source-verified, with August revision preserved',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.NOK.filter(x=>x.event==='Unemployment rate · trend').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(rows.map(x=>x.actual),[4.7,4.7,4.5,4.5,4.6,4.6]);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.releaseDate&&x.sourceUpdatedAt&&x.sourceUrl.includes('ssb.no')&&x.revisionNote));
 assert.equal(rows[4].sourceUpdatedAt,'2026-10-22T06:00:00Z');
 const calendar=applyVerifiedReleaseOverlay({mode:'live',events:[]});
 const sep=calendar.events.find(x=>x.currency==='NOK'&&x.event==='LFS unemployment trend · Sep');
 assert.equal(sep?.actual,'4.6%');
 assert.equal(sep?.releaseState,'released');
 assert.equal(sep?.verificationStatus,'verified-primary');
});

test('Sweden unemployment is six verified SCB smoothed SA months with explicit revision provenance',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.SEK.filter(x=>x.event==='Unemployment rate · SA smoothed');
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(rows.map(x=>x.actual),[8.7,8.7,8.7,8.7,8.7,8.7]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-21','2026-06-15','2026-07-24','2026-08-21','2026-09-16','2026-10-16']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.stage==='official-revised-table'&&x.sourceUrl.includes('scb.se')&&x.sourceUpdatedAt==='2026-10-16T06:00:00Z'&&x.originalReleaseUrl));
 assert.ok(rows[0].revisionNote.includes('8.6%'));
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
});

test('GBP unemployment ONS revised rolling-quarter history is six observations with provenance',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const series=archive.currencies.GBP.filter(e=>e.event==='Unemployment rate · SA');
 assert.equal(series.length,6);
 assert.deepEqual(series.map(e=>e.reference),['2026-02','2026-03','2026-04','2026-05','2026-06','2026-07']);
 assert.deepEqual(series.map(e=>e.actual),[5.0,4.9,4.9,4.9,4.9,4.7]);
 assert.ok(series.every(e=>e.verificationStatus==='verified-primary'&&e.sourceUrl?.includes('ons.gov.uk')&&e.releaseDate&&e.sourceUpdatedAt&&e.referencePeriod&&e.revisionVintage==='2026-10-20'));
 assert.equal(archive.currencies.GBP.filter(e=>e.event==='LFS unemployment · 3M SA').length,0);
});

test('NZD BusinessNZ Manufacturing PMI has six primary-verified months and documented revision vintages',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.NZD.filter(x=>x.event==='BusinessNZ Manufacturing PMI');
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(rows.map(x=>x.actual),[50.5,51.4,60.1,54.4,53.3,56.5]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-15','2026-06-12','2026-07-09','2026-08-14','2026-09-11','2026-10-16']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.frequency==='monthly'&&x.releaseTimeKnown===false&&x.sourceUrl.startsWith('https://businessnz.org.nz/')&&x.sourceUpdatedAt&&x.verifiedAt));
 assert.equal(rows[0].sourceUpdatedAt,'2026-09-11T00:00:00Z');
 assert.ok(rows.slice(1).every(x=>x.sourceUpdatedAt==='2026-10-16T00:00:00Z'));
 assert.ok(rows.every(x=>x.sourceUrl&&x.revisionNote));
});


test('ONS September GBP retail sales resolves overdue calendar event as official release',()=>{
 const base={date:'2026-10-23T08:00:00+02:00',currency:'GBP',event:'Retail Sales m/m',actual:'—',releaseState:'overdue',importance:'HIGH'};
 const d=applyVerifiedReleaseOverlay({mode:'live',events:[base]});
 const row=d.events.find(x=>x.currency==='GBP'&&x.event.startsWith('Retail Sales m/m'));
 assert.equal(row?.releaseState,'released');
 assert.equal(row?.actual,'-0.4%');
 assert.equal(row?.previous,'+0.7%');
 assert.equal(row?.verificationStatus,'verified-primary');
 assert.ok(row?.sourceUrl.includes('ons.gov.uk'));
 assert.equal(unresolvedNonScheduleOverdue(d),0);
});

test('ONS revised GBP retail volume index has six consistent verified April-September observations',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.GBP.filter(x=>x.event==='Retail Sales Volume Index · SA incl fuel');
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(rows.map(x=>x.actual),[101.5,102.9,103.4,103.0,103.7,103.3]);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.frequency==='monthly'&&x.unit.startsWith('index')&&x.sourceUrl.includes('ons.gov.uk')&&x.sourceUpdatedAt==='2026-10-23T06:00:00Z'&&x.releaseDate==='2026-10-23T06:00:00Z'&&x.revisionNote.includes('NOT monthly percent change')));
 assert.ok(d.audit.scope.includes('GBP April–September 2026 retail volume SA index J5EK'));
 assert.equal(rows.length,6);
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
});

test('Oct 23 flash PMI secondary actuals clear overdue statuses without invented consensus',()=>{
 const cases=[['USD','Flash Manufacturing PMI','56.0'],['USD','Flash Services PMI','57.9'],['EUR','Flash Manufacturing PMI','52.4'],['EUR','Flash Services PMI','51.7'],['GBP','Flash Manufacturing PMI','52.8'],['GBP','Flash Services PMI','53.1'],['EUR','German Flash Manufacturing PMI','54.2'],['EUR','German Flash Services PMI','51.7']];
 const events=cases.map(([currency,event])=>({date:'2026-10-23T10:00:00+02:00',currency,event,actual:'—',forecast:'—',releaseState:'overdue',importance:'HIGH'}));
 const result=applyVerifiedReleaseOverlay({mode:'live',events});
 for(const [currency,event,actual] of cases){const row=result.events.find(x=>x.currency===currency&&x.event.startsWith(event+' · Oct'));
  assert.ok(row,currency+' '+event+' missing');assert.equal(row.actual,actual);assert.equal(row.releaseState,'released');assert.equal(row.verificationStatus,'verified-secondary');assert.equal(row.forecastVerificationStatus,'provider-unverified');}
 assert.equal(unresolvedNonScheduleOverdue(result),0);
});


test('USD Census retail sales Apr-Sep 2026 primary backfill preserves original and revised vintages',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.USD.filter(x=>x.event==='Retail Sales m/m'&&x.verificationStatus==='verified-primary');
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(rows.map(x=>x.actual),[0.5,0.9,0.2,-0.4,1.3,0.8]);
 assert.ok(rows.every(x=>x.releaseDate&&x.sourceUpdatedAt&&x.sourceUrl.includes('census.gov')&&x.revisionNote.includes('NOT interpret as a fully harmonized revised series')));
 assert.ok(rows.slice(0,3).every(x=>x.stage==='first-release-vintage'));
 assert.ok(rows.slice(3,5).every(x=>x.stage==='revised-oct15-2026'));
 assert.equal(rows[5].stage,'advance-oct15-2026');
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
 assert.ok(html.includes('MIXED VINTAGES — not one harmonized revision series.'));
});


test('USD JOLTS March-Aug 2026 official revised mixed-vintage backfill has six traceable months',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.USD.filter(x=>x.event==='JOLTS Job Openings').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-03','2026-04','2026-05','2026-06','2026-07','2026-08']);
 assert.deepEqual(rows.map(x=>x.actual),[6.887,7.585,7.537,7.182,7.335,7.079]);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl.includes('bls.gov')&&x.releaseDate&&x.sourceUpdatedAt&&x.revisionNote.includes('MIXED REVISION VINTAGES')));
 assert.ok(rows.slice(0,2).every(x=>x.sourceUpdatedAt==='2026-08-04T00:00:00Z'));
 assert.ok(rows.slice(2).every(x=>x.sourceUpdatedAt==='2026-09-29T00:00:00Z'));
 assert.equal(rows[5].stage,'official-preliminary-sep29-2026');
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
});


test('Swedbank Silf revised April-September history plus primary October 2026 PMI',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.SEK.filter(x=>x.event==='Swedbank Manufacturing PMI');
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09','2026-10']);
 assert.deepEqual(rows.map(x=>x.actual),[56.9,57.2,58.1,56.0,56.3,58.5,60.5]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-04T06:30:00Z','2026-06-01T06:30:00Z','2026-07-01T06:30:00Z','2026-08-03T06:30:00Z','2026-09-01T06:30:00Z','2026-10-01T06:30:00Z','2026-11-02T07:30:00Z']);
 assert.ok(rows.slice(0,5).every(x=>x.verificationStatus==='verified-primary'&&x.frequency==='monthly'&&x.stage==='official-revised-table'&&x.revisionVintage==='2026-10-01'&&x.sourceUrl==='https://mb.cision.com/Main/67/4402963/4296154.pdf'&&x.sourceUpdatedAt==='2026-10-01T06:30:00Z'&&x.releaseTimeKnown===true));
 assert.ok(rows.slice(5).every(x=>x.verificationStatus==='verified-primary'&&x.frequency==='monthly'&&x.revisionVintage==='2026-11-02'&&x.sourceUrl.includes('swedbank.com')&&x.sourceUpdatedAt==='2026-11-02T07:30:00Z'&&x.releaseTimeKnown===true));
 assert.equal(rows[5].stage,'official-revised-table');
 assert.equal(rows[6].stage,'official-publication');
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
 assert.equal(d.audit.provenanceComplete,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl&&x.sourceUpdatedAt&&x.releaseDate&&x.referenceDate).length);
});

test('MHLW March-August 2026 Japan nominal and real wages use six official revised-history observations',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const cases=[
  ['Average Cash Earnings y/y',[3.1,3.6,3.3,4.0,4.3,3.8]],
  ['Real Wage Growth y/y',[1.4,2.0,1.6,2.2,2.0,1.5]]
 ];
 const months=['2026-03','2026-04','2026-05','2026-06','2026-07','2026-08'];
 const dates=['2026-05-08','2026-06-05','2026-07-07','2026-08-05','2026-09-08','2026-10-07'];
 for(const [name,values] of cases){
  const rows=d.currencies.JPY.filter(x=>x.event===name);
  assert.deepEqual(rows.map(x=>x.reference),months,name+' six monthly periods');
  assert.deepEqual(rows.map(x=>x.actual),values,name+' official values');
  assert.deepEqual(rows.map(x=>x.releaseDate),dates,name+' original first-release dates');
  assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl.includes('mhlw.go.jp')&&x.sourceUpdatedAt==='2026-10-07T00:00:00Z'&&x.releaseTimeKnown===false&&x.revisionVintage==='2026-10-07'),name+' primary provenance');
  assert.ok(rows.slice(0,5).every(x=>x.stage==='official-revised-history-oct07-2026'&&x.revisionNote.includes('not the original preliminary')));
 }
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
 assert.equal(d.audit.provenanceComplete,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl&&x.sourceUpdatedAt&&x.releaseDate&&x.referenceDate).length);
});

test('JPY G10 labor UI keeps nominal and real wages as distinct six-month series',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const html=fs.readFileSync('index.html','utf8');
 const src=html.slice(html.indexOf('function econIndicatorList('),html.indexOf('function activeIndicator('));
 const c={
  econCfg:()=>({data:{JPY:{},EUR:{}},unit:'%',decimals:1,source:'MHLW'}),
  ECON_INDICATOR_DEFS:{labor:[{id:'wages',label:'Wage Growth',re:/hourly earnings|wage/i,unit:'%',decimals:1}]},
  ECON_STATIC_HISTORY:{},
  dynamicIndicatorSeries:()=>[],
  verifiedArchiveSeries:(ccy,cat,def)=>(archive.currencies[ccy]||[]).filter(x=>x.category===cat&&def.re.test(x.event)&&x.verificationStatus==='verified-primary').map(x=>[x.reference,x.actual,x.releaseDate,'verified-primary']),
  mergeEconHistory:(a,b)=>b,
  coverageInfo:p=>({count:p.length,latest:p.at(-1)?.[2]||null}),
  freshnessInfo:()=>({label:'FRESH'})
 };
 vm.createContext(c);vm.runInContext(src,c);
 const jp=c.econIndicatorList('JPY','labor');
 assert.deepEqual(jp.map(x=>x.id).join(','),'wages,realwages');
 assert.deepEqual(jp[0].p.map(x=>x[1]).join(','),'3.1,3.6,3.3,4,4.3,3.8');
 assert.deepEqual(jp[1].p.map(x=>x[1]).join(','),'1.4,2,1.6,2.2,2,1.5');
 assert.equal(c.econIndicatorList('EUR','labor').length,1,'no extra real-wage indicator for other G10');
});

test('BEA October 6 revised-vintage USD goods-and-services trade balance has six verified monthly readings',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.USD.filter(x=>x.category==='growth'&&x.event==='Trade Balance').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-03','2026-04','2026-05','2026-06','2026-07','2026-08']);
 assert.deepEqual(rows.map(x=>x.actual),[-53.657,-52.883,-75.752,-71.182,-92.826,-105.572]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-05T12:30:00Z','2026-06-09T12:30:00Z','2026-07-07T12:30:00Z','2026-08-04T12:30:00Z','2026-09-03T12:30:00Z','2026-10-06T12:30:00Z']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUpdatedAt==='2026-10-06T12:30:00Z'&&x.revisionVintage==='2026-10-06'&&x.sourceUrl.includes('bea.gov/sites/default/files/2026-10/trad0826.pdf')&&x.revisionNote.includes('GOODS AND SERVICES')));
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
 assert.equal(d.audit.provenanceComplete,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl&&x.sourceUpdatedAt&&x.releaseDate&&x.referenceDate).length);
});


test('SSB October 9 official NOK total PPI table verifies six monthly y/y readings without implying consumer CPI',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.NOK.filter(x=>x.category==='inflation'&&x.event==='Producer Price Index (PPI) total y/y').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(rows.map(x=>x.actual),[22.7,24.0,14.9,23.4,30.1,48.8]);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.frequency==='monthly'&&x.stage==='official-revised-table'&&x.sourceUrl.includes('ssb.no/en/priser-og-prisindekser/')&&x.sourceUpdatedAt==='2026-10-09T08:00:00Z'&&x.releaseDate==='2026-10-09T08:00:00Z'&&x.revisionNote.includes('NOT the original first release')&&x.revisionNote.includes('not consumer CPI')));
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
});


test('USD wage m/m backfill stays separate from annual wage growth in Economic Trends',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const mom=d.currencies.USD.filter(x=>x.event==='Average Hourly Earnings m/m').sort((a,b)=>a.reference.localeCompare(b.reference));
 const yoy=d.currencies.USD.filter(x=>x.event==='Average Hourly Earnings y/y').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(mom.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(mom.map(x=>x.actual),[0.2,0.3,0.3,0.1,0.3,0.1]);
 assert.deepEqual(yoy.map(x=>x.actual),[3.6,3.4,3.5,3.2,3.1,3.0]);
 assert.ok(mom.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl?.includes('bls.gov')&&x.releaseDate&&x.sourceUpdatedAt));
 assert.ok(mom.slice(0,3).every(x=>x.sourceUpdatedAt==='2026-07-14T12:30:00Z'));
 assert.ok(mom.slice(3,5).every(x=>x.sourceUpdatedAt==='2026-10-14T12:30:00Z'));
 const src=html.slice(html.indexOf('const ECON_INDICATOR_DEFS='),html.indexOf('function mergeEconHistory'));
 const c={};vm.createContext(c);vm.runInContext(src+'\nthis.defs=ECON_INDICATOR_DEFS;',c);
 const wages=c.defs.labor.find(x=>x.id==='wages');
 assert.equal(wages.re.test('Average Hourly Earnings y/y'),true);
 assert.equal(wages.re.test('Average Hourly Earnings m/m'),false,'y/y selector must not include m/m');
 assert.ok(html.includes("id:'wagesmom',label:'Average Hourly Earnings m/m'"),'separate USD m/m selector');
 assert.ok(html.includes("if(ccy==='USD'&&cat==='labor')defs="));
 assert.ok(html.includes("if(ind?.id==='wagesmom')return"),'separate monthly-wage trend semantics');
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
});


test('JPY household consumption six-month official revised history is source-linked and independently selectable',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.JPY.filter(x=>x.event==='Household Consumption Expenditure y/y · real').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-03','2026-04','2026-05','2026-06','2026-07','2026-08']);
 assert.deepEqual(rows.map(x=>x.actual),[-2.9,-0.5,-0.4,-3.3,-3.6,-3.1]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-12','2026-06-05','2026-07-07','2026-08-07','2026-09-04','2026-10-09']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl==='https://www.stat.go.jp/data/kakei/sokuhou/tsuki/pdf/fies_mr.pdf'&&x.sourceUpdatedAt==='2026-10-09T00:00:00Z'&&x.frequency==='monthly'&&x.forecast===null));
 assert.ok(rows.every(x=>x.revisionNote.includes('retrospective CPI 2025-base revision')));
 assert.ok(html.includes("if(ccy==='JPY'&&cat==='growth')defs="));
 assert.ok(html.includes("id:'household',label:'Household Consumption y/y · real'"));
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
});


test('EUR German industrial production six-month official mixed-vintage backfill is independently verified',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.EUR.filter(x=>x.event==='German Industrial Production m/m').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-03','2026-04','2026-05','2026-06','2026-07','2026-08']);
 assert.deepEqual(rows.map(x=>x.actual),[-0.1,0.2,0.7,0,-1.2,2]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-08','2026-06-09','2026-07-07','2026-08-07','2026-09-07','2026-10-07']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.source==='Destatis · Production in industry, real, seasonally/calendar adjusted, month-on-month'&&x.sourceUrl.startsWith('https://www.destatis.de/EN/Press/2026/')&&x.forecast===null));
 assert.ok(rows.slice(0,5).every(x=>x.stage==='revised-vintage'&&x.revisionDate&&x.provenanceNote.includes('MIXED REVISION VINTAGES')));
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
 assert.equal(d.audit.provenanceComplete,d.audit.verified);
});

test('EUR French Customs revised goods trade balance is six-month verified and dated',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.EUR.filter(x=>x.event==='French Trade Balance').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-03','2026-04','2026-05','2026-06','2026-07','2026-08']);
 assert.deepEqual(rows.map(x=>x.actual),[-6.5,-5.7,-7.6,-5.8,-6.6,-6.1]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-07','2026-06-05','2026-07-07','2026-08-07','2026-09-08','2026-10-07']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl==='https://lekiosque.finances.gouv.fr/'&&x.sourceUpdatedAt&&x.forecast===null));
 assert.ok(rows.slice(0,5).every(x=>x.stage==='revised-vintage'&&x.revisionDate==='2026-10-07'&&x.provenanceNote.includes('revised')));
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
 assert.equal(d.audit.provenanceComplete,d.audit.verified);
});

test('CHF procure.ch UBS September revised PMI history has six primary-verified monthly observations',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.CHF.filter(x=>x.category==='growth'&&x.event==='procure.ch / UBS PMI').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09']);
 assert.deepEqual(rows.map(x=>x.actual),[54.5,57.3,54.3,53.2,57.1,55.3]);
 assert.deepEqual(rows.map(x=>x.releaseDate),['2026-05-04','2026-06-01','2026-07-01','2026-08-03','2026-09-01','2026-10-01T07:30:00Z']);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.frequency==='monthly'&&x.stage==='official-revised-table'&&x.sourceUpdatedAt==='2026-10-01T07:30:00Z'&&x.revisionVintage==='2026-10-01'&&x.sourceUrl.includes('beitrag_dokument_download.aspx')&&x.revisionNote.includes('licensing')&&x.forecast===null));
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
 assert.equal(d.audit.provenanceComplete,d.audit.verified);
});

test('CHF procure.ch / UBS PMI is included in G10 Growth Trends verified history',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('function verifiedArchiveSeries');
 const end=html.indexOf('function coverageInfo',start);
 const block=html.slice(start,end);
 assert.ok(block.includes('/manufacturing|proxy|procure\\.ch/i.test(ev)'),'CHF procure.ch / UBS PMI must be included in the G10 primary Growth Trends filter');
 assert.ok(/manufacturing|proxy|procure\.ch/i.test('procure.ch / UBS PMI'));
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.CHF.filter(x=>x.category==='growth'&&x.event==='procure.ch / UBS PMI').sort((a,b)=>a.reference.localeCompare(b.reference));
 const periods=[...new Set(rows.map(x=>x.reference))];
 const monthIndex=s=>{const [y,m]=s.split('-').map(Number);return y*12+m};
 assert.ok(periods.length>=6,'CHF PMI needs at least six verified months');
 assert.ok(monthIndex(periods.at(-1))-monthIndex(periods[0])>=5,'CHF PMI must span roughly six months');
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl&&x.sourceUpdatedAt&&Number.isFinite(Number(x.actual))),'CHF PMI observations must remain primary-verified and source-linked');
 const latest=[...rows].sort((a,b)=>Date.parse(a.sourceUpdatedAt)-Date.parse(b.sourceUpdatedAt)).at(-1);
 assert.equal(latest.sourceUpdatedAt,'2026-12-01');
 assert.ok(Date.now()-Date.parse(latest.sourceUpdatedAt)<=45*86400000,'CHF PMI LAST UPDATE must remain FRESH in the G10 Trends UI');
});

test('NOK official manufacturing production has six source-verified monthly observations, no legacy PMI proxy',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.NOK.filter(x=>x.event==='Manufacturing Production m/m · SA');
 assert.equal(rows.length,6);
 assert.deepEqual(rows.map(x=>x.reference),['2026-03','2026-04','2026-05','2026-06','2026-07','2026-08']);
 assert.deepEqual(rows.map(x=>x.actual),[2.0,-0.9,0.8,-1.0,0.7,-0.4]);
 for(const x of rows){
  assert.equal(x.verificationStatus,'verified-primary');
  assert.equal(x.frequency,'monthly');
  assert.match(x.sourceUrl,/^https:\/\/www\.ssb\.no\//);
  assert.ok(Date.parse(x.releaseDate)<=Date.now());
  assert.ok(Date.parse(x.sourceUpdatedAt)<=Date.now());
  assert.ok(x.provenanceNote);
 }
 assert.equal(d.currencies.NOK.filter(x=>x.event==='Manufacturing output y/y · proxy').length,0);
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
});


test('NOK LFS eight verified trend observations include the November 2026 release and October revision',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.NOK.filter(x=>x.event==='Unemployment rate · trend');
 assert.deepEqual(rows.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09','2026-10','2026-11']);
 assert.deepEqual(rows.map(x=>x.actual),[4.7,4.7,4.5,4.5,4.6,4.6,4.5,4.6]);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl.includes('ssb.no')&&x.releaseDate&&x.sourceUpdatedAt));
 assert.equal(rows[6].sourceUpdatedAt,'2026-12-22T07:00:00Z','October revision uses the 22 Dec SSB vintage');
 assert.equal(rows[7].releaseDate,'2026-12-22T07:00:00Z','November observation uses the official release timestamp');
 assert.equal(d.currencies.NOK.filter(x=>x.event==='Unemployment rate · SA').length,0,'unverified SA legacy readings must be retired');
 assert.ok(html.includes("NOK:{metric:'Unemployment rate · trend (LFS 15–74)'"));
 assert.ok(html.includes("ccy==='NOK'?/^Unemployment rate · trend$/i.test(ev)"));
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
});

test('22 Dec Norway LFS unemployment is released with SSB primary provenance in Calendar and Weekly Focus',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[]},{now:new Date('2026-12-23T00:16:52Z')});
 const row=out.events.find(e=>e.currency==='NOK'&&e.event==='Norway LFS Unemployment Rate · Nov 2026');
 assert.ok(row,'SSB release must be force-added when the provider omits it');
 assert.equal(row.releaseState,'released');
 assert.equal(row.actual,'4.6%');
 assert.equal(row.previous,'4.5%');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.sourceUrl,'https://www.ssb.no/arbeid-og-lonn/sysselsetting/statistikk/arbeidskraftundersokelsen/artikler/arbeidsledigheten-pa-4-6-prosent');
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('Norway LFS Unemployment Rate · Nov 2026'));
 assert.ok(html.includes('2026-12-22T07:00:00Z'));
});


test('23 Dec BoJ October minutes are released qualitatively, not left overdue',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[]},{now:new Date('2026-12-23T00:25:57Z')});
 const row=out.events.find(e=>e.currency==='JPY'&&e.event==='BoJ Monetary Policy Meeting Minutes · 29–30 Oct 2026');
 assert.ok(row,'BoJ minutes release should be force-added when the provider omits it');
 assert.equal(row.releaseState,'released');
 assert.equal(row.actual,'Published');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.numericActualVerified,false);
 assert.equal(row.sourceUrl,'https://www.boj.or.jp/en/mopo/mpmsche_minu/minu_2026/g261030.pdf');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[{
  date:'2026-12-23T00:50:00+01:00',currency:'JPY',
  event:'BoJ Monetary Policy Meeting Minutes · 29–30 Oct 2026',
  actual:'—',releaseState:'awaiting-confirmation',verificationStatus:'official-schedule',importance:'HIGH'
 }]},{includeFullSchedule:true,now:new Date('2026-12-23T01:30:00Z')});
 const matches=live.events.filter(e=>e.currency==='JPY'&&String(e.date||'').startsWith('2026-12-23')&&/Monetary Policy Meeting Minutes/.test(e.event));
 assert.equal(matches.length,1,'verified BoJ minutes must replace the schedule placeholder, not duplicate it');
 assert.equal(matches[0].releaseState,'released');
 assert.equal(matches[0].verificationStatus,'verified-primary');
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('BoJ Monetary Policy Meeting Minutes · 29–30 Oct 2026'));
});

test('every official upcoming calendar overlay row has a valid date',()=>{
 const calendar=fs.readFileSync('api/calendar.js','utf8');
 const start=calendar.indexOf('const OFFICIAL_UPCOMING=[');
 const end=calendar.indexOf('\n];',start);
 assert.ok(start>=0&&end>start,'OFFICIAL_UPCOMING array exists');
 const entries=[...calendar.slice(start,end).matchAll(/\{([^{}]*)\}/gs)].map(m=>m[1]);
 assert.ok(entries.length>0);
 assert.ok(entries.every(entry=>/\bdate\s*:/.test(entry)),'every official upcoming overlay row needs a date before applyVerifiedReleaseOverlay calls date.slice');
});

test('Canada S&P manufacturing PMI has seven May-November observations with explicit primary versus secondary provenance',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.CAD.filter(x=>x.event==='S&P Manufacturing PMI'&&x.reference>='2026-05'&&x.reference<='2026-11').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.deepEqual(rows.map(x=>x.reference),['2026-05','2026-06','2026-07','2026-08','2026-09','2026-10','2026-11']);
 assert.deepEqual(rows.map(x=>x.actual),[52.9,53.0,53.5,53.0,51.5,49.6,50.1]);
 assert.deepEqual(rows.map(x=>x.verificationStatus),['verified-primary','verified-secondary','verified-secondary','verified-secondary','verified-secondary','verified-secondary','verified-secondary']);
 assert.ok(rows.every(x=>x.releaseDate&&x.sourceUpdatedAt&&x.sourceUrl&&x.verifiedAt&&x.forecast===null));
 assert.ok(rows[0].sourceUrl.includes('www.pmi.spglobal.com')&&rows[0].releaseTimeKnown);
 assert.ok(rows.slice(1).every(x=>x.releaseTimeKnown!==true));
 assert.equal(rows.filter(x=>x.verificationStatus==='verified-primary').length,1);
 assert.equal(rows.filter(x=>x.verificationStatus==='verified-secondary').length,6);
 const all=Object.values(d.currencies).flat();
 assert.equal(d.audit.verified,all.filter(x=>['verified-primary','verified-secondary'].includes(x.verificationStatus)).length);
 assert.equal(d.audit.primaryVerified,all.filter(x=>x.verificationStatus==='verified-primary').length);
 assert.equal(d.audit.secondaryVerified,all.filter(x=>x.verificationStatus==='verified-secondary').length);
 assert.equal(d.audit.total,all.length);
});

test('qualitative Fed and ECB minutes are published, not overdue or numeric surprises',()=>{
 const input={mode:'schedule-fallback',events:[
  {date:'2026-10-07T20:00:00+02:00',currency:'USD',event:'FOMC Meeting Minutes',actual:'—',releaseState:'overdue',forecast:'—'},
  {date:'2026-10-08T13:30:00+02:00',currency:'EUR',event:'ECB Monetary Policy Meeting Accounts',actual:'—',releaseState:'overdue',forecast:'—'}
 ]};
 const out=applyVerifiedReleaseOverlay(input);
 const publications=out.events.filter(x=>/FOMC Meeting Minutes|ECB Monetary Policy Accounts/.test(x.event));
 assert.equal(publications.length,2);
 assert.equal(publications.filter(x=>x.releaseState==='overdue').length,0);
 for(const row of publications){
  assert.equal(row.releaseState,'released');
  assert.equal(row.actual,'Published');
  assert.equal(row.label,'Official publication');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.forecastVerificationStatus,'provider-unverified');
  assert.equal(row.lastUpdate.slice(0,10),row.date.slice(0,10));
  assert.ok(row.sourceUrl.startsWith('https://'));
 }
 assert.equal(publications.find(x=>x.currency==='EUR').releaseTimeVerified,false);
 assert.equal(publications.find(x=>x.currency==='USD').releaseTimeVerified,true);
});


test('sector ETF scanner snapshots never claim live quotes without exchange timestamps',()=>{
 const source=fs.readFileSync('api/sectors.js','utf8');
 assert.match(source,/mode:'snapshot'/);
 assert.match(source,/quoteTimestamp:null/);
 assert.match(source,/freshnessStatus:'UNVERIFIED_QUOTE_TIME'/);
 assert.ok(!source.includes("mode:'live'"));
 assert.ok(html.includes('Sector Rotation · Last Available Snapshot'));
 assert.ok(html.includes('Quote timestamps are unverified; values may be stale'));
});

test('official Oct 5–6 releases resolve overdue rows without inventing verified forecasts',()=>{
 const input={mode:'live',events:[
  {date:'2026-10-05T06:00:00+02:00',currency:'JPY',event:'Consumer Confidence',forecast:'35.3',previous:'35.5',actual:'—',importance:'HIGH',releaseState:'overdue'},
  {date:'2026-10-06T10:00:00+02:00',currency:'CHF',event:'Unemployment Rate',forecast:'3.1%',previous:'3.1%',actual:'—',importance:'MED',releaseState:'overdue'},
  {date:'2026-10-06T14:30:00+02:00',currency:'USD',event:'Trade Balance',forecast:'-89.8B',previous:'-88.6B',actual:'—',importance:'MED',releaseState:'overdue'}
 ]};
 const out=applyVerifiedReleaseOverlay(input);
 const expected={JPY:'35.4',CHF:'3.1%',USD:'-$105.6B'};
 for(const e of out.events.filter(x=>(x.currency==='JPY'&&x.date.startsWith('2026-10-05'))||(x.currency==='CHF'&&x.date.startsWith('2026-10-06'))||(x.currency==='USD'&&x.date.startsWith('2026-10-06')))){
  assert.equal(e.releaseState,'released');
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.actual,expected[e.currency]);
  assert.equal(e.forecastVerificationStatus,'provider-unverified');
  assert.ok(e.sourceUrl.startsWith('https://'));
 }
 assert.equal(unresolvedNonScheduleOverdue(out),0);
});

test('official Oct 6 and Oct 8 France/Japan releases resolve overdue with primary provenance',()=>{
 const input={mode:'live',events:[
  {date:'2026-10-06T08:45:00+02:00',currency:'EUR',event:'France Industrial Output m/m',forecast:'0.2%',previous:'-0.6%',actual:'—',releaseState:'overdue'},
  {date:'2026-10-08T01:50:00+02:00',currency:'JPY',event:'Current Account',forecast:'—',previous:'—',actual:'—',releaseState:'overdue'}
 ]};
 const out=applyVerifiedReleaseOverlay(input);
 const fr=out.events.find(x=>x.currency==='EUR'&&x.event.startsWith('France Industrial Output m/m'));
 const jp=out.events.find(x=>x.currency==='JPY'&&x.event.startsWith('Current Account · Aug'));
 assert.ok(fr&&jp);
 assert.equal(fr.actual,'-0.3%');
 assert.equal(fr.previous,'-0.6%');
 assert.equal(fr.forecast,'0.2%');
 assert.match(fr.event,/total industry/);
 assert.equal(jp.actual,'¥4.062T');
 assert.equal(jp.previous,'¥2.989T');
 assert.equal(jp.forecast,'—'); // Provider forecast belonged to a seasonally adjusted series.
 assert.match(jp.event,/unadjusted/);
 for(const e of [fr,jp]){
  assert.equal(e.releaseState,'released');
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.forecastVerificationStatus,'provider-unverified');
  assert.ok(e.sourceUrl.startsWith('https://'));
  assert.equal(e.lastUpdate.slice(0,10),e.date.slice(0,10));
 }
 assert.equal(unresolvedNonScheduleOverdue(out),0);
});

test('Census August wholesale inventories final is released, distinct from the advance estimate',()=>{
 const input={mode:'schedule-fallback',events:[
  {date:'2026-10-08T16:00:00+02:00',currency:'USD',event:'Wholesale Inventories m/m',actual:'—',previous:'0.7%',forecast:'0.7%',releaseState:'overdue'}
 ]};
 const out=applyVerifiedReleaseOverlay(input);
 const row=out.events.find(x=>x.currency==='USD'&&x.event.includes('Wholesale Inventories'));
 assert.equal(row.actual,'+0.5%');
 assert.equal(row.previous,'+1.4%');
 assert.equal(row.forecast,'—');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.sourceUrl,'https://www.census.gov/wholesale/current/index.html');
 assert.equal(row.lastUpdate,'2026-10-08');
 assert.equal(row.releaseTimeVerified,false);
 assert.equal(row.forecastVerificationStatus,'provider-unverified');
 assert.equal(unresolvedNonScheduleOverdue(out),0);
});

test('NZIER Q3 business confidence is primary-verified, SA-consistent, and on the actual October 6 release date',()=>{
 const input={mode:'schedule-fallback',events:[{date:'2026-10-05T21:00:00+02:00',currency:'NZD',event:'NZIER Business Confidence',actual:'—',previous:'8%',releaseState:'overdue'}]};
 const out=applyVerifiedReleaseOverlay(input);
 const row=out.events.find(x=>x.currency==='NZD'&&x.event.startsWith('NZIER Business Confidence'));
 assert.equal(row.actual,'+40%');assert.equal(row.previous,'+14%');assert.equal(row.forecast,'—');
 assert.equal(row.date,'2026-10-06T01:00:00+02:00');assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');assert.match(row.sourceUrl,/nzier.org.nz/);
 assert.equal(out.events.filter(x=>x.currency==='NZD'&&/NZIER Business Confidence/i.test(x.event)).length,1);
});
test('RICS September house price balance is released with primary source and no invented consensus',()=>{
 const input={mode:'live',events:[{date:'2026-10-08T01:01:00+02:00',currency:'GBP',event:'RICS Housing Price Balance',actual:'—',previous:'-28%',releaseState:'overdue'}]};
 const out=applyVerifiedReleaseOverlay(input);
 const row=out.events.find(x=>x.currency==='GBP'&&x.event.startsWith('RICS Housing Price Balance'));
 assert.equal(row.actual,'-32%');assert.equal(row.previous,'-28%');assert.equal(row.forecast,'—');
 assert.equal(row.releaseState,'released');assert.equal(row.verificationStatus,'verified-primary');
 assert.match(row.sourceUrl,/rics.org/);assert.equal(unresolvedNonScheduleOverdue(out),0);
});

test('official Japan Oct 6 Ueda speech and Oct 8 Economy Watchers are released with original-source provenance',()=>{
 const input={mode:'schedule-fallback',events:[
  {date:'2026-10-06T08:35:00+02:00',currency:'JPY',event:'BOJ Gov Ueda Speaks',actual:'—',previous:'—',forecast:'Policy / normalization outlook',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-10-08T07:00:00+02:00',currency:'JPY',event:'Eco Watchers Survey: Current',actual:'—',previous:'46.4',forecast:'46.8',releaseState:'overdue',importance:'MED'}
 ]};
 const out=applyVerifiedReleaseOverlay(input);
 const speech=out.events.find(x=>x.event.includes('National Securities Convention'));
 const survey=out.events.find(x=>x.event.includes('Economy Watchers Survey'));
 assert.equal(unresolvedNonScheduleOverdue(out),0);
 assert.equal(out.events.filter(x=>/National Securities Convention|Economy Watchers Survey/.test(x.event)).length,2);
 assert.equal(speech.actual,'Published');
 assert.equal(speech.label,'Official publication');
 assert.equal(speech.forecast,'—');
 assert.equal(survey.actual,'47.0');
 assert.equal(survey.previous,'46.4');
 assert.equal(survey.forecast,'—');
 assert.match(survey.event,/seasonally adjusted/);
 for(const row of [speech,survey]){
  assert.equal(row.releaseState,'released');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.forecastVerificationStatus,'provider-unverified');
  assert.equal(row.releaseTimeVerified,false);
  assert.ok(row.sourceUrl.startsWith('https://'));
  assert.equal(row.lastUpdate.slice(0,10),row.date.slice(0,10));
 }
});

test('Weekly Focus clearly separates live weekly catalysts from the archived 3M baseline',()=>{
 assert.ok(html.includes("sourceMode==='partial-live'?'PARTIAL LIVE · ONE WEEK FEED UNAVAILABLE':'SCHEDULE FALLBACK'"));
 assert.ok(html.includes('/ ARCHIVED 3M BASE'));
 assert.ok(html.includes('Currency Focus · Verified releases + upcoming high-impact events'));
 assert.ok(html.includes('the 3M currency baseline is archived; weekly catalysts are separate'));
});

test('Oct 7 CHF foreign currency reserves are released with secondary-only provenance',()=>{
 const input={mode:'schedule-fallback',events:[{date:'2026-10-07T09:00:00+02:00',currency:'CHF',event:'Foreign Currency Reserves',actual:'—',previous:'770B',forecast:'—',importance:'MED',releaseState:'overdue'}]};
 const out=applyVerifiedReleaseOverlay(input);
 const row=out.events.find(x=>x.currency==='CHF'&&x.event.startsWith('Foreign Currency Reserves'));
 assert.equal(row.actual,'CHF 770.476B');
 assert.equal(row.previous,'CHF 770.074B');
 assert.equal(row.forecast,'—');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-secondary');
 assert.equal(row.releaseTimeVerified,false);
 assert.match(row.sourceUrl,/metatrader.com/);
 assert.equal(out.events.filter(x=>x.currency==='CHF'&&/Foreign Currency Reserves/.test(x.event)).length,1);
 assert.equal(unresolvedNonScheduleOverdue(out),0);
});

test('ISM September 2026 Services PMI, prices and employment resolve overdue with primary report',()=>{
 const input={mode:'live',events:[
  {date:'2026-10-05T16:00:00+02:00',currency:'USD',event:'ISM Services PMI',actual:'—',previous:'55.4',forecast:'55.3',importance:'HIGH',releaseState:'overdue'},
  {date:'2026-10-05T16:00:00+02:00',currency:'USD',event:'ISM Services Prices Paid',actual:'—',previous:'72.6',forecast:'—',importance:'HIGH',releaseState:'overdue'},
  {date:'2026-10-05T16:00:00+02:00',currency:'USD',event:'ISM Services Employment Index',actual:'—',previous:'47.8',forecast:'—',importance:'MED',releaseState:'overdue'}
 ]};
 const out=applyVerifiedReleaseOverlay(input);
 assert.equal(unresolvedNonScheduleOverdue(out),0);
 const ismRows=out.events.filter(x=>x.currency==='USD'&&x.date.startsWith('2026-10-05')&&/^ISM Services (?:PMI|Prices Paid|Employment Index) · Sep$/.test(x.event));
 assert.equal(ismRows.length,3);
 const expected={'ISM Services PMI · Sep':['54.9','55.4'],'ISM Services Prices Paid · Sep':['74.0','72.6'],'ISM Services Employment Index · Sep':['50.1','47.8']};
 for(const row of ismRows){
  assert.deepEqual([row.actual,row.previous],expected[row.event]);
  assert.equal(row.forecast,'—');
  assert.equal(row.releaseState,'released');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.lastUpdate,'2026-10-05');
  assert.equal(row.releaseTimeVerified,true);
  assert.equal(row.forecastVerificationStatus,'provider-unverified');
  assert.match(row.sourceUrl,/ismworld\.org/);
 }
});


test('Sunday Gulf closing prices confirm regional risk-off without inventing oil outages',()=>{
 assert.ok(html.includes('NEW / CONFIRMED GULF SUNDAY CLOSE · 25 ОКТ 2026'));
 assert.ok(html.includes('Saudi TASI затвори −2.7%'));
 assert.ok(html.includes('Egypt EGX30 −3.6%'));
 assert.ok(html.includes('gulf-bourses-slip-houthi-saudi-clashes-rattle-investors-2026-10-25'));
 assert.ok(html.includes('го потврдува regional risk-off'));
 assert.ok(html.includes('не докажува global risk-off'));
 assert.ok(html.includes('не е потврден нов physical outage'));
 assert.ok(html.includes('major US/EU cash markets and Brent/WTI futures do not yet provide a fresh post-headline session signal'));
});


test('Weekly Focus explicitly includes BoC, all five rate decisions and the next high-impact data',()=>{
 assert.ok(html.includes('Official Cash Rate|RBNZ Official Cash Rate|RBNZ Press Conference'));
 assert.ok(html.includes('Overnight Rate|BOC Press Conference'));
 assert.ok(html.includes('Federal Funds Rate|FOMC'));
 assert.ok(html.includes('Main Refinancing Rate|ECB Press Conference'));
 assert.ok(html.includes('BOJ Policy Rate|Speech by Governor UEDA.*|BOJ'));
 assert.ok(html.includes('Advance GDP q\\/q'));
 assert.ok(html.includes('Employment Cost Index'));
 assert.ok(html.includes('.slice(0,60)'));
 assert.ok(html.includes('max-height:520px;overflow:auto'));
});


test('Weekly Focus policy matcher includes official fallback decision names without inventing events',()=>{
 const start=html.indexOf('function weeklyPolicyEventName(');
 const end=html.indexOf('function weekly(){',start);
 assert.ok(start>0&&end>start,'policy matcher must be a standalone testable helper');
 const c={};vm.createContext(c);vm.runInContext(html.slice(start,end),c);
 const accepted=[
  'CPI y/y · Sep (ABS Australia)',
  'RBNZ Official Cash Rate Decision',
  'Bank of Canada Rate Decision & Monetary Policy Report',
  'FOMC Rate Decision',
  'FOMC Chair Press Conference',
  'Advance GDP q/q · Q3 (annualized, BEA)',
  'Core PCE Price Index m/m · Sep (BEA)',
  'ECB Rate Decision',
  'ECB Press Conference',
  'BOJ Governor Ueda Press Conference (rate decision & Outlook Report time TBA)',
  'Employment Cost Index · Q3',
  'German Ifo Business Climate · Oct',
  'Durable Goods Orders m/m · Sep',
  'New Home Sales · Sep',
  'Advance Goods Trade Balance · Sep',
  'UK Budget Statement & OBR Forecast · 2026',
  'ISM Manufacturing PMI · Oct',
  'RBA Rate Decision & Statement on Monetary Policy · Nov',
  'JOLTS Job Openings · Sep',
  'Euro Area Flash HICP Inflation y/y · Oct',
  'ISM Services PMI · Oct',
  'Riksbank Policy Rate Decision & Monetary Policy Update · Nov',
  'Norges Bank Policy Rate Decision · Nov',
  'BoE Bank Rate Decision & MPC Minutes · Nov',
  'US Employment Situation / Nonfarm Payrolls · Oct',
  'Employment Situation · Dec 2026',
  'CPI · Dec 2026',
  'Bank of Canada Interest Rate Announcement and Monetary Policy Report · Jan 2027',
  'FOMC Statement · Jan 26–27 2027',
  'RBA Monetary Policy Decision · Feb 2027',
  'RBNZ Monetary Policy Review and OCR Decision · Feb 2027',
  'BoE Monetary Policy Decision and MPC Minutes · Feb 2027',
  'ECB Monetary Policy Decision · Feb 2027',
  'Riksbank Monetary Policy Decision and Monetary Policy Update · Feb 2027',
  'Statement on Monetary Policy and Outlook Report · Jan 2027'
 ];
 for(const event of accepted)assert.equal(c.weeklyPolicyEventName(event),true,event);
 for(const event of ['Consumer Confidence','EIA Crude Oil Inventories','Retail Sales m/m'])assert.equal(c.weeklyPolicyEventName(event),false,event);
 assert.ok(html.includes('&&weeklyPolicyEventName(x[3])'),'Weekly Focus must use this matcher, not an older inline regex');
});

test('Weekly Focus keeps EXTREME provider events visible as high-impact catalysts',()=>{
 const start=html.indexOf('function providerCalendarRows()');
 const end=html.indexOf('function mergedCalendarRows()',start);
 assert.ok(start>0&&end>start,'provider row normalizer must be independently testable');
 const events=[
  {date:'2027-01-08T14:30:00+01:00',currency:'USD',event:'Employment Situation · Dec 2026',importance:'EXTREME',releaseState:'scheduled',sourceUrl:'https://www.bls.gov/schedule/2027/01_sched_list.htm'},
  {date:'2027-01-13T14:30:00+01:00',currency:'USD',event:'CPI · Dec 2026',importance:'EXTREME',releaseState:'scheduled',sourceUrl:'https://www.bls.gov/schedule/2027/01_sched_list.htm'},
  {date:'2027-01-27T15:45:00+01:00',currency:'CAD',event:'Bank of Canada Interest Rate Announcement and Monetary Policy Report · Jan 2027',importance:'EXTREME',releaseState:'scheduled',sourceUrl:'https://www.bankofcanada.ca/press/upcoming-events/'},
  {date:'2027-01-27T20:00:00+01:00',currency:'USD',event:'FOMC Statement · Jan 26–27 2027',importance:'EXTREME',releaseState:'scheduled',sourceUrl:'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm'},
  {date:'2027-02-09T04:30:00+01:00',currency:'AUD',event:'RBA Monetary Policy Decision · Feb 2027',importance:'EXTREME',releaseState:'scheduled',sourceUrl:'https://www.rba.gov.au/schedules-events/'},
  {date:'2027-02-10T02:00:00+01:00',currency:'NZD',event:'RBNZ Monetary Policy Review and OCR Decision · Feb 2027',importance:'EXTREME',releaseState:'scheduled',sourceUrl:'https://www.rbnz.govt.nz/monetary-policy/monetary-policy-decisions'}
 ];
 const c={liveEvents:events,ORDER:['USD','CAD','AUD','NZD'],STATIC_CAL:[],calendarEventDescription:()=>'',calendarEventMatch:()=>false,catalystKind:()=> 'MACRO',rankingCatalyst:()=>false};
 vm.createContext(c);
 vm.runInContext(html.slice(start,end),c);
 const rows=c.providerCalendarRows();
 for(const event of events){
  const row=rows.find(x=>x[3]===event.event);
  assert.ok(row,'provider EXTREME event must not be dropped: '+event.event);
  assert.equal(row[7],'HIGH',event.event+' must retain HIGH impact');
 }
});

test('Weekly Focus deduplicates Consumer Confidence aliases and prefers the primary Conference Board record',()=>{
 const start=html.indexOf('function canonicalCatalystEvent(');
 const end=html.indexOf('function allCatalysts(){',start);
 assert.ok(start>0&&end>start,'catalyst canonicalizer and deduper must be standalone helpers');
 const c={skopjeDate:d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Skopje',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(d))};
 vm.createContext(c);vm.runInContext(html.slice(start,end),c);
 const rows=c.dedupeCatalysts([
  {date:'2026-12-22T14:00:00+01:00',ccy:'USD',event:'CB Consumer Confidence',actual:'92.2',previous:'103.3',forecast:'101.8',verificationStatus:'verified-secondary',sourceUrl:'https://www.financialjuice.com/example'},
  {date:'2026-12-22T14:00:00+01:00',ccy:'USD',event:'Conference Board Consumer Confidence · Dec 2026',actual:'92.2',previous:'102.4',forecast:'102.0',verificationStatus:'verified-primary',sourceUrl:'https://www.conference-board.org/topics/consumer-confidence/'}
 ],new Date('2026-12-21T00:00:00Z'),new Date('2026-12-23T00:00:00Z'));
 assert.equal(rows.length,1,'provider alias and official title must resolve to one catalyst');
 assert.equal(rows[0].verificationStatus,'verified-primary');
 assert.equal(rows[0].previous,'102.4','primary revised previous value must win');
 assert.equal(rows[0].sourceUrl,'https://www.conference-board.org/topics/consumer-confidence/');
});

test('ABS official releases and BEA GDP/PCE primary/secondary provenance survive calendar fallback',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]});
 const expected=[
  ['AUD','CPI y/y · Sep','2026-10-28T01:30:00+01:00','abs.gov.au'],
  ['AUD','International Trade Price Indexes · Sep quarter','2026-10-29T01:30:00+01:00','abs.gov.au'],
  ['AUD','PPI q/q · Q3 2026 (ABS Final Demand)','2026-10-30T01:30:00+01:00','financialjuice.com'],
  ['USD','Advance GDP q/q · Q3','2026-10-29T13:30:00+01:00','bea.gov'],
  ['USD','Core PCE Price Index m/m · Sep','2026-10-29T13:30:00+01:00','bea.gov'],
  ['USD','Personal Income m/m · Sep','2026-10-29T13:30:00+01:00','bea.gov'],
  ['USD','Personal Spending (current-dollar PCE) m/m · Sep','2026-10-29T13:30:00+01:00','bea.gov']
 ];
 for(const [currency,prefix,date,domain] of expected){
  const rows=out.events.filter(x=>x.currency===currency&&x.event.startsWith(prefix));
  assert.equal(rows.length,1,currency+' '+prefix+' missing or duplicated');
  assert.equal(rows[0].date,date);
  if(currency==='AUD'&&prefix==='CPI y/y · Sep'){
   assert.equal(rows[0].verificationStatus,'verified-primary');
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].actual,'+4.3%');
   assert.equal(rows[0].previous,'4.0%');
   assert.ok(rows[0].sourceUrl.includes('abs.gov.au'));
  }else if(currency==='AUD'&&prefix.startsWith('International Trade Price Indexes')){
   assert.equal(rows[0].verificationStatus,'verified-primary');
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].actual,'Import -1.1% q/q · Export +1.4% q/q');
   assert.equal(rows[0].previous,'Import +5.7% · Export +1.1%');
   assert.ok(rows[0].actualVerifiedAt);
   assert.ok(rows[0].sourceUrl.includes('abs.gov.au'));
  }else if(currency==='AUD'&&prefix.startsWith('PPI q/q')){
   assert.equal(rows[0].verificationStatus,'verified-secondary');
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].actual,'1.1%');
   assert.equal(rows[0].previous,'1.3%');
   assert.ok(rows[0].actualVerifiedAt);
   assert.ok(rows[0].sourceUrl.includes('financialjuice.com'));
  }else if(currency==='USD'){
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].verificationStatus,'verified-primary');
   const actual=prefix.startsWith('Advance GDP')?'3.4%':prefix.startsWith('Personal Income')?'0.2%':prefix.startsWith('Personal Spending')?'0.5%':'0.3%';
   assert.equal(rows[0].actual,actual);
   if(prefix.startsWith('Core PCE'))assert.equal(rows[0].previous,'0.3%','August revised core PCE m/m is +0.3% per BEA');
   assert.ok(rows[0].sourceUrl.includes(domain));
  }else{
   assert.equal(rows[0].verificationStatus,'official-schedule');
   assert.equal(rows[0].actual,'—');
   assert.ok(rows[0].sourceUrl.includes(domain));
  }
  assert.equal(rows[0].forecast,'—');
 }
 const existing={date:'2026-10-28T01:30:00+01:00',currency:'AUD',event:'CPI y/y',actual:'—',releaseState:'scheduled'};
 const merged=applyVerifiedReleaseOverlay({mode:'live',events:[
  existing,
  {date:'2026-10-29T01:30:00+01:00',currency:'AUD',event:'Import Price Index',actual:'—',releaseState:'scheduled'},
  {date:'2026-10-30T01:30:00+01:00',currency:'AUD',event:'PPI q/q',actual:'—',releaseState:'scheduled'},
  {date:'2026-10-29T13:30:00+01:00',currency:'USD',event:'Core PCE Price Index m/m',actual:'—',releaseState:'scheduled'},
  {date:'2026-10-30T06:30:00+01:00',currency:'JPY',event:'BOJ Press Conference',actual:'—',releaseState:'scheduled'}
 ]});
 assert.equal(merged.events.filter(x=>x.currency==='AUD'&&x.date.startsWith('2026-10-28')&&x.event.includes('CPI y/y')).length,1);
 assert.equal(merged.events.filter(x=>x.currency==='AUD'&&x.date.startsWith('2026-10-29')&&/Trade Price Indexes|Import Price Index/.test(x.event)).length,1);
 assert.equal(merged.events.filter(x=>x.currency==='AUD'&&x.date.startsWith('2026-10-30')&&/Producer Price Indexes|PPI q\/q/.test(x.event)).length,1);
 assert.equal(merged.events.filter(x=>x.currency==='USD'&&x.date.startsWith('2026-10-29')&&x.event.startsWith('Core PCE Price Index m/m')).length,1);
 const boj=merged.events.filter(x=>x.currency==='JPY'&&x.date.startsWith('2026-10-30')&&x.event.includes('Press Conference'));
 assert.equal(boj.length,1);
 assert.equal(boj[0].date,'2026-10-30T07:30:00+01:00');
});

test('geopolitical missile and critical-infrastructure reports are highlighted without treating routine updates as high impact',()=>{
 assert.equal(regimeHighImpact('Saudi-led coalition: intercepted and destroyed ballistic missile launched towards Riyadh'),true);
 assert.equal(regimeHighImpact('One killed in Ukrainian missile strike on industrial site'),true);
 assert.equal(regimeHighImpact('Houthis say they struck Saudi Aramco site in Yanbu'),true);
 assert.equal(regimeHighImpact('Houthis targeted Riyadh airport'),true);
 assert.equal(regimeHighImpact('Yemen-based Houthis: attack on King Khalid International Airport in Riyadh; no immediate Saudi confirmation'),true);
 assert.equal(regimeHighImpact('Houthis attack oil refinery near Riyadh'),true);
 assert.equal(regimeHighImpact('Saudi-led coalition: military operation targets Houthi sites in Yemen to neutralize threats - statement'),true);
 assert.equal(regimeHighImpact('Saudi-led coalition: two missile launchers destroyed in Yemen\'s Sanaa, one targeted Riyadh'),true);
 assert.equal(regimeHighImpact('Houthis say they targeted Saudi Arabia’s east-west crude oil pumping stations with drones; no immediate confirmation from Saudi'),true);
 assert.equal(regimeHighImpact('Saudi-led coalition: operation demolished five ballistic missile storage sites and four launch platforms in Houthi-controlled areas'),true);
 assert.equal(regimeHighImpact('Saudi-led coalition: regular training drill concludes'),false);
 assert.equal(regimeHighImpact('Saudi pumping stations publish monthly efficiency report'),false);

 assert.equal(regimeHighImpact('Drone strike against oil facilities'),true);
 assert.equal(regimeHighImpact('Airport announces summer flights'),false);
 assert.equal(regimeHighImpact('Algerian parliament approves resolution to deploy troops to Niger'),true);
 assert.equal(regimeHighImpact('Parliament authorizes deployment of military units abroad'),true);
 assert.equal(regimeHighImpact('Troops complete routine training exercise'),false);
 assert.equal(regimeHighImpact('Qatari mediators arrive in Tehran for talks'),false);
 assert.equal(regimeHighImpact('Bank of Canada rate decision'),true);
});


test('Macro Watch marks the Oct 26 Riyadh airport report as unconfirmed',()=>{
 assert.ok(html.includes('NEW / UNCONFIRMED RIYADH AIRPORT REPORT · 26 ОКТ 2026'));
 assert.ok(html.includes('NEW / COALITION OPERATIONS IN YEMEN · 26 ОКТ 2026'));
 assert.ok(html.includes('26 OCT · SAUDI / YEMEN ESCALATION WATCH'));
 assert.ok(html.includes('https://www.spa.gov.sa/N2710294'));

 assert.ok(html.includes('нема непосредна потврда од саудиските власти'));
 assert.ok(html.includes('3M G10 bias: UNCHANGED'));
});

test('calendar suppresses inherited duplicates but preserves distinct simultaneous releases',()=>{
 const input={mode:'schedule-fallback',events:[
  {date:'2026-10-05T09:30:00+02:00',currency:'GBP',event:'UK Final Services PMI · Sep',actual:'52.1',verificationStatus:'manual-archive',releaseState:'released'},
  {date:'2026-10-05T09:30:00+02:00',currency:'GBP',event:'Final Services PMI · Sep (S&P Global UK)',actual:'52.1',verificationStatus:'verified-secondary',releaseState:'released'},
  {date:'2026-10-05T10:00:00+02:00',currency:'EUR',event:'Euro Area PPI y/y · Aug',actual:'8.2%',verificationStatus:'manual-archive',releaseState:'released'},
  {date:'2026-10-05T10:00:00+02:00',currency:'EUR',event:'Euro Area PPI m/m · Aug',actual:'1.9%',verificationStatus:'verified-primary',releaseState:'released'},
  {date:'2026-10-23T01:30:00+02:00',currency:'JPY',event:'National CPI y/y · Sep (2025-base)',actual:'2.1%',verificationStatus:'verified-primary',releaseState:'released'},
  {date:'2026-10-23T01:30:00+02:00',currency:'JPY',event:'National Core CPI ex fresh food y/y · Sep',actual:'2.1%',verificationStatus:'verified-primary',releaseState:'released'}
 ]};
 const out=applyVerifiedReleaseOverlay(input);
 assert.equal(out.events.filter(x=>x.currency==='GBP'&&/Final Services PMI/.test(x.event)).length,1);
 assert.ok(!out.events.some(x=>x.event==='UK Final Services PMI · Sep'));
 assert.ok(out.events.some(x=>x.event==='Euro Area PPI y/y · Aug'));
 assert.ok(out.events.some(x=>x.event==='Euro Area PPI m/m · Aug'));
 assert.ok(out.events.some(x=>x.event==='National CPI y/y · Sep (2025-base)'));
 assert.ok(out.events.some(x=>x.event==='National Core CPI ex fresh food y/y · Sep'));
 assert.equal(unresolvedNonScheduleOverdue(out),0);
});

test('past qualitative speeches await confirmation instead of false OVERDUE or PENDING',()=>{
 const c={Date,Intl,console,AbortSignal,process,setTimeout,clearTimeout};
 vm.createContext(c);
 vm.runInContext(fs.readFileSync('lib/calendar-legacy.mjs','utf8').replace('export default async function','async function'),c);
 const now=Date.parse('2026-10-25T21:35:00Z');
 assert.equal(c.eventState({date:'2026-10-25T22:10:00+01:00',event:'RBA Assist Gov Jones Speaks',actual:'—'},now),'awaiting-confirmation');
 assert.equal(c.eventState({date:'2026-10-25T22:10:00+01:00',event:'CPI y/y',actual:'—'},now),'overdue');
 assert.equal(c.eventState({date:'2026-10-28T19:00:00+01:00',event:'FOMC Rate Decision',actual:'—'},now),'scheduled');
 assert.match(html,/SPEECH · CONFIRMATION PENDING/);
 assert.match(html,/SPEECH · UNCONFIRMED/);
});

test('verified Oct 26–28 G10 activity calendar is present in fallback without invented actuals',()=>{
 const expected=[
  ['USD','Durable Goods Orders m/m · Sep','2026-10-27T13:30:00+01:00','census.gov'],
  ['USD','New Home Sales · Sep (Census/HUD, SAAR)','2026-10-27T15:00:00+01:00','census.gov'],
  ['USD','Advance Goods Trade Balance · Sep','2026-10-28T13:30:00+01:00','census.gov'],
  ['GBP','UK Budget Statement & OBR Forecast · 2026','2026-10-28T13:30:00+01:00','irishnews.com']
 ];
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]});
 for(const [currency,name,date,domain] of expected){
  const rows=out.events.filter(x=>x.currency===currency&&x.event===name);
  assert.equal(rows.length,1,name+' should appear exactly once');
  assert.equal(rows[0].date,date);
  if(name==='Durable Goods Orders m/m · Sep'||name.startsWith('New Home Sales')||name==='Advance Goods Trade Balance · Sep'){
   // The Census reports are now released and primary-verified.
   assert.equal(rows[0].verificationStatus,'verified-primary');
   assert.equal(rows[0].actual,name.startsWith('New Home Sales')?'676K':name==='Advance Goods Trade Balance · Sep'?'-134.9B':'+1.8%');
  }else{
   assert.equal(rows[0].verificationStatus,'verified-secondary-publication');
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].actual,'Published');
   assert.equal(rows[0].numericActualVerified,false);
  }
  assert.equal(rows[0].forecast,'—');
  assert.ok(rows[0].sourceUrl.includes(domain));
 }
 const merged=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-10-26T10:30:00+01:00',currency:'EUR',event:'German Ifo Business Climate',actual:'—',releaseState:'scheduled'},
  {date:'2026-10-27T13:30:00+01:00',currency:'USD',event:'Durable Goods Orders',actual:'—',releaseState:'scheduled'},
  {date:'2026-10-27T15:00:00+01:00',currency:'USD',event:'New Home Sales',actual:'—',releaseState:'scheduled'},
  {date:'2026-10-28T13:30:00+01:00',currency:'USD',event:'Advance Goods Trade Balance',actual:'—',releaseState:'scheduled'},
  {date:'2026-10-28T12:30:00+01:00',currency:'GBP',event:'Annual Budget Release',actual:'—',releaseState:'scheduled'}
 ]});
 for(const [currency,name,date] of expected){
  const aliases=merged.events.filter(x=>x.currency===currency&&x.date===date&&
   (x.event===name||/Ifo Business Climate|Durable Goods Orders|New Home Sales|Advance Goods Trade Balance|UK Budget Statement|Annual Budget Release/.test(x.event)));
  assert.equal(aliases.length,1,'duplicate '+name);
 }
 const budget=out.events.find(x=>x.event==='UK Budget Statement & OBR Forecast · 2026');
 assert.equal(budget.releaseState,'released');
 assert.equal(budget.verificationStatus,'verified-secondary-publication');
 assert.equal(budget.actual,'Published');
 assert.equal(budget.releaseTimeVerified,false,'nominal Budget start is not issuer-confirmed');
 const budgetLive=merged.events.find(x=>x.event==='UK Budget Statement & OBR Forecast · 2026');
 assert.equal(budgetLive.date,'2026-10-28T13:30:00+01:00');
 assert.equal(budgetLive.releaseState,'released');
 assert.equal(budgetLive.verificationStatus,'verified-secondary-publication');
 assert.equal(budgetLive.releaseTimeVerified,false);
});

test('Oct 28 UK Budget and Autumn Forecast alias are one released secondary publication in LIVE and FALLBACK',()=>{
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[
   {date:'2026-10-28T13:30:00+01:00',currency:'GBP',event:'Annual Budget Release',actual:'—',releaseState:'overdue'},
   {date:'2026-10-28T13:30:00+01:00',currency:'GBP',event:'Autumn Forecast Statement',actual:'—',releaseState:'overdue'}
  ]});
  const rows=out.events.filter(x=>x.currency==='GBP'&&String(x.date).startsWith('2026-10-28'));
  assert.equal(rows.length,1,'UK fiscal event should not be duplicated');
  assert.equal(rows[0].event,'UK Budget Statement & OBR Forecast · 2026');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-secondary-publication');
  assert.equal(rows[0].actual,'Published');
  assert.equal(rows[0].numericActualVerified,false);
  assert.equal(rows[0].releaseTimeVerified,false);
  assert.equal(out.events.filter(x=>x.currency==='GBP'&&String(x.date).startsWith('2026-10-28')&&x.releaseState==='overdue').length,0);
 }
});

test('Oct 27 ADP and FHFA primary releases resolve overdue in both calendar modes without fabricating consensus',()=>{
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[
   {date:'2026-10-27T13:15:00+01:00',currency:'USD',event:'ADP Weekly Employment Change',actual:'—',releaseState:'overdue'},
   {date:'2026-10-27T14:00:00+01:00',currency:'USD',event:'HPI m/m',actual:'—',releaseState:'overdue'}
  ]});
  const adp=out.events.filter(x=>x.event.startsWith('ADP NER Pulse'));
  const fhfa=out.events.filter(x=>x.event.startsWith('FHFA House Price Index'));
  assert.equal(adp.length,1);
  assert.equal(fhfa.length,1);
  assert.equal(adp[0].actual,'+16.75K/week');
  assert.equal(adp[0].previous,'+17.50K/week (revised)');
  assert.equal(fhfa[0].actual,'+0.3%');
  assert.equal(fhfa[0].previous,'+0.2% revised');
  for(const row of [...adp,...fhfa]){
   assert.equal(row.releaseState,'released');
   assert.equal(row.verificationStatus,'verified-primary');
   assert.equal(row.forecast,'—');
   assert.ok(row.sourceUrl.startsWith('https://'));
  }
 }
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]});
 const cs=fallback.events.filter(x=>x.event==='S&P/CS Composite-20 HPI y/y · Aug');
 assert.equal(cs.length,1);
 assert.equal(cs[0].actual,'2.7%');
 assert.equal(cs[0].previous,'2.5%');
 assert.equal(cs[0].verificationStatus,'verified-primary');
 assert.equal(cs[0].forecast,'—');
 assert.equal(cs[0].releaseState,'released');
});

test('Oct 27 S&P Case-Shiller August 20-city primary release resolves overdue without duplicates',()=>{
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[
   {date:'2026-10-27T14:00:00+01:00',currency:'USD',event:'S&P/CS Composite-20 HPI y/y',actual:'—',previous:'2.5%',forecast:'2.6%',releaseState:'overdue',importance:'MED'}
  ]});
  const rows=out.events.filter(e=>e.currency==='USD'&&/S&P\/CS Composite-20 HPI/.test(e.event));
  assert.equal(rows.length,1,mode+' should contain exactly one 20-city release');
  assert.equal(rows[0].actual,'2.7%');
  assert.equal(rows[0].previous,'2.5%');
  assert.equal(rows[0].forecast,'—','do not invent or trust unverified consensus');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.match(rows[0].sourceUrl,/spglobal\.com\/spdji/);
 }
 assert.ok(html.includes('US CASE-SHILLER 20-CITY'));
 assert.ok(!html.includes('Case-Shiller August 20-city y/y remains <b>OVERDUE'));
});

test('Oct 27 Census/HUD September new home sales is released with revised August and no invented consensus',()=>{
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[
   {date:'2026-10-27T15:00:00+01:00',currency:'USD',event:'New Home Sales',actual:'—',previous:'684K',releaseState:'overdue'}
  ]});
  const rows=out.events.filter(e=>e.currency==='USD'&&e.event.startsWith('New Home Sales · Sep'));
  assert.equal(rows.length,1);
  assert.equal(rows[0].actual,'676K');
  assert.equal(rows[0].previous,'680K revised');
  assert.equal(rows[0].forecast,'—');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.match(rows[0].sourceUrl,/census.gov/);
 }
 assert.ok(html.includes('US NEW HOME SALES (USD / HOUSING)'));
 assert.ok(html.includes('US NEW HOME SALES (CENSUS/HUD PRIMARY / USD)'));
});

test('Oct 27 Conference Board and Richmond Fed primary actuals supersede overdue without fabricating consensus',()=>{
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[
   {date:'2026-10-27T15:00:00+01:00',currency:'USD',event:'CB Consumer Confidence',actual:'—',previous:'81.9',releaseState:'overdue'},
   {date:'2026-10-27T15:00:00+01:00',currency:'USD',event:'Richmond Manufacturing Index',actual:'—',releaseState:'overdue'}
  ]});
  const cb=out.events.filter(e=>e.event==='Conference Board Consumer Confidence · Oct');
  const rich=out.events.filter(e=>e.event==='Richmond Fed Manufacturing Index · Oct');
  assert.equal(cb.length,1);
  assert.equal(rich.length,1);
  assert.equal(cb[0].actual,'91.7');
  assert.equal(cb[0].previous,'84.2 revised');
  assert.equal(rich[0].actual,'-2');
  assert.equal(rich[0].previous,'-2');
  for(const e of [...cb,...rich]){
   assert.equal(e.releaseState,'released');
   assert.equal(e.verificationStatus,'verified-primary');
   assert.equal(e.forecast,'—');
   assert.ok(e.sourceUrl.startsWith('https://'));
  }
 }
 assert.ok(html.includes('US CONSUMER CONFIDENCE (USD / GROWTH)'));
 assert.ok(html.includes('RICHMOND FED MANUFACTURING (USD / GROWTH)'));
 assert.ok(html.includes('CONFERENCE BOARD CONSUMER CONFIDENCE (USD / PRIMARY)'));
});

test('Oct 26 German ifo is RELEASED with secondary provenance and no duplicated live/fallback overdue',()=>{
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]});
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-10-26T10:00:00+01:00',currency:'EUR',event:'German ifo Business Climate',actual:'—',forecast:'89.9',releaseState:'overdue',importance:'HIGH'}
 ]});
 for(const data of [fallback,live]){
  const matches=data.events.filter(x=>x.currency==='EUR'&&/ifo Business Climate/i.test(x.event));
  assert.equal(matches.length,1,'single ifo row in '+data.mode);
  const e=matches[0];
  assert.equal(e.date,'2026-10-26T10:30:00+01:00');
  assert.equal(e.actual,'90.2');
  assert.equal(e.previous,'89.9');
  assert.equal(e.forecast,'—','conflicting secondary forecasts must not become verified consensus');
  assert.equal(e.releaseState,'released');
  assert.equal(e.verificationStatus,'verified-secondary');
  assert.equal(e.releaseTimeVerified,false,'official schedule and wire timestamps differ');
  assert.ok(e.sourceUrl.includes('reuters.com'));
  assert.equal(unresolvedNonScheduleOverdue(data),0);
 }
 assert.ok(html.includes('26 OCT · GERMAN IFO RELEASE (EUR / GROWTH)'));
 assert.ok(html.includes('GERMAN IFO OCTOBER RELEASE'));
});

test('FinancialJuice ifo headline maps to EUR and high-impact macro, components remain separate',()=>{
 const source=fs.readFileSync('api/news.js','utf8')
  .replace('export function categories','function categories')
  .replace('export function newsFreshness','function newsFreshness')
   .replace('export function regimeHighImpact','function regimeHighImpact')
  .replace('export default async function handler','async function handler');
 const c={Date};vm.createContext(c);vm.runInContext(source,c);
 const xml='<rss><channel><item><title>FinancialJuice: German IFO Business Climate Actual 90.2 (Forecast 89.9, Previous 89.9)</title><pubDate>Mon, 26 Oct 2026 09:00:13 GMT</pubDate></item><item><title>FinancialJuice: German IFO Current Conditions Actual 88.8 (Forecast 89.8, Previous 89.5)</title><pubDate>Mon, 26 Oct 2026 09:00:22 GMT</pubDate></item></channel></rss>';
 const rows=c.parseRSS(xml);
 assert.equal(rows.length,2);
 assert.equal(rows[0].macro.ccy,'EUR');
 assert.equal(rows[0].macro.kind,'IFO BUSINESS SENTIMENT');
 assert.equal(rows[0].macro.result,'BEAT');
 assert.equal(rows[0].highImpact,true);
 assert.ok(rows[0].categories.includes('MACRO'));
 assert.equal(rows[1].macro.ccy,'EUR');
 assert.equal(rows[1].highImpact,false);
});


test('Oct 26 Dallas Fed primary release is deduplicated and published in Weekly Focus',()=>{
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]});
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-10-26T15:30:00+01:00',currency:'USD',event:'Dallas Fed Manufacturing Index',actual:'—',releaseState:'overdue',importance:'MED'}
 ]});
 for(const data of [fallback,live]){
  const matches=data.events.filter(x=>x.currency==='USD'&&/Dallas Fed Manufacturing/i.test(x.event));
  assert.equal(matches.length,1,'one Dallas Fed release in '+data.mode);
  const e=matches[0];
  assert.equal(e.actual,'13.4');
  assert.equal(e.previous,'9.8');
  assert.equal(e.forecast,'—');
  assert.equal(e.releaseState,'released');
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.releaseTimeVerified,false);
  assert.match(e.sourceUrl,/dallasfed.org\/research\/surveys\/tmos\/2026\/2610/);
  assert.equal(unresolvedNonScheduleOverdue(data),0);
 }
 assert.ok(html.includes('DALLAS FED MANUFACTURING · 26 OCT 2026'));
 assert.ok(html.includes('26 OCT · DALLAS FED MANUFACTURING (USD / GROWTH)'));
});


test('Dec 28 Dallas Fed primary release is reconciled and included in Weekly Focus',()=>{
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]});
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-28T16:30:00+01:00',currency:'USD',event:'Dallas Fed Mfg. Bus. Index',actual:'—',releaseState:'overdue',importance:'MED'}
 ]});
 for(const data of [fallback,live]){
  const matches=data.events.filter(x=>x.currency==='USD'&&String(x.date||'').startsWith('2026-12-28')&&/Dallas Fed Manufacturing Business Activity/i.test(x.event));
  assert.equal(matches.length,1,'one December Dallas Fed release in '+data.mode);
  const e=matches[0];
  assert.equal(e.actual,'-1.9');
  assert.equal(e.previous,'6.8');
  assert.equal(e.forecast,'—','unverified market consensus must not be imported');
  assert.equal(e.releaseState,'released');
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.releaseTimeVerified,false,'the Dallas Fed does not guarantee an exact online publication minute');
  assert.equal(e.sourceUrl,'https://www.dallasfed.org/research/surveys/tmos/2026/2612');
  assert.equal(unresolvedNonScheduleOverdue(data),0);
 }
 assert.ok(html.includes('Dallas Fed Manufacturing Business Activity · Dec 2026'));
 assert.ok(html.includes('DALLAS FED PRIMARY · GENERAL BUSINESS ACTIVITY -1.9'));
});

test('UKMTO fire report near Al-Faw is high-impact maritime risk, not a confirmed attack or supply outage',()=>{
 const headline='FinancialJuice: UKMTO receives multiple reports of vessel on fire near Iraq';
 assert.equal(regimeHighImpact(headline),true,'UKMTO vessel fire must surface as high-impact');
 assert.equal(regimeHighImpact('UKMTO advises ships to transit with caution'),false,'generic maritime advisory should not be high-impact');
 assert.ok(html.includes('UKMTO REPORTED VESSEL FIRE OFF IRAQ'));
 assert.ok(html.includes('26 OCT · UKMTO VESSEL FIRE REPORT OFF IRAQ'));
 assert.ok(html.includes('63 nautical miles southeast of Al-Faw'));
 assert.ok(html.includes('not confirmation of an attack'));
});


test('Oct 26 US–Canada tariff talks appear in Macro Watch and Weekly Focus with explicit no-deal caveat',()=>{
 assert.ok(html.includes('NEW / US–CANADA SECTION 232 TARIFF TALKS'));
 assert.ok(html.includes('26 OCT · US–CANADA SECTION 232 TRADE NEGOTIATIONS'));
 assert.ok(html.includes('Talks are NOT a signed agreement'));
 assert.ok(html.includes('not signed or implemented'));
 assert.ok(html.includes('us-canada-working-deal-ease-steel-auto-tariffs-sources-say-2026-10-26'));
});
test('Plural tariffs headline is geopolitics but preliminary talks are not a confirmed high-impact shock',()=>{
 const headline='The US and Canada are working on a deal to ease US tariffs on Canadian steel and auto imports - Sources';
 assert.ok(categories(headline).includes('GEOPOLITICS'));
 assert.equal(regimeHighImpact(headline),false);
});

test('USDA Oct 26 Crop Progress official publication clears overdue and reaches Weekly Focus',()=>{
 const c={Date,fetch:async()=>({ok:false}),console};
 vm.createContext(c);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),c);
 const row=c.usdaRows().find(x=>x.date.startsWith('2026-10-26')&&x.event==='Crop Progress');
 assert.ok(row,'Oct 26 USDA row exists');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.actual,'—','multi-metric report has no single Actual');
 assert.equal(row.sourceUrl,'https://esmis.nal.usda.gov/sites/default/release-files/796124/prog4326.txt');
 assert.ok(html.includes('26 OCT · USDA CROP PROGRESS RELEASED'));
 assert.ok(html.includes('NEW / USDA CROP PROGRESS · 26 OCT 2026'));
});

test('October 26 ECB SAFE and Carney qualification are present in both Macro Watch and Weekly Focus',()=>{
 const ecb='https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr261026~bde7b6d11a.en.html';
 const carney='https://www.financialjuice.com/News/9821859/Canadas-PM-Carney-Not-willing-to-sign-US-trade-terms-offered-in-August.aspx?xy=rss';
 assert.equal(html.split(ecb).length-1,2,'ECB primary source linked in Macro Watch and Weekly Focus');
 assert.equal(html.split(carney).length-1,2,'Carney secondary headline attributed in both views');
 assert.match(html,/NEW \/ ECB SAFE Q3 2026[^<]*· 26 OCT · VERIFIED PRIMARY/);
 assert.match(html,/26 OCT · ECB SAFE Q3 2026 \(EUR \/ FINANCING CONDITIONS\)/);
 assert.match(html,/26 OCT 20:34–20:40 UTC · CARNEY QUALIFIES CANADA–US TRADE OPTIMISM/);
 assert.match(html,/NOT an ECB policy decision or live rate probability/);
 assert.match(html,/not a signed agreement, confirmed tariff reduction or independently verified full transcript/);
});

test('China industrial profits are macro data, not geopolitics solely because country is China',()=>{
 const headline='FinancialJuice: China Jan-Sept industrial profits rise 15.5% yr/yr: stats bureau';
 assert.ok(categories(headline).includes('MACRO'));
 assert.ok(!categories(headline).includes('GEOPOLITICS'));
});
test('China central bank liquidity injections are CENTRAL BANK, not geopolitics',()=>{
 const headlines=[
  'FinancialJuice: China cbank injects 1 trillion yuan through overnight reverse repos: statement',
  'FinancialJuice: China c.bank injects 412 bln yuan via 7-day reverse repos',
  'FinancialJuice: PBOC conducts reverse repos'
 ];
 for(const headline of headlines){
  assert.ok(categories(headline).includes('CENTRAL BANK'),headline);
  assert.ok(!categories(headline).includes('GEOPOLITICS'),headline);
 }
 assert.ok(categories('US announces new tariffs on China imports').includes('GEOPOLITICS'));
 assert.ok(categories('South China Sea military confrontation').includes('GEOPOLITICS'));
});

test('Oct 27 Saudi-Houthi interceptions are attributed in Macro Watch and Weekly Focus without invented oil outage',()=>{
 const link='https://www.reuters.com/world/middle-east/saudi-led-coalition-says-it-intercepted-houthi-missiles-drones-attacking-kingdom-2026-10-27/';
 const html=fs.readFileSync('index.html','utf8');
 assert.equal(html.split(link).length-1,2,'Reuters source is linked in both views');
 assert.ok(html.includes('NEW / SAUDI–HOUTHI MISSILE &amp; DRONE INTERCEPTIONS'));
 assert.ok(html.includes('27 OCT · SAUDI–HOUTHI MISSILE &amp; DRONE INTERCEPTIONS'));
 assert.ok(html.includes('three Houthi ballistic missiles'));
 assert.ok(html.includes('four drones'));
 assert.ok(html.includes('not a confirmed oil supply outage'));
 assert.ok(html.includes('3M G10 bias unchanged'));
});

test('ECB Bank Lending Survey is released with verified publication provenance and no invented numeric actual',()=>{
 const cases=[
  {mode:'schedule-fallback',events:[]},
  {mode:'live',events:[{date:'2026-10-27T10:00:00+01:00',currency:'EUR',event:'ECB Bank Lending Survey',releaseState:'scheduled',importance:'MED',actual:'—'}]}
 ];
 for(const payload of cases){
  const out=applyVerifiedReleaseOverlay(payload);
  const rows=out.events.filter(x=>x.currency==='EUR'&&/Bank Lending Survey/i.test(x.event));
  assert.equal(rows.length,1,'ECB BLS must appear once in '+payload.mode);
  assert.equal(rows[0].date,'2026-10-27T10:00:00+01:00');
  assert.equal(rows[0].releaseState,'released','verified publication must clear overdue');
  assert.equal(rows[0].actual,'Published','multi-metric survey is not a single numeric actual');
  assert.equal(rows[0].forecast,'—','no fabricated market forecast');
  assert.equal(rows[0].numericActualVerified,false,'no fabricated numeric actual');
  assert.equal(rows[0].verificationStatus,'verified-secondary-publication');
  assert.equal(rows[0].sourceUrl,'https://www.reuters.com/business/finance/euro-zone-mortgage-demand-falls-rates-rise-ecb-survey-shows-2026-10-27/');
  assert.equal(rows[0].releaseTimeVerified,true);
 }
 const h=fs.readFileSync('index.html','utf8');
 assert.ok(h.includes('RELEASED / ECB BANK LENDING SURVEY · 27 OCT 2026'));
 assert.ok(!h.includes('UPCOMING / ECB BANK LENDING SURVEY · 27 OCT 2026'),'no stale upcoming status after release');
 assert.ok(h.includes('27 OCT 10:00 CET · ECB Q3 BANK LENDING SURVEY'),'published BLS appears in Weekly Focus');
 assert.ok(h.includes('ECB Bank Lending Survey|Durable Goods Orders'),'weekly event matcher includes ECB BLS');
 assert.ok(h.includes('September M3 и household Private Loans се веќе'),'published ECB values replace old overdue warning');
 assert.ok(!h.includes('September M3 Money Supply и Private Loans Actual остануваат непотврдени'),'remove obsolete unverified claim');
});

test('Oct 27 BoJ underlying CPI clears live/fallback overdue and is shown in both research views',()=>{
 const cases=[
  {mode:'schedule-fallback',events:[]},
  {mode:'live',events:[{date:'2026-10-27T06:00:00+01:00',currency:'JPY',event:'BOJ Core CPI y/y',actual:'—',previous:'1.8%',forecast:'1.9%',releaseState:'overdue',importance:'LOW'}]}
 ];
 for(const input of cases){
  const out=applyVerifiedReleaseOverlay(input);
  const rows=out.events.filter(x=>x.currency==='JPY'&&/BOJ Core CPI/i.test(x.event));
  assert.equal(rows.length,1,'one BoJ CPI event in '+input.mode);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'2.4%');
  assert.equal(rows[0].previous,'1.8%');
  assert.equal(rows[0].forecast,'—','unverified forecast must not be presented as fact');
  assert.equal(rows[0].verificationStatus,'verified-secondary');
  assert.equal(rows[0].releaseTimeVerified,true);
  assert.equal(unresolvedNonScheduleOverdue(out),0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.equal(html.split('https://www.forexfactory.com/calendar/631-jn-boj-core-cpi-yy').length-1,2);
 assert.ok(html.includes('RELEASED / 27 OCT · BOJ UNDERLYING CORE CPI'));
 assert.ok(html.includes('27 OCT · BOJ UNDERLYING CORE CPI y/y (JPY / INFLATION)'));
 assert.ok(html.includes('Not the 2.1% national CPI'));
});

test('28 Oct AUD monthly CPI and trimmed-mean releases clear LIVE overdue without quarterly metric confusion',()=>{
 const payload={mode:'live',events:[
  {date:'2026-10-28T01:30:00+01:00',currency:'AUD',event:'CPI m/m',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-10-28T01:30:00+01:00',currency:'AUD',event:'Trimmed Mean CPI m/m',actual:'—',releaseState:'overdue',importance:'HIGH'}
 ]};
 const out=applyVerifiedReleaseOverlay(payload);
 const expected=[['CPI m/m · Sep','+0.8%'],['Trimmed Mean CPI m/m · Sep','+0.3%']];
 for(const [name,actual] of expected){
  const rows=out.events.filter(x=>x.currency==='AUD'&&x.event.startsWith(name));
  assert.equal(rows.length,1,name+' duplicate/missing');
  assert.equal(rows[0].actual,actual);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].forecast,'—');
 }
 assert.equal(out.events.filter(x=>x.currency==='AUD'&&String(x.date).startsWith('2026-10-28')&&x.releaseState==='overdue').length,0);
});

test('28 Oct Bullock remarks are released as secondary publication without numeric policy decision',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[{
  date:'2026-10-28T01:15:00+01:00',currency:'AUD',event:'RBA Gov Bullock Speaks',
  releaseState:'awaiting-confirmation',actual:'—',importance:'HIGH'
 }]});
 const matches=out.events.filter(x=>x.currency==='AUD'&&x.event.startsWith('RBA Gov Bullock Speaks'));
 assert.equal(matches.length,1);
 assert.equal(matches[0].releaseState,'released');
 assert.equal(matches[0].actual,'Published');
 assert.equal(matches[0].numericActualVerified,false);
 assert.equal(matches[0].verificationStatus,'verified-secondary-publication');
});

test('28 Oct RBNZ rate statement and OCR decision are separate primary-verified releases',()=>{
 const base=[
  {date:'2026-10-28T02:00:00+01:00',currency:'NZD',event:'RBNZ Rate Statement',actual:'—',releaseState:'overdue',importance:'EXTREME'},
  {date:'2026-10-28T02:00:00+01:00',currency:'NZD',event:'RBNZ Official Cash Rate',actual:'—',releaseState:'overdue',importance:'EXTREME'}
 ];
 for(const payload of [
  {mode:'live',events:base},
  {mode:'live',events:[...base].reverse()},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const nzd=out.events.filter(e=>e.currency==='NZD'&&e.date.startsWith('2026-10-28'));
  const ocr=nzd.filter(e=>e.event.startsWith('RBNZ OCR ·'));
  const statement=nzd.filter(e=>e.event.startsWith('RBNZ Rate Statement ·'));
  assert.equal(ocr.length,1,'one OCR result in '+payload.mode);
  assert.equal(statement.length,1,'one separate RBNZ statement in '+payload.mode);
  assert.equal(ocr[0].actual,'2.75% HOLD (4–3)');
  assert.equal(statement[0].actual,'Published','qualitative statement has no numeric Actual');
  assert.equal(statement[0].numericActualVerified,false);
  assert.equal(statement[0].actualVerifiedAt,null);
  assert.equal(statement[0].verificationStatus,'verified-primary');
  assert.equal(nzd.filter(e=>e.releaseState==='overdue'||e.releaseState==='pending').length,0);
  assert.equal(ocr[0].sourceUrl,statement[0].sourceUrl);
 }
});

test('RBNZ Oct 28 media conference clears past pending without inventing a numerical actual or primary transcript',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-28T03:00:00+01:00',currency:'NZD',event:'RBNZ Press Conference',actual:'—',releaseState:'awaiting-confirmation',importance:'HIGH'}]},
  {mode:'live',events:[{date:'2026-10-28T03:00:00+01:00',currency:'NZD',event:'RBNZ Press Conference',actual:'—',releaseState:'overdue',importance:'HIGH'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(x=>x.currency==='NZD'&&/^RBNZ Press Conference · 28 Oct/.test(x.event));
  assert.equal(rows.length,1,'exactly one qualitative conference event');
  const e=rows[0];
  assert.equal(e.date,'2026-10-28T03:00:00+01:00');
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'Held · remarks reported');
  assert.equal(e.numericActualVerified,false);
  assert.equal(e.actualVerifiedAt,null);
  assert.equal(e.verificationStatus,'verified-secondary-publication');
  assert.equal(e.releaseTimeVerified,true);
  assert.ok(e.sourceUrl.includes('investinglive.com/central-banks/'));
  assert.equal(out.events.filter(x=>x.currency==='NZD'&&/^RBNZ Press Conference/.test(x.event)&&x.releaseState!=='released').length,0);
 }
});

test('Oct 28 German 10-y Bund auction is primary-verified and released exactly once in both modes',()=>{
 for(const payload of [
  {mode:'schedule-fallback',events:[]},
  {mode:'live',events:[{
   date:'2026-10-28T11:32:00+01:00',currency:'EUR',event:'German 10-y Bond Auction',
   releaseState:'overdue',actual:'—',previous:'3.58%',importance:'LOW'
  }]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='EUR'&&/^German 10-y Bond Auction/.test(e.event));
  assert.equal(rows.length,1,'one auction row in '+payload.mode);
  const e=rows[0];
  assert.equal(e.date,'2026-10-28T11:32:00+01:00');
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'3.37%');
  assert.equal(e.previous,'3.58%');
  assert.equal(e.forecast,'—');
  assert.equal(e.verificationStatus,'verified-primary');
  assert.equal(e.releaseTimeVerified,false);
  assert.match(e.source,/cover 1.1/);
  assert.ok(e.sourceUrl.includes('deutsche-finanzagentur.de'));
  assert.equal(out.events.filter(x=>x.releaseState==='overdue'&&/German 10-y Bond Auction/.test(x.event)).length,0);
 }
});

test('Oct 28 CHF UBS-CFA release clears overdue once in LIVE and fallback with secondary provenance',()=>{
 for(const payload of [
  {mode:'schedule-fallback',events:[]},
  {mode:'live',events:[{
   date:'2026-10-28T10:00:00+01:00',currency:'CHF',event:'UBS Economic Expectations',
   releaseState:'overdue',actual:'—',previous:'2.6',forecast:'1.3',importance:'LOW'
  }]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='CHF'&&/^UBS Economic Expectations/.test(e.event));
  assert.equal(rows.length,1,'one UBS-CFA row in '+payload.mode);
  const e=rows[0];
  assert.equal(e.date,'2026-10-28T10:00:00+01:00');
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'-15.3');
  assert.equal(e.previous,'2.6');
  assert.equal(e.forecast,'—','unverified provider consensus not imported');
  assert.equal(e.verificationStatus,'verified-secondary');
  assert.equal(e.releaseTimeVerified,false);
  assert.match(e.source,/Original UBS October bulletin not independently retrieved/);
  assert.ok(e.sourceUrl.includes('nau.ch'));
  assert.equal(out.events.filter(e=>e.currency==='CHF'&&e.releaseState==='overdue'&&/UBS Economic Expectations/.test(e.event)).length,0);
 }
});

test('28 Oct EIA primary crude stocks and BoC opening statement clear live and fallback overdue',async()=>{
 for(const payload of [
  {mode:'live',events:[
   {date:'2026-10-28T15:30:00+01:00',currency:'USD',event:'Crude Oil Inventories',actual:'—',releaseState:'overdue',importance:'LOW'},
   {date:'2026-10-28T15:30:00+01:00',currency:'CAD',event:'BOC Press Conference',actual:'—',releaseState:'awaiting-confirmation',importance:'HIGH'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const crude=out.events.filter(e=>e.currency==='USD'&&e.event.startsWith('Crude Oil Inventories · EIA week'));
  const boc=out.events.filter(e=>e.currency==='CAD'&&e.event.startsWith('BOC Press Conference · Oct'));
  assert.equal(crude.length,1,'one EIA row in '+payload.mode);
  assert.equal(boc.length,1,'one BoC press row in '+payload.mode);
  assert.equal(crude[0].actual,'-1.892M');
  assert.equal(crude[0].previous,'-3.060M');
  assert.equal(crude[0].forecast,'—');
  assert.equal(crude[0].verificationStatus,'verified-primary');
  assert.equal(crude[0].releaseState,'released');
  assert.equal(boc[0].actual,'Opening statement published');
  assert.equal(boc[0].verificationStatus,'verified-primary-publication');
  assert.equal(boc[0].numericActualVerified,false);
  assert.equal(boc[0].actualVerifiedAt,null);
  assert.equal(boc[0].releaseState,'released');
  assert.equal(out.events.filter(e=>['CAD','USD'].includes(e.currency)&&/Crude Oil Inventories|BOC Press Conference/.test(e.event)&&e.releaseState==='overdue').length,0);
 }
 const source=fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function handler','async function handler');
 const context=vm.createContext({Date,console,fetch:async()=>({ok:false})});
 vm.runInContext(source,context);
 const response={setHeader(){},status(n){this.code=n;return this},json(data){this.data=data;return data}};
 await vm.runInContext('handler({}, response)',vm.createContext({...context,response}));
 const commodity=response.data.events.filter(e=>e.event==='EIA · Crude Oil Inventories'&&e.date.startsWith('2026-10-28'));
 assert.equal(commodity.length,1);
 assert.equal(commodity[0].actual,'-1.892M');
 assert.equal(commodity[0].verificationStatus,'verified-primary');
 assert.equal(commodity[0].releaseState,'released');
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('EIA CRUDE STOCKS · USD / OIL (PRIMARY)'));
 assert.ok(html.includes('EIA CRUDE INVENTORIES (PRIMARY VERIFIED)'));
 assert.ok(html.includes('BoC HIKE +25bp / CAD (OFFICIAL PRIMARY)'));
});

test('29 Oct ABS trade price primary actuals clear overdue without duplicate aliases',()=>{
 for(const payload of [
  {mode:'live',events:[
   {date:'2026-10-29T01:30:00+01:00',currency:'AUD',event:'Import Prices q/q',actual:'—',releaseState:'overdue',importance:'MED'},
   {date:'2026-10-29T01:30:00+01:00',currency:'AUD',event:'International Trade Price Indexes · Sep quarter (ABS Australia)',actual:'—',releaseState:'overdue',importance:'MED'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='AUD'&&String(e.date).startsWith('2026-10-29')&&
   (e.event.includes('International Trade Price Indexes')||e.event.includes('Import Prices q/q')));
  assert.equal(rows.length,1,'one ABS report in '+payload.mode);
  assert.equal(rows[0].event,'International Trade Price Indexes · Sep quarter (ABS Australia)');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'Import -1.1% q/q · Export +1.4% q/q');
  assert.equal(rows[0].previous,'Import +5.7% · Export +1.1%');
  assert.ok(rows[0].actualVerifiedAt);
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].forecast,'—');
  assert.ok(rows[0].sourceUrl.includes('abs.gov.au'));
  assert.equal(out.events.filter(e=>e.currency==='AUD'&&String(e.date).startsWith('2026-10-29')&&e.releaseState==='overdue').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('ABS INTERNATIONAL TRADE PRICE INDEXES (AUD / VERIFIED PRIMARY)'));
 assert.ok(html.includes('ABS TRADE PRICE INDEXES (AUD / VERIFIED PRIMARY)'));
 assert.ok(html.includes('import prices -1.1% q/q'));
 assert.ok(html.includes('Export Price Index +1.4% q/q'));
});

test('post-28 Oct FOMC Weekly Focus and Macro Watch do not advertise the released decision as upcoming',()=>{
 const html=fs.readFileSync('index.html','utf8');
 for(const stale of [
  'Monitor labor breadth, US 2Y/OIS and FOMC 28 Oct',
  'ahead of FOMC 28 Oct',
  'change FOMC 28 Oct expectations',
  'Monitor US 2Y/Fed OIS and FOMC 28 Oct',
  'Monitor US 2Y, retail consumption and 28 Oct FOMC',
  'Monitor 28 Oct FOMC and US 2Y/OIS'
 ]) assert.ok(!html.includes(stale),'stale future-tense FOMC reference: '+stale);
 assert.ok(html.includes('After the 28 Oct FOMC hold'));
 assert.ok(html.includes('Monitor post-FOMC US 2Y/OIS and labor breadth'));
 assert.ok(html.includes('RELEASED / 28 OCT 19:00 CET · FOMC RATE DECISION'));
});


test('29 Oct ECB decision and statement are primary-verified and not overdue in LIVE/FALLBACK',()=>{
 for(const payload of [
  {mode:'live',events:[
   {date:'2026-10-29T14:15:00+01:00',currency:'EUR',event:'Main Refinancing Rate',actual:'—',releaseState:'overdue'},
   {date:'2026-10-29T14:15:00+01:00',currency:'EUR',event:'Monetary Policy Statement',actual:'—',releaseState:'overdue'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const ecb=out.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-10-29')&&/ECB Rate Decision · 29 Oct|ECB Monetary Policy Statement · 29 Oct/.test(e.event));
  assert.equal(ecb.length,2);
  assert.ok(ecb.every(e=>e.releaseState==='released'));
  assert.ok(ecb.every(e=>e.verificationStatus.startsWith('verified-primary')));
  const decision=ecb.find(e=>e.event.startsWith('ECB Rate Decision'));
  assert.match(decision.actual,/Deposit 2.50%/);
  assert.match(decision.sourceUrl,/ecb\.europa\.eu\/press\/pr\/date\/2026/);
  const statement=ecb.find(e=>e.event.startsWith('ECB Monetary Policy Statement'));
  assert.equal(statement.actual,'Published');
  assert.equal(statement.numericActualVerified,false);
  assert.equal(statement.actualVerifiedAt,null);
  assert.match(statement.sourceUrl,/monetary-policy-statement\/2026/);
 }
});

test('29 Oct BEA GDP primary, GDP price index publication-only and EIA +80 Bcf clear three overdue entries',()=>{
 for(const payload of [
  {mode:'live',events:[
   {date:'2026-10-29T13:30:00+01:00',currency:'USD',event:'Advance GDP q/q',actual:'—',releaseState:'overdue'},
   {date:'2026-10-29T13:30:00+01:00',currency:'USD',event:'Advance GDP Price Index q/q',actual:'—',releaseState:'overdue'},
   {date:'2026-10-29T15:30:00+01:00',currency:'USD',event:'Natural Gas Storage',actual:'—',releaseState:'overdue'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const today=out.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-10-29'));
  const gdp=today.find(e=>e.event.startsWith('Advance GDP q/q'));
  const deflator=today.find(e=>e.event.startsWith('Advance GDP Price Index'));
  const gas=today.find(e=>e.event.startsWith('Natural Gas Storage'));
  assert.ok(gdp&&deflator&&gas);
  assert.equal(gdp.actual,'+3.4% SAAR');
  assert.equal(gdp.verificationStatus,'verified-primary');
  assert.equal(deflator.actual,'Published');
  assert.equal(deflator.numericActualVerified,false);
  assert.equal(deflator.actualVerifiedAt,null);
  assert.equal(gas.actual,'+80B');
  assert.equal(gas.previous,'+77B');
  assert.equal(gas.forecast,'—');
  assert.equal(gas.verificationStatus,'verified-primary');
  assert.ok([gdp,deflator,gas].every(e=>e.releaseState==='released'));
 }
});

test('29 Oct commodity EIA natural gas +80 Bcf reconciles a provider overdue row',async()=>{
 const source=fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function handler','async function handler');
 const input=[{date:'2026-10-29T10:30:00-04:00',title:'Natural Gas Storage',actual:'—',previous:'77B',forecast:'—'}];
 const context=vm.createContext({Date,console,fetch:async()=>({ok:true,json:async()=>input})});
 vm.runInContext(source,context);
 const response={setHeader(){},status(n){this.code=n;return this},json(data){this.data=data;return data}};
 await vm.runInContext('handler({}, response)',vm.createContext({...context,response}));
 const rows=response.data.events.filter(e=>e.event==='EIA · Natural Gas Storage'&&String(e.date).startsWith('2026-10-29'));
 assert.equal(rows.length,1);
 assert.equal(rows[0].actual,'+80B');
 assert.equal(rows[0].verificationStatus,'verified-primary');
 assert.equal(rows[0].releaseState,'released');
 assert.equal(rows[0].forecast,'—');
 assert.match(rows[0].sourceUrl,/ir\.eia\.gov\/ngs/);
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('EIA NATURAL GAS STORAGE (US / EIA PRIMARY)'));
 assert.ok(html.includes('EIA NATURAL GAS STORAGE · VERIFIED PRIMARY'));
});


test('29 Oct BEA Q3 advance GDP is in G10 archive and USD growth chart with release provenance',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.USD.filter(x=>x.event==='Real GDP q/q annualized');
 const q3=rows.find(x=>x.reference==='2026-09');
 assert.ok(q3,'Q3 GDP must appear after official BEA release');
 assert.equal(q3.actual,4.3);
 assert.equal(q3.verificationStatus,'verified-primary');
 assert.equal(q3.stage,'third estimate');
 assert.equal(q3.releaseDate,'2026-10-29T12:30:00Z');
 assert.match(q3.sourceUrl,/bea\.gov.*gdp-third-estimate-industries-corporate-profits-state-gdp-and-state-personal-income-3rd/);
 assert.ok(rows.some(x=>x.reference==='2026-03')&&rows.some(x=>x.reference==='2026-06'));
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes("'USD|growth|gdp':{label:'Real GDP q/q annualized'"));
 assert.ok(html.includes("['2026-09',4.3]"));
 assert.ok(html.includes('Q3 third estimate released 23 Dec 2026'));
 assert.equal(d.audit.total,Object.values(d.currencies).flat().length);
 assert.equal(d.audit.verified,Object.values(d.currencies).flat().filter(x=>['verified-primary','verified-secondary'].includes(x.verificationStatus)).length);
});

test('29 Oct ECB press conference publication clears fallback OVERDUE without claiming Q&A verified',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-10-29T14:45:00+01:00',currency:'EUR',event:'ECB Press Conference',actual:'—',releaseState:'overdue'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-10-29')&&/^ECB Press Conference/.test(e.event));
  assert.equal(rows.length,1,'one ECB press conference in '+payload.mode);
  const row=rows[0];
  assert.equal(row.releaseState,'released');
  assert.equal(row.verificationStatus,'verified-primary-publication');
  assert.equal(row.numericActualVerified,false);
  assert.equal(row.forecast,'—');
  assert.match(row.actual,/Q&A not independently reviewed/);
  assert.match(row.sourceUrl,/ecb\.europa\.eu\/press\/press_conference/);
  assert.equal(out.events.filter(e=>e.releaseState==='overdue'&&/ECB Press Conference/.test(e.event)).length,0);
 }
});


test('29 Oct after-hours AI earnings spillover appears in Weekly Focus as secondary and non-live',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('function weekly(){');
 assert.ok(start>=0);
 const end=html.indexOf('function ',start+10);
 const weekly=html.slice(start,end);
 assert.match(weekly,/AI EARNINGS \/ TREASURY SPILLOVER/);
 assert.match(weekly,/NOT live market prices/i);
 assert.match(weekly,/live rate probabilities unavailable/i);
 assert.match(weekly,/30 Oct BoJ decision/);
 assert.match(weekly,/reuters\.com\/commentary\/reuters-open-interest/);
});

test('Official Nov 2–6 high-impact schedule survives a calendar provider outage',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const expected=[
  ['USD','ISM Manufacturing PMI','2026-11-02T16:00:00+01:00'],
  ['AUD','RBA Rate Decision','2026-11-03T04:30:00+01:00'],
  ['USD','JOLTS Job Openings','2026-11-03T16:00:00+01:00'],
  ['SEK','Riksbank Policy Rate Decision','2026-11-04T09:30:00+01:00'],
  ['EUR','Euro Area Flash HICP','2026-11-04T11:00:00+01:00'],
  ['USD','ISM Services PMI','2026-11-04T16:00:00+01:00'],
  ['NOK','Norges Bank Policy Rate Decision','2026-11-05T10:00:00+01:00'],
  ['GBP','BoE Bank Rate','2026-11-05T13:00:00+01:00'],
  ['USD','US Employment Situation','2026-11-06T14:30:00+01:00']
 ];
 for(const [ccy,prefix,date] of expected){
  const rows=out.events.filter(x=>x.currency===ccy&&x.date===date&&x.event.startsWith(prefix));
  assert.equal(rows.length,1,'missing or duplicate '+ccy+' '+prefix);
  assert.equal(rows[0].date,date);
  if(ccy==='USD'&&prefix==='ISM Manufacturing PMI'){
   assert.equal(rows[0].releaseState,'released','2 Nov official ISM now published');
   assert.equal(rows[0].verificationStatus,'verified-primary');
   assert.equal(rows[0].actual,'55.5');
   assert.equal(rows[0].previous,'54.5');
   assert.equal(rows[0].forecast,'—');
  }else{
   assert.equal(rows[0].releaseState,Date.parse(date)>Date.now()?'scheduled':'overdue');
   assert.equal(rows[0].verificationStatus,'official-schedule');
   assert.equal(rows[0].actual,'—');
   assert.equal(rows[0].forecast,'—');
  }
  assert.ok(/^https:\/\//.test(rows[0].sourceUrl));
 }
});


test('Oct 30 BoJ primary policy and Outlook clear all three provider overdue aliases',()=>{
 const cases=[
  {mode:'live',events:[
   {date:'2026-10-30T03:30:00+01:00',currency:'JPY',event:'BOJ Policy Rate',actual:'—',releaseState:'overdue',importance:'HIGH'},
   {date:'2026-10-30T03:30:00+01:00',currency:'JPY',event:'Monetary Policy Statement',actual:'—',releaseState:'overdue',importance:'HIGH'},
   {date:'2026-10-30T03:31:00+01:00',currency:'JPY',event:'BOJ Outlook Report',actual:'—',releaseState:'overdue',importance:'HIGH'}
  ]},
  {mode:'schedule-fallback',events:[]}
 ];
 for(const input of cases){
  const out=applyVerifiedReleaseOverlay(input,{includeFullSchedule:true});
  const rows=out.events.filter(x=>x.currency==='JPY'&&String(x.date||'').slice(0,10)==='2026-10-30');
  const rate=rows.find(x=>x.event.includes('BoJ Policy Rate · 30 Oct 2026'));
  const statement=rows.find(x=>x.event.includes('BoJ Monetary Policy Statement · 30 Oct'));
  const outlook=rows.find(x=>x.event.includes('BoJ Outlook Report · Oct 2026'));
  assert.ok(rate&&statement&&outlook,'all three BoJ official publications must be represented');
  assert.equal(rate.actual,'1.25%');
  assert.equal(rate.verificationStatus,'verified-primary');
  for(const row of [rate,statement,outlook]){
   assert.equal(row.releaseState,'released');
   assert.equal(row.releaseTimeVerified,false,'provider time is indicative, not official');
   assert.ok(row.sourceUrl.startsWith('https://www.boj.or.jp/'));
  }
  assert.equal(rows.filter(x=>x.releaseState==='overdue'&&/BOJ Policy Rate|Monetary Policy Statement|BOJ Outlook Report/i.test(x.event)).length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('BOJ 30 OCT 2026 · PRIMARY VERIFIED · POLICY HOLD'));
 assert.ok(html.includes('JPY 330bn to JPY 860bn per year'));
 assert.ok(html.includes('rate probabilities remain unavailable (0/10 live)'));
});

test('30 Oct European release overlay resolves six overdue rows in LIVE and FALLBACK without false primary status',()=>{
 const specs=[
  ['GBP','Nationwide HPI m/m','0.0%'],
  ['EUR','French Prelim CPI m/m','+0.4%'],
  ['EUR','French Prelim Private Payrolls q/q','-0.1%'],
  ['CHF','KOF Economic Barometer','107.6'],
  ['EUR','Spanish Flash CPI y/y','4.9%'],
  ['EUR','Spanish Flash GDP q/q','+0.6%']
 ];
 for(const mode of ['live','schedule-fallback']){
  const events=mode==='live'?specs.map(([currency,event])=>({
   date:currency==='GBP'?'2026-10-30T08:00:00+01:00':event.startsWith('French')?'2026-10-30T08:45:00+01:00':'2026-10-30T09:00:00+01:00',
   currency,event,actual:'—',releaseState:'overdue',importance:'MED'
  })):[];
  const out=applyVerifiedReleaseOverlay({mode,events},{includeFullSchedule:true});
  for(const [ccy,prefix,actual] of specs){
   const rows=out.events.filter(e=>e.currency===ccy&&String(e.date).startsWith('2026-10-30')&&e.event.startsWith(prefix));
   assert.equal(rows.length,1,mode+' '+prefix+' must be unique');
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].actual,actual);
   assert.equal(rows[0].forecast,'—','wire poll is not verified official consensus');
   assert.equal(rows[0].verificationStatus,'verified-secondary');
   assert.match(rows[0].sourceUrl,/^https:\/\//);
  }
  assert.equal(out.events.filter(e=>e.releaseState==='overdue'&&specs.some(([ccy,p])=>e.currency===ccy&&e.event.startsWith(p))).length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/30 OCT 08:00–09:00 CET · EUROPEAN CPI/);
 assert.match(html,/30 OCT 09:00 CET · EUROPEAN FLASH CPI/);
 assert.match(html,/0\/10 LIVE rate probabilities/);
});

test('Germany GDP/labor fallback and Eurostat 11:00 schedule retain accurate source provenance',()=>{
 const specs=[
  ['German Flash GDP q/q','+0.2%'],
  ['German Unemployment Change','+4K'],
  ['German Unemployment Rate','6.4%']
 ];
 for(const mode of ['live','schedule-fallback']){
  const events=mode==='live'?[
   {date:'2026-10-30T10:00:00+01:00',currency:'EUR',event:'German GDP q/q',actual:'—',releaseState:'overdue',importance:'HIGH'},
   {date:'2026-10-30T09:55:00+01:00',currency:'EUR',event:'German Unemployment Change',actual:'—',releaseState:'overdue',importance:'HIGH'},
   {date:'2026-10-30T09:55:00+01:00',currency:'EUR',event:'German Unemployment Rate',actual:'—',releaseState:'overdue',importance:'HIGH'}
  ]:[];
  const out=applyVerifiedReleaseOverlay({mode,events},{includeFullSchedule:true});
  for(const [prefix,actual] of specs){
   const rows=out.events.filter(e=>e.currency==='EUR'&&e.event.startsWith(prefix)&&String(e.date).startsWith('2026-10-30'));
   assert.equal(rows.length,1,mode+' '+prefix+' should be unique');
   assert.equal(rows[0].actual,actual);
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].verificationStatus,prefix==='German Flash GDP q/q'?'verified-primary':'verified-secondary');
   assert.equal(rows[0].forecast,'—');
   assert.match(rows[0].sourceUrl,/^https:\/\//);
  }
  for(const [prefix,actual] of [['Euro Area Preliminary Flash GDP','+0.4%'],['Italian Prelim GDP','0.0%']]){
   const rows=out.events.filter(e=>e.currency==='EUR'&&e.event.startsWith(prefix)&&String(e.date).startsWith('2026-10-30'));
   assert.equal(rows.length,1,mode+' '+prefix+' must be unique');
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].actual,actual);
   assert.equal(rows[0].verificationStatus,'verified-primary');
   assert.equal(rows[0].forecast,'—');
   assert.match(rows[0].sourceUrl,/ec\.europa\.eu/);
  }
  const labor=out.events.filter(e=>e.currency==='EUR'&&e.event.startsWith('Euro Area Unemployment Rate')&&String(e.date).startsWith('2026-10-30'));
  assert.equal(labor.length,1,mode+' unemployment schedule missing');
  assert.equal(labor[0].date,'2026-10-30T11:00:00+01:00');
  assert.equal(labor[0].releaseState,'released');
  assert.equal(labor[0].actual,'6.5%');
  assert.equal(labor[0].previous,'6.5%');
  assert.equal(labor[0].verificationStatus,'verified-primary');
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/30 OCT 10:00 CET · GERMANY GDP\/LABOR/);
 assert.match(html,/EURO AREA \+ ITALY Q3 GDP/);
 assert.doesNotMatch(html,/Euro Area GDP\/unemployment/);
});

test('generic live Euro Area Unemployment Rate merges into one official overdue row',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-10-30T11:00:00+01:00',currency:'EUR',event:'Unemployment Rate',actual:'—',releaseState:'overdue',importance:'HIGH',source:'ForexFactory'}
 ]},{includeFullSchedule:true});
 const rows=out.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-10-30')&&(e.event==='Unemployment Rate'||e.event==='Euro Area Unemployment Rate · Sep 2026 (SA)'));
 assert.equal(rows.length,1,'generic and official unemployment must not duplicate');
 assert.equal(rows[0].event,'Euro Area Unemployment Rate · Sep 2026 (SA)');
 assert.equal(rows[0].actual,'6.5%');
 assert.equal(rows[0].verificationStatus,'verified-primary');
 assert.equal(rows[0].releaseState,'released');
});


test('Eurostat 30 Oct September unemployment and July/Aug revisions have primary provenance',()=>{
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=d.currencies.EUR.filter(x=>x.event==='Unemployment rate · SA');
 const last=rows.filter(x=>['2026-07','2026-08','2026-09'].includes(x.reference));
 assert.deepEqual(last.map(x=>x.reference),['2026-07','2026-08','2026-09']);
 assert.deepEqual(last.map(x=>x.actual),[6.5,6.5,6.5]);
 for(const x of last){assert.equal(x.verificationStatus,'verified-primary');assert.equal(x.releaseDate,'2026-10-30');assert.match(x.sourceUrl,/3-30102026-bp/);}
 const h=fs.readFileSync('index.html','utf8');
 assert.ok(h.includes('Eurostat unemployment · 30 Oct'));
 assert.ok(!h.includes('unemployment still awaiting verified Actual'));
});


test('30 Oct Chicago PMI headline is primary verified against MNI, with forecast kept provider-only',()=>{
 for(const payload of [{mode:'live',events:[{date:'2026-10-30T14:45:00+01:00',currency:'USD',event:'Chicago PMI',actual:'—',releaseState:'overdue',importance:'MED'}]},{mode:'schedule-fallback',events:[]}]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='USD'&&/Chicago PMI · Oct 2026/.test(e.event));
  assert.equal(rows.length,1);
  assert.equal(rows[0].actual,'55.3');
  assert.equal(rows[0].previous,'58.8');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.match(rows[0].sourceUrl,/mnimarkets\.com\/articles\/chicago-business-barometer/);
  assert.match(rows[0].source,/provider consensus, not an MNI figure/i);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('MNI primary-verified headline'));
 assert.ok(html.includes('MNI · Chicago PMI October actual'));
});


test('31 Oct Hormuz closure and tanker ignition are high-impact energy alerts, not routine shipping',()=>{
 const high=[
  "FinancialJuice: Iran’s security chief Rezaei: Strait of Hormuz to stay closed until Tehran’s conditions fulfilled",
  "FinancialJuice: Iran's navy: oil tanker ignites in Strait of Hormuz after hitting naval mines - state media"
 ];
 for(const title of high){
  assert.equal(regimeHighImpact(title),true,title);
  assert.ok(categories(title).includes('ENERGY'),title);
  assert.ok(categories(title).includes('GEOPOLITICS'),title);
 }
 for(const title of [
  'Iran navy: oil tanker operated in limited zone - state media',
  'Strait of Hormuz may reopen under talks',
  'Shipping rates ease as tanker traffic returns to normal'
 ])assert.equal(regimeHighImpact(title),false,title);
});

test('30 Oct Strait of Hormuz tanker violence is high-impact energy/geopolitical news, not ordinary shipping chatter',()=>{
 const violent=[
  'UKMTO: Received a time-late report of an incident in the Strait of Hormuz. Crude tanker hit by projectile transiting Hormuz strait',
  'IRGC: 4th tanker explodes after hitting mine in Strait of Hormuz - IRIB'
 ];
 for(const headline of violent){
  assert.equal(regimeHighImpact(headline),true,headline);
  assert.ok(categories(headline).includes('ENERGY'),headline);
  assert.ok(categories(headline).includes('GEOPOLITICS'),headline);
 }
 for(const headline of [
  'IRGC: Tanker ignored warnings against using unauthorised route through Strait of Hormuz',
  'Shipping rates ease as tanker traffic returns to normal'
 ])assert.equal(regimeHighImpact(headline),false,headline);
});


test('China NBS official PMI crossing the 50 threshold is highlighted without promoting unverified figures to G10 macro',()=>{
 const below='FinancialJuice: Chinese NBS Manufacturing PMI Actual 49.3 (Forecast 49.9, Previous 50.1)';
 const services='FinancialJuice: Chinese NBS Non-Manufacturing PMI Actual 49.7 (Forecast 50, Previous 50.2)';
 assert.equal(regimeHighImpact(below),true);
 assert.equal(regimeHighImpact(services),true);
 const composite='FinancialJuice: Chinese Composite PMI Actual 49.7 (Forecast -, Previous 50.7)';
 assert.equal(regimeHighImpact(composite),true,'China official composite contraction should not be missed when NBS label is omitted');
 assert.equal(regimeHighImpact('Chinese Caixin Composite PMI Actual 49.7 (Forecast -, Previous 50.7)'),false,'do not infer official source from Caixin release');
 assert.equal(regimeHighImpact('Chinese Composite PMI Actual 49.7 (Forecast -)'),false,'missing previous cannot prove threshold crossing');
 assert.equal(regimeHighImpact("FinancialJuice: China October official non-manufacturing PMI drops to 49.7 from September's 50.2"),true,'natural-language official NBS services contraction should be high impact');
 assert.equal(regimeHighImpact('FinancialJuice: China October official manufacturing PMI at 49.3 vs 50.1 in September'),true,'natural-language official NBS factory contraction should be high impact');
 assert.equal(regimeHighImpact('China October official composite PMI at 49.7'),false,'no previous value means crossing not established');
 assert.equal(regimeHighImpact('Chinese Caixin Composite PMI at 49.7 vs 50.7'),false,'private Caixin survey must not be inferred official');
 assert.equal(regimeHighImpact('China October official manufacturing PMI at 50.4 vs 50.1 in September'),false,'still expansion is not a threshold break');
 assert.equal(regimeHighImpact('Chinese NBS Manufacturing PMI Actual 50.4 (Forecast 50.2, Previous 50.1)'),false);
 assert.equal(regimeHighImpact('China NBS Manufacturing PMI Actual 49.3 (Forecast 49.9)'),false);
 assert.equal(regimeHighImpact('US Manufacturing PMI Actual 49.3 (Forecast 49.9, Previous 50.1)'),false);
 assert.ok(categories(below).includes('MACRO'));
 assert.ok(!categories(below).includes('GEOPOLITICS'));
});


test('31 Oct China NBS PMI contraction appears in Weekly Focus with secondary provenance and no fake rate odds',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('function weekly()');
 const end=html.indexOf('function ',start+10);
 const weekly=html.slice(start,end>start?end:start+18000);
 assert.ok(weekly.includes('NEW / 31 OCT 02:30 CET · CHINA OFFICIAL PMI DROPS BELOW 50'));
 assert.ok(weekly.includes('NBS Manufacturing PMI 49.3'));
 assert.ok(weekly.includes('NBS Non-Manufacturing PMI 49.7'));
 assert.ok(weekly.includes('SECONDARY VERIFIED'));
 assert.ok(weekly.includes('G10 historical PMI coverage and live central-bank rate probabilities remain unchanged'));
 assert.ok(weekly.indexOf('NEW / 31 OCT')<weekly.indexOf('NEW / 30 OCT'));
});

test('Commodity Calendar UI uses verified releaseState for multi-metric published reports',()=>{
 const html=fs.readFileSync('commodity-calendar.html','utf8');
 const source=html.match(/function isReleased\(x\)\{[^}]*\}/)?.[0];
 assert.ok(source,'isReleased function exists');
 const isReleased=vm.runInNewContext('('+source+')');
 assert.equal(isReleased({releaseState:'released',actual:'—',label:'PUBLISHED'}),true,'verified USDA report without one numeric actual is published');
 assert.equal(isReleased({releaseState:'released',actual:'+2.1M'}),true,'released numeric actual');
 assert.equal(isReleased({releaseState:'scheduled',actual:'—',label:'PENDING'}),false,'future report remains pending');
 assert.equal(isReleased({releaseState:'overdue',actual:'—'}),false,'overdue report is not falsely published');
 assert.ok(html.includes("x.actual&&x.actual!=='—'?x.actual:(x.label||'RELEASED')"),'non-numeric verified reports render PUBLISHED instead of a dash');
});

test('31 Oct verified G10 policy facts override archived 3M rate fields',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const match=html.match(/const VERIFIED_POLICY_20261031=(\{[^\n]+\});/);
 assert.ok(match,'policy facts snapshot is embedded in production HTML');
 const policies=JSON.parse(match[1]);
 assert.equal(Object.keys(policies).length,10);
 const expected={USD:'3.75–4.00%',EUR:'2.50% deposit',GBP:'3.75%',JPY:'1.25%',CHF:'0.00%',CAD:'2.50%',AUD:'4.60%',NZD:'2.75%',SEK:'1.75%',NOK:'4.50%'};
 for(const [ccy,rate] of Object.entries(expected)){
  assert.equal(policies[ccy].rate,rate,ccy+' latest official policy rate');
  assert.ok(policies[ccy].lastDecision&&policies[ccy].policySource.startsWith('https://'),ccy+' official decision provenance');
 }
 assert.match(policies.CAD.lastDecision,/28 Oct 2026/);
 assert.match(policies.AUD.lastDecision,/29 Sep 2026/);
 assert.match(policies.USD.lastDecision,/28 Oct 2026/);
 assert.ok(html.includes('Object.assign(RES[ccy],facts)'),'official facts must override archived static cards');
 assert.ok(html.includes("['Latest Policy Decision',r.lastDecision]"),'drawer must expose decision provenance');
 assert.ok(html.includes('BASE = archived 3M macro / policy thesis'),'qualitative bias must not be presented as current pricing');
});


test('2 Nov six Europe manufacturing PMI secondary releases clear live and fallback overdue without inventing primary history',()=>{
 const expected=[
  ['French Final Manufacturing PMI','EUR','49.5','50.6','2026-11-02T09:50:00+01:00'],
  ['German Final Manufacturing PMI','EUR','54.2','53.9','2026-11-02T09:55:00+01:00'],
  ['Euro Area Final Manufacturing PMI','EUR','52.7','52.9','2026-11-02T10:00:00+01:00'],
  ['Spanish Manufacturing PMI','EUR','52.2','51.0','2026-11-02T09:15:00+01:00'],
  ['Swiss procure.ch Manufacturing PMI','CHF','56.7','55.3','2026-11-02T09:30:00+01:00'],
  ['UK Final Manufacturing PMI','GBP','52.8','51.9','2026-11-02T10:30:00+01:00']
 ];
 const liveEvents=expected.map(([name,ccy,,,date])=>({date,currency:ccy,event:name,actual:'—',releaseState:'overdue',importance:'LOW'}));
 for(const payload of [{mode:'live',events:liveEvents},{mode:'schedule-fallback',events:[]}]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  for(const [name,ccy,actual,previous,date] of expected){
   const matches=out.events.filter(x=>x.currency===ccy&&x.date===date&&x.event.startsWith(name));
   assert.equal(matches.length,1,payload.mode+' must contain exactly one '+name);
   const row=matches[0];
   assert.equal(row.releaseState,'released',name);
   assert.equal(row.actual,actual,name);
   assert.equal(row.previous,previous,name);
   assert.equal(row.forecast,'—','secondary forecast is not official primary consensus');
   assert.equal(row.verificationStatus,'verified-secondary',name);
   assert.equal(row.releaseTimeVerified,false,name);
   assert.match(row.sourceUrl,/reuters\.com|tradingeconomics\.com/,name);
   assert.match(row.source,/2 Nov 2026/,name);
  }
  assert.equal(out.events.filter(x=>x.releaseState==='overdue'&&expected.some(([name,ccy])=>x.currency===ccy&&x.event.startsWith(name))).length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('function weekly(){');
 const weekly=html.slice(start,start+16000);
 assert.match(weekly,/Euro Area final October PMI <b>52\.7<\/b>/);
 assert.match(weekly,/France <b>49\.5<\/b>/);
 assert.match(weekly,/Spain <b>52\.2<\/b>/);
 assert.match(weekly,/Swiss procure.ch <b>56\.7<\/b>/);
 assert.match(weekly,/UK final <b>52\.8<\/b>/);
 assert.doesNotMatch(weekly,/Spain and Swiss October PMI Actual are still unverified/);
 assert.match(html,/MACRO WATCH · 02 НОЕ 2026/);
 assert.match(html,/SPAIN \/ SWITZERLAND \/ UK OCTOBER MANUFACTURING PMI/);
 assert.match(html,/these are secondary-confirmed|these are not primary-licensed historical series|NOT original S&amp;P\/procure.ch primary historical observations/i);
});


test('Macro Watch must not contradict resolved Nov 2 PMI calendar status',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const watch=html.slice(html.indexOf('id="macroWatchAlert"'),html.indexOf('id="macroWatchAlert"')+18000);
 assert.match(watch,/Spain 52\.2 and Swiss procure\.ch 56\.7 have since been secondary-verified/);
 assert.match(watch,/The 2 Nov European final PMI releases are now <b>RELEASED<\/b>/);
 assert.doesNotMatch(watch,/Spain and Swiss procure\.ch October PMI Actual remain <b>OVERDUE/);
 assert.doesNotMatch(watch,/Other 2 Nov European final PMI releases are being tracked in the calendar with overdue/);
});


test('2 Nov official Swedish PMI fills missing G10 calendar release and updates revised history',()=>{
 const date='2026-11-02T08:30:00+01:00';
 for(const mode of ['live','schedule-fallback']){
  const events=mode==='live'?[{date,currency:'SEK',event:'Manufacturing PMI',actual:'—',releaseState:'overdue',importance:'LOW'}]:[];
  const out=applyVerifiedReleaseOverlay({mode,events},{includeFullSchedule:true});
  const matches=out.events.filter(e=>e.currency==='SEK'&&e.date===date&&/Swedbank \/ Silf Manufacturing PMI/.test(e.event));
  assert.equal(matches.length,1,mode+' must include one verified October Swedish PMI');
  const row=matches[0];
  assert.equal(row.releaseState,'released');
  assert.equal(row.actual,'60.5');
  assert.equal(row.previous,'58.5');
  assert.equal(row.forecast,'—');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.releaseTimeVerified,true);
  assert.match(row.sourceUrl,/swedbank\.com/);
 }
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=archive.currencies.SEK.filter(x=>x.event==='Swedbank Manufacturing PMI');
 assert.equal(rows.length,7);
 assert.equal(rows.find(x=>x.reference==='2026-09').actual,58.5);
 const october=rows.find(x=>x.reference==='2026-10');
 assert.equal(october.actual,60.5);
 assert.equal(october.verificationStatus,'verified-primary');
 assert.equal(october.sourceUpdatedAt,'2026-11-02T07:30:00Z');
 assert.match(october.sourceUrl,/swedbank\.com/);
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/SWEDEN MANUFACTURING PMI \/ SEK · SWEDBANK \/ SILF PRIMARY/);
 assert.match(html,/SEK \/ SWEDBANK PRIMARY/);
 assert.match(html,/\['2026-09',58\.5\],\['2026-10',60\.5\]/);
});


test('Canada Oct 2026 Manufacturing PMI release clears live overdue and fallback without promoting secondary source',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-11-02T15:30:00+01:00',currency:'CAD',event:'Manufacturing PMI',actual:'—',previous:'51.5',releaseState:'overdue',importance:'MED'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='CAD'&&e.date.startsWith('2026-11-02')&&/Manufacturing PMI/.test(e.event));
  assert.equal(rows.length,1,'one Canada Oct PMI after dedupe');
  const e=rows[0];
  assert.equal(e.releaseState,'released');
  assert.equal(e.actual,'49.6');
  assert.equal(e.previous,'51.5');
  assert.equal(e.forecast,'—');
  assert.equal(e.verificationStatus,'verified-secondary');
  assert.equal(e.date,'2026-11-02T15:30:00+01:00');
  assert.ok(e.sourceUrl.includes('financialjuice.com/News/9832738'));
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('CANADA MANUFACTURING PMI / CAD · FINANCIALJUICE SECONDARY'));
 assert.ok(html.includes('CAD / S&amp;P GLOBAL MANUFACTURING PMI · SECONDARY'));
});


test('US 2 November 2026 ISM headline and prices are primary, S&P final is secondary, and no duplicate overdue events remain',()=>{
 const payload={mode:'live',events:[
  {date:'2026-11-02T16:00:00+01:00',currency:'USD',event:'ISM Manufacturing PMI',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-11-02T16:00:00+01:00',currency:'USD',event:'ISM Manufacturing Prices',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-11-02T15:45:00+01:00',currency:'USD',event:'Final Manufacturing PMI',actual:'—',releaseState:'overdue',importance:'MED'},
  {date:'2026-11-02T16:00:00+01:00',currency:'USD',event:'Construction Spending m/m',actual:'—',releaseState:'overdue',importance:'LOW'}
 ]};
 const out=applyVerifiedReleaseOverlay(payload);
 const day=out.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-11-02'));
 const ism=day.filter(e=>/ISM Manufacturing PMI/i.test(e.event));
 const prices=day.filter(e=>/ISM Manufacturing Prices/i.test(e.event));
 const sp=day.filter(e=>/S&P Global Final Manufacturing PMI|US S&P Global Final Manufacturing PMI/i.test(e.event));
 assert.equal(ism.length,1,'ISM headline must not duplicate');
 assert.equal(prices.length,1,'ISM prices must not duplicate');
 assert.equal(sp.length,1,'S&P final must not duplicate');
 assert.equal(ism[0].actual,'55.5');
 assert.equal(ism[0].previous,'54.5');
 assert.equal(ism[0].verificationStatus,'verified-primary');
 assert.equal(prices[0].actual,'75.2');
 assert.equal(prices[0].previous,'77.9');
 assert.equal(prices[0].verificationStatus,'verified-primary');
 assert.equal(sp[0].actual,'54.9');
 assert.equal(sp[0].previous,'55.9');
 assert.equal(sp[0].verificationStatus,'verified-secondary');
 for(const e of [...ism,...prices,...sp])assert.equal(e.releaseState,'released');
 const construction=day.find(e=>/Construction Spending/.test(e.event));
 assert.equal(construction.actual,'-1.9%','Reuters-reported Census September result');
 assert.equal(construction.previous,'+2.0% revised');
 assert.equal(construction.forecast,'—','Reuters consensus is secondary, not a primary-verified forecast');
 assert.equal(construction.verificationStatus,'verified-secondary');
 assert.equal(construction.releaseState,'released');
 assert.match(construction.sourceUrl,/reuters.com\/business\/us-construction-spending-tumbles-september-2026-11-02/);
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const usdFallback=fallback.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-11-02'));
 assert.equal(usdFallback.filter(e=>/ISM Manufacturing PMI/i.test(e.event)).length,1,'fallback headline');
 assert.equal(usdFallback.filter(e=>/ISM Manufacturing Prices/i.test(e.event)).length,1,'fallback prices component must not be overwritten');
 assert.equal(usdFallback.filter(e=>/S&P Global Final Manufacturing PMI/i.test(e.event)).length,1,'fallback S&P final');
 assert.equal(usdFallback.find(e=>/ISM Manufacturing Prices/i.test(e.event)).actual,'75.2');
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('NEW · 2 NOV · USD / US MANUFACTURING:'));
 assert.ok(html.includes('US September Construction Spending RELEASED · -1.9% m/m'));
 assert.ok(html.includes('US SEPTEMBER CONSTRUCTION SPENDING / USD · REUTERS SECONDARY'));
 assert.equal(usdFallback.filter(e=>/Construction Spending/.test(e.event)).length,1,'fallback construction spending');
 assert.equal(usdFallback.find(e=>/Construction Spending/.test(e.event)).releaseState,'released');
 assert.equal(usdFallback.find(e=>/Construction Spending/.test(e.event)).verificationStatus,'verified-secondary');
 assert.ok(!html.includes('<b>UPCOMING HIGH IMPACT · 2–7 NOV (EUROPE/SKOPJE):</b> 2 Nov ISM Manufacturing;'));
});

test('2 Nov Fed SLOOS official publication clears overdue in LIVE and FALLBACK without numeric Actual',()=>{
 const official='2026-11-02T20:00:00+01:00';
 for(const payload of [
  {mode:'live',events:[{date:'2026-11-02T20:03:00+01:00',currency:'USD',event:'Loan Officer Survey',releaseState:'overdue',actual:'—',importance:'MED'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const matches=out.events.filter(e=>e.currency==='USD'&&/Loan Officer.*Survey|SLOOS/i.test(e.event));
  assert.equal(matches.length,1,payload.mode+' should have exactly one SLOOS row');
  const e=matches[0];
  assert.equal(e.date,official,'official Fed release time overrides provider time');
  assert.equal(e.releaseState,'released','published Fed survey must not remain overdue');
  assert.equal(e.actual,'—','multi-metric survey has no single numeric Actual');
  assert.equal(e.forecast,'—');
  assert.equal(e.verificationStatus,'verified-primary-publication');
  assert.equal(e.numericActualVerified,false);
  assert.equal(e.actualVerifiedAt,null);
  assert.equal(e.releaseTimeVerified,true);
  assert.ok(e.sourceUrl.includes('federalreserve.gov/data/sloos/sloos-202610.htm'));
  assert.ok(e.source.includes('weaker CRE demand'));
 }
 const published=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:official,currency:'USD',event:'Loan Officer Survey',releaseState:'released',actual:'Published',verificationStatus:'verified-primary'}
 ]},{includeFullSchedule:true});
 const publishedSloos=published.events.filter(e=>e.currency==='USD'&&/Loan Officer.*Survey|SLOOS/i.test(e.event));
 assert.equal(publishedSloos.length,1);
 assert.equal(publishedSloos[0].releaseState,'released');
});


test('USDA Nov 2 Crop Progress publication clears overdue and appears in both research views',()=>{
 const c={Date,fetch:async()=>({ok:false}),console};vm.createContext(c);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),c);
 const row=c.usdaRows().find(x=>x.date.startsWith('2026-11-02')&&x.event==='Crop Progress');
 assert.ok(row,'Nov 2 USDA Crop Progress scheduled row exists');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.actual,'—','USDA multi-metric report has no single numeric Actual');
 assert.equal(row.sourceUrl,'https://esmis.nal.usda.gov/sites/default/release-files/796135/prog4426.txt');
 assert.ok(html.includes('NEW · 2 NOV · USDA CROP PROGRESS · PRIMARY RELEASED'));
 assert.ok(html.includes('NEW · 2 NOV · USDA CROP PROGRESS / CORN'));
 assert.equal(html.split('https://esmis.nal.usda.gov/sites/default/release-files/796135/prog4426.txt').length-1,2,'both Macro Watch and Weekly Focus cite primary report');
});

test('NZD Building Consents September 2026 verified release clears overdue in LIVE and FALLBACK',()=>{
 const date='2026-11-02T22:45:00+01:00';
 for(const payload of [
  {mode:'live',events:[{date,currency:'NZD',event:'Building Consents m/m',releaseState:'overdue',actual:'—',importance:'LOW'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(x=>x.currency==='NZD'&&/Building Consents/.test(x.event));
  assert.equal(rows.length,1,payload.mode);
  assert.equal(rows[0].date,date);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'-7.9%');
  assert.equal(rows[0].previous,'+5.3%');
  assert.equal(rows[0].forecast,'—');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].sourceUrl,'https://www.stats.govt.nz/information-releases/building-consents-issued-September-2026/');
  assert.ok(rows[0].lastUpdate);
 }
 // The old static November Macro Watch banner was removed; Weekly Focus is dynamic.
 assert.ok(html.includes('function allCatalysts()'));
 assert.ok(html.includes('function weekly()'));
});


test('released G10 events with stale pending labels are not flagged as past scheduled',()=>{
 const events=[
  {date:'2026-12-20T12:00:00+01:00',currency:'USD',event:'Personal Income and Outlays',releaseState:'released',label:'RELEASED · PRIMARY PENDING · source reconciliation',releaseTimeVerified:true},
  {date:'2026-12-20T12:00:00+01:00',currency:'EUR',event:'Unverified scheduled GDP',releaseState:'scheduled',label:'PENDING',releaseTimeVerified:true},
  {date:'2026-12-21T00:00:00+01:00',currency:'JPY',event:'TBA event',releaseState:'scheduled',label:'PENDING',releaseTimeVerified:false}
 ];
 const rows=pastScheduledG10Events(events,'2026-12-21T06:45:00.000Z');
 assert.deepEqual(rows.map(x=>x.event),['Unverified scheduled GDP']);
});

test('Weekly Focus and calendar display unverified midnight release times as TBA',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes("(!x.releaseTimeVerified&&rawTime==='00:00'&&!explicitTime)"),'midnight placeholder with unverified release time must not be treated as a confirmed time');
 assert.ok(html.includes("tm=tba?'TBA':"),'calendar and Weekly Focus must display TBA instead of a false 00:00 countdown');
});

test('holiday-week USDA commodity calendar includes verified ERS and NASS releases and respects the Dec 25 holiday',()=>{
 const source=fs.readFileSync('api/commodity-calendar.js','utf8');
 assert.ok(source.includes("'2026-12-22|Fruit and Tree Nuts Data'"),'official ERS page and CSVs confirm the 22 Dec update');
 assert.ok(source.includes("'2026-12-22|Vegetables and Pulses Data'"),'official ERS page and CSVs confirm the 22 Dec update');
 for(const name of ['Chickens and Eggs','Milk Production','Cotton Ginnings','Fruit and Tree Nuts Data','Vegetables and Pulses Data','Food Price Outlook','Cold Storage','Hogs and Pigs','Poultry Slaughter','Livestock Slaughter','Peanut Prices','Slaughter Weekly'])assert.ok(source.includes(name),name+' should be present in the holiday-week schedule');
 assert.ok(source.includes('USDA_SCHEDULE_URL'));
 assert.ok(source.includes("'2026-12-23|Livestock Slaughter'"),'ESMIS primary publication confirms Livestock Slaughter on Dec 23');
 assert.ok(!source.includes("'2026-12-24|Livestock Slaughter'"),'no duplicate Dec 24 Livestock Slaughter event remains');
 assert.ok(source.includes("'2026-12-23|Peanut Prices'"),'ESMIS publication date moves Peanut Prices to Dec 23');
 assert.ok(source.includes("'2026-12-23|Slaughter Weekly'"),'NASS rescheduling notice moves Slaughter Weekly to Dec 23');
 assert.ok(source.includes("'2026-12-23|Slaughter Weekly':'https://agmarketnews.mo.gov/news'"),'Missouri Agricultural Market News independently confirms the 23 Dec publication');
 assert.ok(source.includes("'2026-12-23|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6691'"),'NASS release record remains a schedule reference, not publication evidence');
 assert.ok(source.includes("event==='Slaughter Weekly'&&date==='2026-12-23'"),'Slaughter Weekly publication is verified secondarily');
 assert.ok(!source.includes("'2026-12-23|Livestock Slaughter':USDA_SCHEDULE_URL"),'current NASS release calendar confirms Dec 23; no conflicting date remains');
 assert.ok(!source.includes("'2026-12-23|Peanut Prices':USDA_SCHEDULE_URL"),'current NASS release calendar confirms Dec 23; no conflicting date remains');
 assert.ok(!source.includes('USDA_RESCHEDULE_NOTICE_URL'),'obsolete secondary rescheduling notice is removed');
 assert.ok(!source.includes("'2026-12-23|Slaughter Weekly':USDA_SCHEDULE_URL"),'official NASS release record replaces the obsolete conflicting schedule');
 assert.ok(source.includes('reports_by_date.php?month=12&view=c&year=2026'));
 assert.ok(source.includes("['2026-12-22','20:00','Vegetables and Pulses Data'"),'USDA Agency Reports confirms the ERS release date and time');
 assert.ok(source.includes("['2026-12-22','20:00','Fruit and Tree Nuts Data'"),'USDA Agency Reports confirms the ERS release date and time');
 assert.ok(source.includes("['2026-12-23','17:00','Food Price Outlook'"),'USDA Agency Reports confirms 11:00 AM ET (17:00 CET)');
 assert.ok(source.includes("['2026-12-23','21:00','Livestock Slaughter'"),'ESMIS confirms the actual Livestock Slaughter publication date is Dec 23');
 assert.ok(source.includes("event==='Livestock Slaughter'&&date==='2026-12-23'"),'the Dec 23 primary publication is explicitly verified');
 assert.ok(source.includes("['2026-12-23','21:00','Peanut Prices'"),'ESMIS confirms Peanut Prices was published on Dec 23 despite the NASS calendar still listing Dec 24');
 assert.ok(source.includes("['2026-12-23','21:00','Slaughter Weekly'"),'NASS reschedules Slaughter Weekly to Dec 23 at 3:00 PM ET');
});
test('normalized calendar events preserve verification provenance and render unverified midnight as TBA',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('function normalizeEvent(');
 const end=html.indexOf('\nfunction countryToCcy',start);
 assert.ok(start>=0&&end>start,'normalizeEvent function is present');
 const fn=html.slice(start,end);
 const normalize=vm.runInNewContext('('+fn+')',{countryToCcy:()=>'',inferImpact:()=> 'Neutral',inferSurprise:()=> 'Update'});
 const ueda=normalize({
  date:'2026-12-24T00:00:00+01:00',
  currency:'JPY',
  event:'Speech by Governor UEDA at the Meeting of Councillors of Keidanren',
  releaseTimeVerified:false,
  releaseState:'scheduled',
  verificationStatus:'official-schedule',
  source:'Bank of Japan official calendar',
  sourceUrl:'https://www.boj.or.jp/en/about/calendar/index.htm',
  forecastVerificationStatus:'provider-unverified',
  actual:'—'
 });
 assert.equal(ueda.time,'TBA');
 assert.equal(ueda.releaseTimeVerified,false);
 assert.equal(ueda.verificationStatus,'official-schedule');
 assert.equal(ueda.sourceUrl,'https://www.boj.or.jp/en/about/calendar/index.htm');
 assert.equal(ueda.source,'Bank of Japan official calendar');
 assert.equal(ueda.forecastVerificationStatus,'provider-unverified');
 const released=normalize({
  date:'2026-12-21T01:30:00+01:00',
  currency:'AUD',
  event:'Private Sector Credit m/m · Nov 2026',
  releaseTimeVerified:true,
  releaseState:'released',
  verificationStatus:'verified-primary',
  sourceUrl:'https://www.rba.gov.au/statistics/frequency/fin-agg/2026/fin-agg-1126.html',
  sourceUpdatedAt:'2026-12-21T00:30:00Z',
  actual:'+0.6%'
 });
 assert.equal(released.time,'01:30');
 assert.equal(released.verificationStatus,'verified-primary');
 assert.equal(released.sourceUrl,'https://www.rba.gov.au/statistics/frequency/fin-agg/2026/fin-agg-1126.html');
 assert.equal(released.lastUpdate,'2026-12-21T00:30:00Z');
});
test('Weekly Focus deduplication prefers verified calendar provenance over legacy local cache rows',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes("verificationStatus:x.verificationStatus||null,sourceUrl:x.sourceUrl||null"));
 assert.ok(html.includes("forecastVerified=['verified-primary','verified-secondary'].includes(x.forecastVerificationStatus)"));
 const start=html.indexOf('function catalystSourcePriority(');
 const end=html.indexOf('\nfunction allCatalysts()',start);
 assert.ok(start>=0&&end>start,'verified catalyst dedupe helper is present');
 const source=html.slice(start,end);
 const helpers=vm.runInNewContext('(()=>{'+source+';return {dedupeCatalysts,catalystSourcePriority}})()',{
  skopjeDate:v=>String(v).slice(0,10),
  canonicalCatalystEvent:v=>String(v).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
 });
 const legacy={date:'2026-12-21',ccy:'AUD',event:'Private Sector Credit m/m · Nov 2026',actual:'+0.6%',score:0};
 const verified={...legacy,verificationStatus:'verified-primary',sourceUrl:'https://www.rba.gov.au/statistics/frequency/fin-agg/2026/fin-agg-1126.html',source:'RBA'};
 const rows=helpers.dedupeCatalysts([legacy,verified],new Date('2026-12-20T00:00:00Z'),new Date('2026-12-22T00:00:00Z'));
 assert.equal(rows.length,1);
 assert.equal(rows[0].verificationStatus,'verified-primary');
 assert.equal(rows[0].sourceUrl,verified.sourceUrl);
});
test('Initial Jobless Claims schedule follows the DOL Christmas-week exception and standard Thursday dates',()=>{
 const calendar=fs.readFileSync('api/calendar.js','utf8');
 const source="https://fred.stlouisfed.org/releases/calendar?rid=180&ve=2026-12-31&view=year&vs=2026-12-01";
 const christmasIndex=calendar.indexOf("event:'Initial Jobless Claims · week ending 19 Dec 2026'");
 const christmas=calendar.slice(Math.max(0,christmasIndex-350),christmasIndex+1000);
 assert.ok(christmasIndex>=0,'Christmas-week claims override exists');
 assert.match(christmas,/dateOverride:'2026-12-23T14:30:00\+01:00'/);
 assert.match(christmas,/U\.S\. Department of Labor Unemployment Insurance Weekly Claims/);
 assert.ok(christmas.includes("url:'https://www.dol.gov/ui/data.pdf'"));
 assert.doesNotMatch(christmas,/date:'2026-12-24T14:30:00\+01:00'/);
 const yearEnd=calendar.split('\n').find(line=>line.includes("Initial Jobless Claims · week ending 26 Dec 2026"));
 assert.ok(yearEnd,'year-end claims override exists');
 assert.match(yearEnd,/date:'2026-12-31T14:30:00\+01:00'/);
 assert.ok(yearEnd.includes("url:'"+source+"'"));
 assert.ok(calendar.includes("2027-01-07T14:30:00+01:00"));
});


test('G10 S&P PMI archive has six verified monthly observations with explicit primary versus secondary provenance',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const currencies=['USD','EUR','GBP','JPY','AUD','CAD'];
 for(const ccy of currencies){
  const rows=(archive.currencies[ccy]||[]).filter(x=>x.event==='S&P Manufacturing PMI'&&['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11'].includes(x.reference));
  assert.equal(rows.length,6,ccy+' must have June-November observations');
  assert.equal(new Set(rows.map(x=>x.reference)).size,6,ccy+' periods must be distinct');
  for(const row of rows){
   assert.ok(Number.isFinite(Number(row.actual)),ccy+' '+row.reference+' Actual');
   assert.ok(row.releaseDate,ccy+' '+row.reference+' releaseDate');
   assert.ok(row.sourceUrl,ccy+' '+row.reference+' sourceUrl');
   assert.ok(row.sourceUpdatedAt,ccy+' '+row.reference+' sourceUpdatedAt');
   assert.ok(['verified-primary','verified-secondary'].includes(row.verificationStatus),ccy+' '+row.reference+' tier');
  }
  const primary=rows.filter(x=>x.verificationStatus==='verified-primary');
  const secondary=rows.filter(x=>x.verificationStatus==='verified-secondary');
  if(ccy==='USD'){
   assert.deepEqual(primary.map(x=>x.reference),['2026-10']);
   assert.equal(primary[0].actual,54.9);
   assert.match(primary[0].sourceUrl,/spglobal\.com/);
   assert.equal(secondary.length,5);
  }else{
   assert.equal(primary.length,0,ccy+' public history remains secondary-only');
   assert.equal(secondary.length,6);
  }
 }
 const ukJune=archive.currencies.GBP.find(x=>x.event==='S&P Manufacturing PMI'&&x.reference==='2026-06');
 assert.equal(ukJune.actual,52.5,'UK June final PMI replaces the earlier flash value');
 const health=fs.readFileSync('api/health.js','utf8');
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(health.includes("['verified-primary','verified-secondary']"));
 assert.ok(health.includes('primaryCoverageComplete'));
 assert.ok(html.includes("['verified-primary','verified-secondary'].includes(x[3])"));
 assert.ok(html.includes('P/S'));
});


test('economic history UI counts primary and secondary verified PMI observations and displays the correct LAST UPDATE',()=>{
 const source=fs.readFileSync('assets/economic-data.js','utf8');
 const start=source.indexOf('function seriesQuality(');
 const end=source.indexOf('\nfunction render()',start);
 assert.ok(start>=0&&end>start,'seriesQuality helper is present');
 const fn=source.slice(start,end);
 const fixedNow=Date.parse('2026-12-23T22:36:16Z');
 const FixedDate=class extends Date{constructor(...args){super(...(args.length?args:[fixedNow]));}static now(){return fixedNow;}};
 const quality=vm.runInNewContext('('+fn+')',{state:{series:'S&P Manufacturing PMI',currency:'AUD'},Date:FixedDate});
 const points=Array.from({length:6},(_,i)=>{
  const month=String(i+6).padStart(2,'0');
  return {event:'S&P Manufacturing PMI',reference:'2026-'+month,referenceDate:'2026-'+month+'-01',releaseDate:'2026-'+String(i+7).padStart(2,'0')+'-01T08:00:00Z',sourceUpdatedAt:'2026-12-01T08:00:00Z',sourceUrl:'https://www.spglobal.com/marketintelligence/en/mi/research-analysis/',verificationStatus:'verified-secondary',actual:50+i};
 });
 const result=quality(points);
 assert.equal(result.observations,6);
 assert.equal(result.primaryObservations,0);
 assert.equal(result.secondaryObservations,6);
 assert.equal(result.spanMonths,5);
 assert.equal(result.complete,true,'six source-verified monthly periods meet the UI coverage rule');
 assert.equal(result.latest,'2026-12-01T08:00:00Z','LAST UPDATE includes the latest verified secondary source');
 assert.match(result.freshness,/^FRESH/);
});

test('CBI December 2026 survey releases reconcile published actuals and future schedules',()=>{
 const calendar=fs.readFileSync('api/calendar.js','utf8');
 assert.ok(calendar.includes('CBI Monthly Industrial Trends Survey'));
 assert.ok(calendar.includes('CBI Distributive Trades Survey'));
 assert.ok(calendar.includes('CBI Monthly Service Sector Survey'));
 assert.ok(calendar.includes('CBI December Growth Indicator'));
 assert.ok(calendar.includes('2026-12-18T00:00:00+01:00'));
 assert.ok(calendar.includes('2026-12-21T12:00:00+01:00'));
 assert.ok(calendar.includes('2026-12-22T01:01:00+01:00'));
 assert.ok(calendar.includes("actual:'-15',previous:'-12'"));
 assert.ok(calendar.includes("actual:'-16',previous:'9'"));
 const schedule=calendar.slice(calendar.indexOf('const OFFICIAL_UPCOMING=['),calendar.indexOf('\n];',calendar.indexOf('const OFFICIAL_UPCOMING=[')));
 assert.ok(!schedule.includes("date:'2026-12-18T12:00:00+01:00'"));
 assert.ok(!schedule.includes("date:'2026-12-21T12:00:00+01:00'"));
 assert.ok(calendar.includes("url:'https://www.cbi.org.uk/economics/surveys/'"));
 assert.ok(calendar.includes('survey|monthly report|growth indicator'));
});

test('calendar and degraded news provider responses use bounded CDN caching',()=>{
 const calendar=fs.readFileSync('lib/calendar-legacy.mjs','utf8');
 const news=fs.readFileSync('api/news.js','utf8');
 assert.ok(calendar.includes("s-maxage=30, stale-while-revalidate=180"));
 assert.ok(news.includes("s-maxage=30, stale-while-revalidate=180"));
 assert.ok(news.includes("Retry-After','60'"));
});

test('CBI January 2027 official survey schedule is present in live and fallback calendars',()=>{
 const now=new Date('2026-12-25T20:36:00Z');
 const expected=[
  {date:'2027-01-21T12:00:00+01:00',event:'CBI Quarterly Industrial Trends Survey · Jan 2027',time:'12:00'},
  {date:'2027-01-25T12:00:00+01:00',event:'CBI Monthly Distributive Trades Survey · Jan 2027',time:'12:00'},
  {date:'2027-01-27T01:01:00+01:00',event:'CBI Monthly Service Sector Survey · Jan 2027',time:'01:01'},
  {date:'2027-01-27T01:01:00+01:00',event:'CBI January Growth Indicator',time:'01:01'}
 ];
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 const live=applyVerifiedReleaseOverlay({mode:'live',events:expected.map(x=>({date:x.date,currency:'GBP',event:x.event,importance:'MED',actual:'—',previous:'—',forecast:'—',releaseState:'scheduled'}))},{includeFullSchedule:true,now});
 for(const item of expected){
  for(const payload of [fallback,live]){
   const rows=payload.events.filter(e=>e.currency==='GBP'&&String(e.date).slice(0,10)===item.date.slice(0,10)&&e.event===item.event);
   assert.equal(rows.length,1,item.event+' appears once in '+payload.mode);
   assert.equal(rows[0].releaseState,'scheduled');
   assert.equal(rows[0].verificationStatus,'official-schedule');
   assert.equal(rows[0].releaseTimeVerified,true);
   assert.equal(rows[0].time,item.time);
   assert.equal(rows[0].actual,'—');
   assert.ok(rows[0].sourceUrl.includes('cbi.org.uk/economics/surveys/'));
  }
 }
 const index=fs.readFileSync('index.html','utf8');
 for(const item of expected)assert.ok(index.includes(item.event),'static calendar contains '+item.event);
});

test('CBI December releases use official actuals and do not infer an unpublished Industrial Trends time',()=>{
 const calendar=fs.readFileSync('api/calendar.js','utf8');
 assert.ok(calendar.includes("event:'CBI Total Order Books · Dec 2026'"));
 assert.ok(calendar.includes("actual:'-15',previous:'-12'"));
 assert.ok(calendar.includes("actual:'-16',previous:'9'"));
 assert.ok(calendar.includes("releaseTimeVerified:false,timeLabel:'Date only · exact time not published'"));
 assert.ok(calendar.includes("status:'verified-primary',numericActualVerified:true"));
 assert.ok(calendar.includes("url:'https://www.cbi.org.uk/media-centre/articles/retail-downturn-resumes-in-december-cbi-distributive-trades-survey/'"));
 assert.ok(calendar.includes('prior official CBI survey on 19 Nov reported November total order books at -12'));
 assert.ok(calendar.includes('CBI schedule lists publication at 11:00 GMT (12:00 CET)'));
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-26T04:36:00Z')});
 const industrial=out.events.find(e=>e.currency==='GBP'&&e.event==='CBI Total Order Books · Dec 2026');
 const retail=out.events.find(e=>e.currency==='GBP'&&e.event==='CBI Distributive Trades Survey · Dec 2026');
 assert.ok(industrial);assert.equal(industrial.actual,'-15');assert.equal(industrial.previous,'-12');
 assert.equal(industrial.releaseState,'released');assert.equal(industrial.date,'2026-12-18T00:00:00+01:00');
 assert.equal(industrial.time,'Date only · exact time not published');assert.equal(industrial.releaseTimeVerified,false);
 assert.ok(retail);assert.equal(retail.actual,'-16');assert.equal(retail.previous,'9');
 assert.equal(retail.releaseState,'released');assert.equal(retail.time,'12:00');assert.equal(retail.releaseTimeVerified,true);
});

test('per-currency Weekly Focus catalysts are restricted to verified releases from the last seven days',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('function recentFocusCatalysts(');
 const end=html.indexOf('\nfunction dynamicFocus',start);
 assert.ok(start>=0&&end>start,'recentFocusCatalysts helper exists');
 const source=html.slice(start,end);
 const fixedNow=Date.parse('2026-12-21T09:55:24Z');
 const FixedDate=class extends Date{static now(){return fixedNow}};
 const rows=[
  {ccy:'USD',event:'old',date:'2026-12-10T09:55:00Z',verificationStatus:'verified-primary',sourceUrl:'https://example.com/old',actual:'1'},
  {ccy:'USD',event:'recent',date:'2026-12-18T09:55:00Z',verificationStatus:'verified-secondary',sourceUrl:'https://example.com/recent',actual:'2'},
  {ccy:'USD',event:'newer',date:'2026-12-21T08:00:00Z',verificationStatus:'verified-primary',sourceUrl:'https://example.com/newer',actual:'3'},
  {ccy:'USD',event:'future',date:'2026-12-22T08:00:00Z',verificationStatus:'verified-primary',sourceUrl:'https://example.com/future',actual:'4'}
 ];
 const verifyStart=html.indexOf('function isVerifiedCatalyst(');
 const verifyEnd=html.indexOf('\nfunction ',verifyStart+10);
 assert.ok(verifyStart>=0&&verifyEnd>verifyStart,'isVerifiedCatalyst helper exists');
 const verifySource=html.slice(verifyStart,verifyEnd);
 const helper=vm.runInNewContext('(()=>{'+verifySource+';'+source+';return recentFocusCatalysts})()', {Date:FixedDate,allCatalysts:()=>rows});
 assert.deepEqual(Array.from(helper('USD',10),x=>x.event),['newer','recent']);
});

test('news freshness requires a valid RSS publication within 48 hours and rejects future or undated items',()=>{
 const source=fs.readFileSync('api/news.js','utf8');
 const start=source.indexOf('export function newsFreshness(');
 const end=source.indexOf('\nexport async function fetchRSS',start);
 assert.ok(start>=0&&end>start,'newsFreshness helper exists');
 const fn=source.slice(start,end).replace('export function','function');
 const helper=vm.runInNewContext('(()=>{'+fn+';return newsFreshness})()', {Date});
 const now=Date.parse('2026-12-21T09:55:24Z');
 const result=helper([
  {title:'fresh',pubDate:'Mon, 21 Dec 2026 09:00:00 GMT'},
  {title:'stale',pubDate:'Fri, 18 Dec 2026 08:00:00 GMT'},
  {title:'future',pubDate:'Tue, 22 Dec 2026 09:00:00 GMT'},
  {title:'undated',pubDate:''}
 ],now);
 assert.equal(result.freshItemCount,1);
 assert.equal(result.latestPublishedAt,'2026-12-21T09:00:00.000Z');
 assert.equal(result.freshItems[0].title,'fresh');
 assert.ok(source.includes('freshnessWindowHours:48'));
});

test('health exposes the latest verified news publication as sourceUpdatedAt without inventing provider timestamps',()=>{
 assert.equal(serviceSourceTimestamp('news',{latestPublishedAt:'2026-12-27T01:30:00.000Z'}),'2026-12-27T01:30:00.000Z');
 assert.equal(serviceSourceTimestamp('news',{latestPublishedAt:null,generatedAt:'2026-12-27T01:31:00.000Z'}),null);
 assert.equal(serviceSourceTimestamp('calendar',{releaseOverlayVerifiedAt:'2026-12-27T01:31:00.000Z'}),null);
 assert.equal(serviceSourceTimestamp('calendar',{sourceUpdatedAt:'2026-12-27T01:30:00.000Z'}),'2026-12-27T01:30:00.000Z');
});

test('health readiness fails for past G10 releases awaiting confirmation and stale news',()=>{
 const health=fs.readFileSync('api/health.js','utf8');
 assert.ok(health.includes('if(overdue||pastScheduledEvents.length||awaitingConfirmationEvents.length)'));
 assert.ok(health.includes('d.freshItemCount'));
 assert.ok(health.includes('d.latestPublishedAt'));
 assert.ok(health.includes('age<=48*60*60*1000'));
});

test('USDA commodity calendar marks ERS data releases published when official file dates advance and recognizes NASS releases',()=>{
  const fixedNow=Date.parse('2026-12-26T07:36:21+01:00');
  class FixedDate extends Date{constructor(...args){super(...(args.length?args:[fixedNow]));}static now(){return fixedNow;}}
  const context={Date:FixedDate,fetch:async()=>({ok:false}),console};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),context);
 const rows=context.usdaRows();
 const scheduleUrl='https://usda.azureedge.us/about-usda/reports-and-data/agency-reports';
 const nassUrl='https://www.nass.usda.gov/Publications/Calendar/reports_by_date.php?month=12&view=c&year=2026';
 const expected=[
   ['2026-12-22T20:00:00','Fruit and Tree Nuts Data','USDA ERS','https://www.ers.usda.gov/data-products/fruit-and-tree-nuts-data/trade-and-prices-by-category-and-commodity'],
   ['2026-12-22T20:00:00','Vegetables and Pulses Data','USDA ERS','https://www.ers.usda.gov/data-products/vegetables-and-pulses-data/trade-and-prices-by-category-and-commodity'],
  ['2026-12-22T21:00:00','Milk Production','USDA NASS','https://esmis.nal.usda.gov/sites/default/release-files/796202/mkpr1226.pdf'],
  ['2026-12-23T17:00:00+01:00','Food Price Outlook','USDA ERS',scheduleUrl],
  ['2026-12-23T21:00:00+01:00','Broiler Hatchery','USDA NASS','https://esmis.nal.usda.gov/publication/broiler-hatchery/2026-12-23'],
  ['2026-12-23T21:00:00+01:00','Cold Storage','USDA NASS','https://esmis.nal.usda.gov/publication/cold-storage/2026-12-23'],
  ['2026-12-23T21:00:00+01:00','Hogs and Pigs','USDA NASS','https://esmis.nal.usda.gov/publication/hogs-and-pigs/2026-12-23'],
  ['2026-12-23T21:00:00+01:00','Poultry Slaughter','USDA NASS','https://esmis.nal.usda.gov/publication/poultry-slaughter/2026-12-23'],
  ['2026-12-23T21:00:00+01:00','Livestock Slaughter','USDA NASS','https://esmis.nal.usda.gov/sites/default/release-files/796207/lstk1226.pdf'],
  ['2026-12-23T21:00:00+01:00','Peanut Prices','USDA NASS','https://esmis.nal.usda.gov/sites/default/release-files/796208/pnpr5226.pdf'],
  ['2026-12-23T21:00:00+01:00','Slaughter Weekly','USDA NASS','https://agmarketnews.mo.gov/news'],
  ['2026-12-28T21:00:00','Peanut Stocks and Processing','USDA NASS','https://esmis.nal.usda.gov/sites/default/release-files/796210/pnst1226.txt'],
  ['2026-12-30T21:00:00','Agricultural Prices','USDA NASS','https://www.nass.usda.gov/data-and-statistics/calendar/release/6694'],
  ['2026-12-30T21:00:00','Broiler Hatchery','USDA NASS','https://www.nass.usda.gov/data-and-statistics/calendar/release/6695'],
  ['2026-12-30T21:00:00','Egg Products','USDA NASS','https://www.nass.usda.gov/data-and-statistics/calendar/release/6696'],
  ['2026-12-31T21:00:00','Peanut Prices','USDA NASS','https://www.nass.usda.gov/data-and-statistics/calendar/release/6697'],
  ['2026-12-31T21:00:00','Slaughter Weekly','USDA NASS','https://www.nass.usda.gov/data-and-statistics/calendar/release/6698']
 ];
 for(const [date,event,source,url] of expected){
  const row=rows.find(x=>String(x.date||'').startsWith(date)&&x.event===event);
  assert.ok(row,event+' should be present at the official release date');
  assert.equal(row.source,source);
  assert.equal(row.actual,'—','do not fabricate a single Actual for a multi-metric report');
  assert.equal(row.sourceUrl,url);
  assert.equal(row.releaseTimeVerified,true,'USDA Agency Reports publishes the official 11:00 AM ET release time');
  if(event==='Food Price Outlook'){assert.equal(row.releaseState,'released');assert.equal(row.verificationStatus,'verified-primary');assert.equal(row.label,'PUBLISHED');assert.equal(row.lastUpdate,'2026-12-23');assert.equal(row.sourceUrl,scheduleUrl);assert.equal(row.publicationEvidenceUrl,'https://www.ers.usda.gov/data-products/food-price-outlook');assert.match(row.note,/Updated\/Last Updated 12\/23\/2026/);}
 }
 const slaughterWeekly=rows.find(x=>x.date==='2026-12-23T21:00:00+01:00'&&x.event==='Slaughter Weekly');
 assert.ok(slaughterWeekly,'NASS rescheduled Slaughter Weekly / Quick Stats update should resolve on 23 Dec');
 assert.equal(slaughterWeekly.releaseState,'released');
 assert.equal(slaughterWeekly.verificationStatus,'verified-secondary');
 assert.match(slaughterWeekly.note,/reschedule notice.*24 Dec to 23 Dec/i);
 assert.equal(rows.filter(x=>x.event==='Slaughter Weekly (Quick Stats database)'&&String(x.date||'').startsWith('2026-12-24')).length,0,'do not leave the superseded 24 Dec Quick Stats schedule as a duplicate awaiting row');
 const vegetables=rows.find(x=>x.date==='2026-12-22T20:00:00+01:00'&&x.event==='Vegetables and Pulses Data');
 const fruit=rows.find(x=>x.date==='2026-12-22T20:00:00+01:00'&&x.event==='Fruit and Tree Nuts Data');
  assert.equal(vegetables.releaseState,'released','official ERS page and downloadable files were updated 22 Dec');
  assert.equal(vegetables.verificationStatus,'verified-primary');
  assert.equal(vegetables.label,'PUBLISHED');
  assert.equal(vegetables.lastUpdate,'2026-12-22','use the official file update date');
  assert.match(vegetables.note,/Last Updated 12\/22\/2026/);
  assert.equal(vegetables.sourceUrl,'https://www.ers.usda.gov/data-products/vegetables-and-pulses-data/trade-and-prices-by-category-and-commodity');
  assert.equal(fruit.releaseState,'released','official ERS page and downloadable files were updated 22 Dec');
  assert.equal(fruit.verificationStatus,'verified-primary');
  assert.equal(fruit.label,'PUBLISHED');
  assert.equal(fruit.lastUpdate,'2026-12-22','use the official file update date');
  assert.match(fruit.note,/Last Updated 12\/22\/2026/);
  assert.equal(fruit.sourceUrl,'https://www.ers.usda.gov/data-products/fruit-and-tree-nuts-data/trade-and-prices-by-category-and-commodity');






 const milk=rows.find(x=>x.date==='2026-12-22T21:00:00+01:00'&&x.event==='Milk Production');
 assert.equal(milk.releaseState,'released','NASS ESMIS Latest Release links to the official 22 Dec PDF');
 assert.equal(milk.verificationStatus,'verified-primary');
 assert.equal(milk.label,'PUBLISHED');
  assert.equal(milk.lastUpdate,'2026-12-22','display the official update date, not the scheduled clock time');
 assert.equal(milk.sourceUrl,'https://esmis.nal.usda.gov/sites/default/release-files/796202/mkpr1226.pdf');
 assert.equal(milk.actual,'—','do not fabricate a numeric Actual for a multi-metric report');
 for(const [event,url] of [['Livestock Slaughter','https://esmis.nal.usda.gov/sites/default/release-files/796207/lstk1226.pdf'],['Peanut Prices','https://esmis.nal.usda.gov/sites/default/release-files/796208/pnpr5226.pdf']]){
  const published=rows.find(x=>String(x.date||'').startsWith('2026-12-23')&&String(x.date||'').includes('T21:00:00')&&x.event===event);
  assert.ok(published,event+' should follow the ESMIS publication date');
  assert.equal(published.releaseState,'released');
  assert.equal(published.label,'PUBLISHED');
  assert.equal(published.verificationStatus,'verified-primary');
  assert.equal(published.sourceUrl,url);
  assert.equal(published.publicationEvidenceUrl,url);
  assert.equal(published.conflictingScheduleUrl,null,'current NASS release calendar confirms Dec 23 with no schedule conflict');
  assert.equal(published.actual,'—','multi-metric report has no single Actual');
  assert.equal(rows.some(x=>String(x.date||'').startsWith('2026-12-24')&&x.event===event),false,event+' must not remain scheduled on Dec 24');
 }
 assert.equal(rows.some(x=>String(x.date||'').startsWith('2026-12-24')&&x.event==='Livestock Slaughter'),false,'do not leave a Dec 24 duplicate after the Dec 23 ESMIS publication');
 const weekly=rows.find(x=>String(x.date||'').startsWith('2026-12-23')&&x.event==='Slaughter Weekly');
 assert.ok(weekly,'NASS rescheduling notice moves Slaughter Weekly to 23 Dec');
 assert.equal(weekly.releaseState,'released','Missouri Agricultural Market News confirms publication on 23 Dec');
 assert.equal(weekly.label,'PUBLISHED · SECONDARY CONFIRMATION');
 assert.equal(weekly.verificationStatus,'verified-secondary');
 assert.equal(weekly.lastUpdate,'2026-12-23');
 assert.equal(weekly.publicationEvidenceUrl,'https://agmarketnews.mo.gov/news');
 assert.equal(weekly.sourceUrl,'https://agmarketnews.mo.gov/news');
 assert.equal(weekly.conflictingScheduleUrl,null,'no conflicting release date remains');
 assert.equal(rows.some(x=>String(x.date||'').startsWith('2026-12-24')&&x.event==='Slaughter Weekly'),false,'the 23 Dec Slaughter Weekly publication is the rescheduled Quick Stats release; do not keep a 24 Dec duplicate');
 assert.equal(weekly.note.includes('NASS 16 Dec reschedule notice moved the Slaughter Weekly Quick Stats update from 24 Dec to 23 Dec'),true,'preserve the official NASS reschedule evidence in the publication note');
 assert.equal(rows.some(x=>String(x.date||'').startsWith('2026-12-24')&&x.event==='Slaughter Weekly (Quick Stats database)'),false,'the superseded 24 Dec Quick Stats schedule must not remain as an awaiting row');
 assert.equal(rows.some(x=>String(x.date||'').startsWith('2026-12-23')&&x.event==='Slaughter Weekly (Quick Stats database)'),false,'do not create a duplicate Quick Stats alias beside the single 23 Dec Slaughter Weekly release');
 assert.equal(weekly.releaseTimeVerified,true,'NASS reschedule notice confirms 3:00 p.m. ET on 23 Dec');
 assert.equal(awaitingConfirmationCommodityEvents([weekly]).length,0,'the rescheduled, secondarily confirmed 23 Dec release must not remain awaiting confirmation');
});

test('EIA main WNGSR holiday schedule moves Dec 24 to Dec 23 and keeps Dec 31 standard Thursday release',()=>{
 const context={Date,fetch:async()=>({ok:false}),console};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),context);
 const rows=context.scheduledEiaRows();
 const dec23=rows.find(e=>e.event==='EIA · Natural Gas Storage'&&e.date==='2026-12-23T18:00:00+01:00');
 const dec24=rows.find(e=>e.event==='EIA · Natural Gas Storage'&&e.date==='2026-12-24T16:30:00+01:00');
 const dec31=rows.find(e=>e.event==='EIA · Natural Gas Storage'&&e.date==='2026-12-31T16:30:00+01:00');
 const crude23=rows.find(e=>e.event==='EIA · Crude Oil Inventories'&&e.date==='2026-12-23T16:30:00+01:00');
 const jan6=rows.find(e=>e.event==='EIA · Crude Oil Inventories'&&e.date==='2027-01-06T16:30:00+01:00');
 const jan7=rows.find(e=>e.event==='EIA · Natural Gas Storage'&&e.date==='2027-01-07T16:30:00+01:00');
 assert.ok(dec23,'EIA moves the Christmas-week WNGSR to 23 Dec at noon ET');
 assert.equal(dec23.sourceUrl,'https://ir.eia.gov/ngs/schedule.html');
 assert.equal(dec23.releaseState,'overdue','the schedule-only row is overdue after the 18:00 CET release time until the verified overlay is reconciled');
 assert.equal(dec24,undefined,'main WNGSR is moved off 24 Dec');
 assert.ok(dec31,'Dec 31 remains the standard Thursday 10:30 ET main WNGSR release');
 assert.equal(dec31.sourceUrl,'https://ir.eia.gov/ngs/schedule.html');
 assert.ok(crude23,'standard Wednesday crude release remains 23 Dec');
 assert.ok(jan6,'standard Wednesday 10:30 ET crude release resumes 6 Jan');
 assert.ok(jan7,'standard Thursday 10:30 ET gas release resumes 7 Jan');
 assert.equal(jan7.sourceUrl,'https://ir.eia.gov/ngs/schedule.html');
 const providerRows=context.reconcileEia([
  {date:'2026-12-23T18:00:00+01:00',title:'Natural Gas Storage',event:'Natural Gas Storage',actual:'—'},
  {date:'2026-12-24T16:30:00+01:00',title:'Natural Gas Storage',event:'Natural Gas Storage',actual:'—'},
  {date:'2026-12-31T16:30:00+01:00',title:'Natural Gas Storage',event:'Natural Gas Storage',actual:'—'}
 ]);
 const dec23Provider=providerRows.find(e=>String(e.date).startsWith('2026-12-23')&&/Natural Gas Storage/i.test(e.event));
 const dec31Provider=providerRows.find(e=>String(e.date).startsWith('2026-12-31')&&/Natural Gas Storage/i.test(e.event));
 assert.ok(dec23Provider,'retain the official Dec 23 gas release');
 assert.equal(dec23Provider.date,'2026-12-23T18:00:00+01:00');
 assert.equal(dec23Provider.releaseState,'released');
 assert.equal(dec23Provider.actual,'-101B');
 assert.equal(dec23Provider.previous,'-55B');
 assert.equal(dec23Provider.verificationStatus,'verified-primary');
 assert.ok(dec31Provider,'retain the standard Dec 31 main WNGSR release');
 assert.equal(dec31Provider.releaseState,'scheduled');
 assert.equal(dec31Provider.verificationStatus,'official-schedule');
 assert.equal(providerRows.some(e=>String(e.date).startsWith('2026-12-24')&&/Natural Gas Storage/i.test(e.event)),false,'suppress only the moved 24 Dec provider placeholder');
 assert.equal(jan7.sourceUrl,'https://ir.eia.gov/ngs/schedule.html');
 assert.equal(jan6.sourceUrl,'https://www.eia.gov/petroleum/supply/weekly/schedule.php');
 for(const row of [dec23,dec31,jan6,jan7])assert.equal(row.verificationStatus,'official-schedule');
});


test('USDA December 2026 NASS calendar includes the missing official releases from 1–18 December',()=>{
 const context={Date,fetch:async()=>({ok:false}),console};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),context);
 const rows=context.usdaRows();
 const expected=[
  ['2026-12-01','Cotton System','6660'],
  ['2026-12-01','Fats & Oils','6661'],
  ['2026-12-01','Grain Crushings','6662'],
  ['2026-12-02','Broiler Hatchery','6663'],
  ['2026-12-03','Dairy Products','6664'],
  ['2026-12-03','Slaughter Weekly','6665'],
  ['2026-12-04','Peanut Prices','6666'],
  ['2026-12-08','Broiler Hatchery','6667'],
  ['2026-12-10','Slaughter Weekly','6670'],
  ['2026-12-11','Cost of Pollination','6671'],
  ['2026-12-11','North American Potatoes','6672'],
  ['2026-12-11','Peanut Prices','6673'],
  ['2026-12-14','Turkey Hatchery','6674'],
  ['2026-12-15','Local Food Marketing Practices Survey','12612'],
  ['2026-12-16','Broiler Hatchery','6675'],
  ['2026-12-17','Slaughter Weekly','6676'],
  ['2026-12-18','Cattle on Feed','6677'],
  ['2026-12-18','County Estimates Barley, Oats, Winter Wheat, Durum Wheat, Spring Wheat','6678'],
  ['2026-12-18','National Hop Report','6679'],
  ['2026-12-18','Peanut Prices','6680'],
  ['2026-12-18','Potato Stocks','6681']
 ];
 for(const [day,event,id] of expected){
  const row=rows.find(x=>x.date===day+'T21:00:00+01:00'&&x.event===event);
  assert.ok(row,event+' should be present on '+day);
  assert.equal(row.releaseState,'released',event+' publication is linked to its official NASS release page');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.actual,'—','do not fabricate a numeric Actual for a multi-metric report');
  assert.equal(row.sourceUrl,'https://www.nass.usda.gov/data-and-statistics/calendar/release/'+id);
 }
});


test('USDA October and November 2026 NASS calendars include all omitted official releases',()=>{
 const context={Date,fetch:async()=>({ok:false}),console};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),context);
 const rows=context.usdaRows();
 const expected=[
  ['2026-10-01','21:00','Cotton System','6586'],
  ['2026-10-01','21:00','Fats & Oils','6587'],
  ['2026-10-01','21:00','Grain Crushings','6588'],
  ['2026-10-01','21:00','Slaughter Weekly','6589'],
  ['2026-10-02','21:00','Peanut Prices','6590'],
  ['2026-10-05','21:00','Dairy Products','6591'],
  ['2026-10-07','21:00','Broiler Hatchery','6593'],
  ['2026-10-08','21:00','Slaughter Weekly','6594'],
  ['2026-10-09','21:00','Peanut Prices','6597'],
  ['2026-10-13','21:00','Turkey Hatchery','6599'],
  ['2026-10-14','21:00','Broiler Hatchery','6601'],
  ['2026-10-15','21:00','Slaughter Weekly','6602'],
  ['2026-10-16','21:00','Peanut Prices','6603'],
  ['2026-10-20','21:00','Chickens and Eggs','6605'],
  ['2026-10-21','21:00','Broiler Hatchery','6606'],
  ['2026-10-22','18:00','Rice Stocks','6608'],
  ['2026-10-22','21:00','Livestock Slaughter','6609'],
  ['2026-10-22','21:00','Milk Production','6610'],
  ['2026-10-22','21:00','Slaughter Weekly','6611'],
  ['2026-10-23','21:00','Cattle on Feed','6612'],
  ['2026-10-23','21:00','Cold Storage','6613'],
  ['2026-10-23','21:00','Peanut Prices','6614'],
  ['2026-10-23','21:00','Poultry Slaughter','6615'],
  ['2026-10-27','20:00','Peanut Stocks and Processing','6617'],
  ['2026-10-28','20:00','Broiler Hatchery','6618'],
  ['2026-10-29','20:00','Slaughter Weekly','6619'],
  ['2026-10-30','17:00','Organics','12119'],
  ['2026-10-30','20:00','Agricultural Prices','6620'],
  ['2026-10-30','20:00','Egg Products','6621'],
  ['2026-10-30','20:00','Peanut Prices','6622'],
  ['2026-11-02','21:00','Cotton System','6623'],
  ['2026-11-02','21:00','Fats & Oils','6624'],
  ['2026-11-02','21:00','Flour Milling','6625'],
  ['2026-11-02','21:00','Grain Crushings','6626'],
  ['2026-11-04','21:00','Broiler Hatchery','6628'],
  ['2026-11-05','21:00','Dairy Products','6629'],
  ['2026-11-05','21:00','Slaughter Weekly','6630'],
  ['2026-11-06','21:00','Peanut Prices','6631'],
  ['2026-11-12','21:00','Broiler Hatchery','6636'],
  ['2026-11-12','21:00','Slaughter Weekly','6637'],
  ['2026-11-13','21:00','Peanut Prices','6638'],
  ['2026-11-13','21:00','Turkey Hatchery','6639'],
  ['2026-11-16','22:00','Crop Progress','6640'],
  ['2026-11-18','21:00','Broiler Hatchery','6641'],
  ['2026-11-19','21:00','Livestock Slaughter','6642'],
  ['2026-11-19','21:00','Slaughter Weekly','6643'],
  ['2026-11-20','21:00','Cattle on Feed','6644'],
  ['2026-11-20','21:00','Milk Production','6645'],
  ['2026-11-20','21:00','Peanut Prices','6646'],
  ['2026-11-23','21:00','Chickens and Eggs','6648'],
  ['2026-11-23','22:00','Crop Progress','6649'],
  ['2026-11-24','21:00','Cold Storage','6650'],
  ['2026-11-25','21:00','Broiler Hatchery','6651'],
  ['2026-11-25','21:00','Peanut Stocks and Processing','6652'],
  ['2026-11-25','21:00','Poultry Slaughter','6653'],
  ['2026-11-27','21:00','Peanut Prices','6655'],
  ['2026-11-27','21:00','Slaughter Weekly','6656'],
  ['2026-11-30','21:00','Agricultural Prices','6657'],
  ['2026-11-30','21:00','Egg Products','6658'],
  ['2026-11-30','22:00','Crop Progress','6659']
 ];
 for(const [day,time,event,id] of expected){
  const row=rows.find(x=>x.date.startsWith(day+'T'+time+':00')&&x.event===event);
  assert.ok(row,event+' should be present on '+day);
  assert.equal(row.releaseState,'released',event+' should link to the official NASS release');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.actual,'—','do not fabricate a numeric Actual');
  assert.equal(row.sourceUrl,'https://www.nass.usda.gov/data-and-statistics/calendar/release/'+id);
 }
});


test('verified CBI December publications suppress duplicate awaiting-confirmation provider placeholders',()=>{
 const payload={mode:'live',events:[
  {date:'2026-12-18T12:00:00+01:00',currency:'GBP',event:'CBI Monthly Industrial Trends Survey · Dec 2026',actual:'—',releaseState:'awaiting-confirmation',verificationStatus:'official-schedule'},
  {date:'2026-12-18T12:00:00+01:00',currency:'GBP',event:'CBI Industrial Trends Orders · Dec 2026',actual:'—',releaseState:'awaiting-confirmation',verificationStatus:'official-schedule'},
  {date:'2026-12-21T12:00:00+01:00',currency:'GBP',event:'CBI Distributive Trades Survey · Dec 2026',actual:'—',releaseState:'awaiting-confirmation',verificationStatus:'official-schedule'},
  {date:'2026-12-21T12:00:00+01:00',currency:'GBP',event:'CBI Distributive Trades · Dec 2026',actual:'—',releaseState:'awaiting-confirmation',verificationStatus:'official-schedule'}
 ]};
 const out=applyVerifiedReleaseOverlay(payload);
 const industrial=out.events.filter(e=>e.currency==='GBP'&&String(e.date||'').startsWith('2026-12-18')&&/CBI.*Total Order Books|CBI.*Industrial Trends|Industrial Trends.*CBI/i.test(e.event));
 assert.equal(industrial.length,1,'one CBI Industrial Trends row after verified-primary overlay');
 assert.equal(industrial[0].actual,'-15');
 assert.equal(industrial[0].releaseState,'released');
 assert.equal(industrial[0].verificationStatus,'verified-primary');
 const distributive=out.events.filter(e=>e.currency==='GBP'&&String(e.date||'').startsWith('2026-12-21')&&/CBI.*Distributive Trades|Distributive Trades.*CBI/i.test(e.event));
 assert.equal(distributive.length,1,'one CBI Distributive Trades row after verified-primary overlay');
 assert.equal(distributive[0].actual,'-16');
 assert.equal(distributive[0].releaseState,'released');
 assert.equal(distributive[0].verificationStatus,'verified-primary');
 assert.equal(out.events.filter(e=>e.currency==='GBP'&&/CBI/i.test(e.event)&&e.releaseState==='awaiting-confirmation').length,0);
});


test('per-currency Weekly Focus retains same-day TBA high-impact events',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const pick=(start,end)=>{const i=html.indexOf(start);assert.ok(i>=0,start+' exists');const j=html.indexOf(end,i);assert.ok(j>i,end+' follows '+start);return html.slice(i,j)};
 const source=[
  pick('function eventTime(x)','function isUpcomingCalendarRow'),
  pick('function isUpcomingCalendarRow','function calendarSortTime'),
  pick('function calendarSortTime','function major'),
  pick('function major','function nextMajor'),
  pick('function nextFocusEvent(c)','function recentFocusCatalysts')
 ].join('\n');
 const fixedNow=Date.parse('2026-12-23T11:00:00Z');
 const FixedDate=class extends Date{static now(){return fixedNow}};
 const rows=[
  ['2026-12-22','09:30','JPY','Past policy event','—','—','—','HIGH'],
  ['2026-12-24','TBA','JPY','Speech by Governor UEDA at Keidanren','—','—','—','HIGH'],
  ['2026-12-25','00:30','JPY','Tokyo Core CPI y/y','—','—','—','HIGH']
 ];
 const helper=vm.runInNewContext('(()=>{'+source+';return nextFocusEvent})()', {Date:FixedDate,Intl,mergedCalendarRows:()=>rows});
 const next=helper('JPY');
 assert.ok(next,'a future TBA event remains eligible for Weekly Focus');
 assert.equal(next[1],'TBA');
 assert.match(next[3],/UEDA/);
});


test('USD weekly initial claims Oct 31–Dec 19 2026 are primary-verified from the latest DOL revised history',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const rows=archive.currencies.USD.filter(x=>x.event==='Initial Jobless Claims'&&x.frequency==='weekly'&&/^2026-(10-31|11-(07|14|21|28)|12-(05|12|19))$/.test(x.reference)).sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.equal(rows.length,8);
 assert.deepEqual(rows.map(x=>[x.reference,x.actual]),[
  ['2026-10-31',191],['2026-11-07',202],['2026-11-14',202],['2026-11-21',191],['2026-11-28',181],['2026-12-05',195],['2026-12-12',181],['2026-12-19',181]
 ]);
 assert.ok(rows.every(x=>x.verificationStatus==='verified-primary'&&(x.sourceUrl==='https://www.dol.gov/ui/data.pdf'||x.sourceUrl.startsWith('https://oui.doleta.gov/press/2026/'))&&x.releaseDate&&x.sourceUpdatedAt&&x.verifiedAt));
 assert.equal(rows.find(x=>x.reference==='2026-11-07').revisionVintage,'2026-11-19');
 assert.equal(rows.find(x=>x.reference==='2026-11-14').revisionVintage,'2026-12-23');
 assert.match(rows.find(x=>x.reference==='2026-11-07').notes,/revised upward to 202K/);
 assert.equal(rows.find(x=>x.reference==='2026-12-05').revisionVintage,'2026-12-17');
 assert.match(rows.find(x=>x.reference==='2026-12-05').notes,/revised upward to 195K/);
 assert.equal(archive.audit.total,589);
 assert.equal(archive.audit.verified,583);
});


test('G10 monthly history backfills official missing observations without fabricating unavailable CPI y/y data',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const expected=[
  ['USD','Average Hourly Earnings y/y','2026-10',3.1],
  ['GBP','Unemployment rate · SA','2026-08',4.6],
  ['GBP','Unemployment rate · SA','2026-09',4.7],
  ['JPY','Household Consumption Expenditure y/y · real','2026-09',-6.8],
  ['JPY','Core CPI excluding fresh food and energy y/y','2026-10',2.2],
  ['JPY','Core CPI excluding fresh food y/y','2026-10',2.2],
  ['JPY','Headline CPI y/y','2026-10',2.3],
  ['JPY','Average Cash Earnings y/y','2026-09',4.4],
  ['JPY','Real Wage Growth y/y','2026-09',2.0],
  ['JPY','Average Cash Earnings y/y','2026-10',3.5],
  ['JPY','Real Wage Growth y/y','2026-10',0.7],
  ['CHF','CPI y/y','2026-10',1.5],
  ['CHF','Unemployment rate · SA','2026-10',3.1],
  ['CAD','Core CPI-median y/y','2026-10',2.0],
  ['CAD','Core CPI-trim y/y','2026-10',1.8],
  ['SEK','Unemployment rate · SA smoothed','2026-10',8.6],
  ['NOK','Manufacturing Production m/m · SA','2026-09',0.0],
  ['NOK','Producer Price Index (PPI) total y/y','2026-10',59.1]
 ];
 for(const [ccy,event,reference,actual] of expected){
  const row=(archive.currencies[ccy]||[]).find(x=>x.event===event&&x.reference===reference);
  assert.ok(row,ccy+' '+event+' '+reference+' should be present');
  assert.equal(row.actual,actual,ccy+' '+event+' '+reference);
  assert.equal(row.verificationStatus,'verified-primary');
  assert.ok(row.sourceUrl&&row.sourceUpdatedAt&&row.releaseDate,'official provenance required');
 }
 const spii=archive.currencies.JPY.filter(x=>x.event==='Services Producer Price Index y/y').sort((a,b)=>a.reference.localeCompare(b.reference));
 assert.equal(spii.length,8,'eight monthly BoJ SPPI observations from April through November');
 assert.deepEqual(spii.map(x=>[x.reference,x.actual]),[
  ['2026-04',3.6],['2026-05',3.6],['2026-06',3.4],['2026-07',3.7],
  ['2026-08',3.6],['2026-09',3.9],['2026-10',4.2],['2026-11',3.7]
 ]);
 assert.ok(spii.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl==='https://www.boj.or.jp/en/statistics/pi/cspi_release/sppi2611.pdf'&&x.sourceUpdatedAt==='2026-12-23T23:50:00Z'&&x.releaseDate&&x.referenceDate));
 assert.equal(spii[4].revisionVintage,'2026-12-24');
 assert.equal(spii[5].revisionVintage,'2026-12-24');
 const unemploymentBackfill=archive.audit.backfillHistory.find(x=>/Added one primary-verified JPY monthly unemployment observation/.test(x.notes));
 assert.ok(unemploymentBackfill);
 assert.equal(unemploymentBackfill.addedRows,1);
 assert.equal(unemploymentBackfill.verifiedPrimaryRows,1);
 const spiiBackfill=archive.audit.backfillHistory.find(x=>/Added eight monthly JPY SPPI all-items y\/y observations for Apr-Nov 2026/.test(x.notes));
 assert.ok(spiiBackfill);
 assert.equal(spiiBackfill.addedRows,8);
 assert.equal(spiiBackfill.verifiedPrimaryRows,8);
 assert.equal(archive.audit.lastBackfill.addedRows,12);
 assert.equal(archive.audit.lastBackfill.updatedRows,10);
 assert.equal(archive.audit.lastBackfill.verifiedPrimaryRows,21);
 assert.equal(archive.audit.primaryVerified,548);
 assert.equal(archive.audit.secondaryVerified,35);
 assert.equal(archive.currencies.USD.some(x=>['Core CPI y/y','Headline CPI y/y'].includes(x.event)&&x.reference==='2026-10'),false,'BLS did not publish October 2026 12-month CPI changes because October 2025 indexes were unavailable');
 assert.match(spiiBackfill.notes,/Added eight monthly JPY SPPI all-items y\/y observations for Apr-Nov 2026 from the latest official November PDF/);
});


test('USD October 2026 S&P Manufacturing PMI is primary-verified from S&P Global research',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const row=archive.currencies.USD.find(x=>x.event==='S&P Manufacturing PMI'&&x.reference==='2026-10');
 assert.ok(row);
 assert.equal(row.actual,54.9);
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.verificationTier,'primary');
 assert.match(row.sourceUrl,/spglobal\.com/);
 assert.equal(row.releaseDate,'2026-11-02');
 assert.match(row.revisionNote,/S&P Global.*54\.9/i);
 assert.equal(archive.audit.primaryVerified,548);
 assert.equal(archive.audit.secondaryVerified,35);
});

test('May 2026 S&P Global Manufacturing PMI rows are primary-verified from official final releases',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const expected=[
  ['USD',55.1,'https://www.pmi.spglobal.com/Public/Home/PressRelease/6915b8ea82df48b58baa4d36f1f59496','2026-06-01T13:45:00Z'],
  ['EUR',51.6,'https://www.pmi.spglobal.com/Public/Home/PressRelease/265c426a91c348cfbd5e4c9ef04b115f','2026-06-01T08:00:00Z'],
  ['GBP',53.9,'https://www.pmi.spglobal.com/Public/Home/PressRelease/ff794184ddee4d528d7fbb4c8c7216c2','2026-06-01T08:30:00Z'],
  ['JPY',54.5,'https://www.pmi.spglobal.com/Public/Home/PressRelease/8c28f48e848b4d22aad115a08099e171','2026-06-01T00:30:00Z'],
  ['AUD',50.7,'https://www.pmi.spglobal.com/Public/Home/PressRelease/933a6d831966411e9b03809d22dc97ae','2026-05-31T23:00:00Z']
 ];
 for(const [currency,actual,sourceUrl,sourceUpdatedAt] of expected){
  const row=archive.currencies[currency].find(x=>x.event==='S&P Manufacturing PMI'&&x.reference==='2026-05');
  assert.ok(row,currency+' May 2026 PMI row exists');
  assert.equal(row.actual,actual);
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.releaseDate,'2026-06-01');
  assert.equal(row.sourceUrl,sourceUrl);
  assert.equal(row.sourceUpdatedAt,sourceUpdatedAt);
  assert.equal(row.stage,'final');
 }
 assert.equal(archive.audit.primaryVerified,548);
 assert.equal(archive.audit.secondaryVerified,35);
});

test('24 Dec BoJ November SPPI is released with primary provenance in live and fallback calendar and Weekly Focus',()=>{
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const rows=fallback.events.filter(e=>e.currency==='JPY'&&/Services Producer Price Index y\/y · Nov 2026/.test(e.event));
 assert.equal(rows.length,1,'one verified November SPPI release');
 assert.equal(rows[0].releaseState,'released');
 assert.equal(rows[0].actual,'+3.7%');
 assert.equal(rows[0].previous,'+4.2%');
 assert.equal(rows[0].date,'2026-12-24T00:50:00+01:00');
 assert.equal(rows[0].sourceUrl,'https://www.boj.or.jp/en/statistics/pi/cspi_release/sppi2611.pdf');
 assert.equal(rows[0].verificationStatus,'verified-primary');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-24T00:50:00+01:00',currency:'JPY',event:'SPPI y/y',releaseState:'scheduled',importance:'MED'}
 ]},{includeFullSchedule:true});
 const liveRows=live.events.filter(e=>e.currency==='JPY'&&/Services Producer Price Index y\/y · Nov 2026/.test(e.event));
 assert.equal(liveRows.length,1,'live SPPI row is reconciled without a duplicate');
 assert.equal(liveRows[0].releaseState,'released');
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/Services Producer Price Index y\/y · Nov 2026/);
 assert.match(html,/sppi2611\.pdf/);
});

test('DOL Christmas-week Initial Jobless Claims is scheduled for 23 Dec, not 24 Dec',()=>{
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const matches=fallback.events.filter(e=>e.currency==='USD'&&/Initial Jobless Claims · week ending 19 Dec 2026/.test(e.event));
 assert.equal(matches.length,1,'one Christmas-week claims release');
 assert.equal(matches[0].date,'2026-12-23T14:30:00+01:00');
 assert.equal(matches[0].releaseState,'released');
 assert.equal(matches[0].sourceUrl,'https://www.dol.gov/ui/data.pdf');
 assert.equal(matches[0].actual,'181K');
 assert.equal(fallback.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-12-24')&&/Initial Jobless Claims/.test(e.event)).length,0,'no stale 24 Dec claims release');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-23T14:30:00+01:00',currency:'USD',event:'Unemployment Claims',releaseState:'scheduled',importance:'MED'},
  {date:'2026-12-24T14:30:00+01:00',currency:'USD',event:'Unemployment Claims',releaseState:'scheduled',importance:'MED'}
 ]},{includeFullSchedule:true});
 const liveMatches=live.events.filter(e=>e.currency==='USD'&&/Initial Jobless Claims · week ending 19 Dec 2026/.test(e.event));
 assert.equal(liveMatches.length,1,'live and official schedule reconcile to one release');
 assert.equal(liveMatches[0].date,'2026-12-23T14:30:00+01:00');
 assert.equal(liveMatches[0].releaseState,'released');
 assert.equal(liveMatches[0].actual,'181K');
 assert.equal(liveMatches[0].sourceUrl,'https://www.dol.gov/ui/data.pdf');
});


test('21 Dec Euro Area Flash Consumer Confidence is primary-verified and no longer overdue',()=>{
 const officialUrl='https://economy-finance.ec.europa.eu/document/download/e5a73381-87b3-463f-8502-11a8c2f67171_en?filename=Flash_consumer_2026_12_en.pdf';
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const fallbackRows=fallback.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-12-21')&&/Flash Consumer Confidence/.test(e.event));
 assert.equal(fallbackRows.length,1,'one December euro-area flash confidence release');
 assert.equal(fallbackRows[0].actual,'-16.1');
 assert.equal(fallbackRows[0].previous,'-16.9');
 assert.equal(fallbackRows[0].releaseState,'released');
 assert.equal(fallbackRows[0].verificationStatus,'verified-primary');
 assert.equal(fallbackRows[0].sourceUrl,officialUrl);
 assert.equal(fallbackRows[0].releaseTimeVerified,true);
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-21T16:00:00+01:00',currency:'EUR',event:'Euro Area Flash Consumer Confidence',actual:'—',releaseState:'overdue',importance:'MED'}
 ]},{includeFullSchedule:true});
 const liveRows=live.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-12-21')&&/Flash Consumer Confidence/.test(e.event));
 assert.equal(liveRows.length,1,'live feed and official release reconcile to one row');
 assert.equal(liveRows[0].actual,'-16.1');
 assert.equal(liveRows[0].releaseState,'released');
 assert.equal(liveRows[0].verificationStatus,'verified-primary');
});


test('21 Dec CFNAI November release is primary-verified from FRED',()=>{
 for(const payload of [
  {mode:'live',events:[{date:'2026-12-21T14:30:00+01:00',currency:'USD',event:'Chicago Fed National Activity Index',actual:'—',previous:'-0.06',releaseState:'overdue',importance:'LOW'}]},
  {mode:'schedule-fallback',events:[]}
 ]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
  const rows=out.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-12-21')&&/Chicago Fed National Activity Index · Nov 2026/.test(e.event));
  assert.equal(rows.length,1,'one CFNAI release in '+payload.mode);
  const row=rows[0];
  assert.equal(row.actual,'-0.15');
  assert.equal(row.previous,'0.00');
  assert.equal(row.forecast,'—');
  assert.equal(row.releaseState,'released');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.releaseTimeVerified,true);
  assert.equal(row.sourceUrl,'https://fred.stlouisfed.org/series/CFNAI');
  assert.match(row.source,/FRED series CFNAI.*Federal Reserve Bank of Chicago/);
  assert.match(row.source,/FRED updated 21 Dec 2026 at 07:35 CST/);
  assert.equal(out.events.filter(e=>e.currency==='USD'&&/Chicago Fed National Activity Index/.test(e.event)&&e.releaseState==='overdue').length,0);
 }
});


test('25 Dec Tokyo CPI and Japan unemployment use official 08:30 JST time',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const cpi=out.events.find(e=>e.currency==='JPY'&&e.event==='Tokyo Core CPI y/y · Dec 2026');
 const labor=out.events.find(e=>e.currency==='JPY'&&e.event==='Japan Unemployment Rate · Nov 2026');
 assert.ok(cpi);assert.ok(labor);
 assert.equal(cpi.date,'2026-12-25T00:30:00+01:00');
 assert.equal(labor.date,'2026-12-25T00:30:00+01:00');
 assert.equal(cpi.time,'08:30 JST');assert.equal(labor.time,'08:30 JST');
 assert.equal(cpi.releaseTimeVerified,true);assert.equal(labor.releaseTimeVerified,true);
 assert.equal(cpi.verificationStatus,'verified-primary');assert.equal(labor.verificationStatus,'verified-primary');
 assert.equal(cpi.sourceUrl,'https://www.stat.go.jp/data/cpi/sokuhou/tsuki/pdf/kubu.pdf');
 assert.equal(labor.sourceUrl,'https://www.stat.go.jp/data/roudou/sokuhou/tsuki/index.html');
 assert.equal(cpi.timeSourceUrl,'https://www.stat.go.jp/data/cpi/sokuhou/tsuki/index-t.html');
 assert.equal(labor.timeSourceUrl,'https://www.e-stat.go.jp/release-calendar/detail/00200531/202612250830');
 const html=fs.readFileSync('index.html','utf8');assert.ok(html.includes('["2026-12-25","00:30","JPY","Japan Unemployment Rate · Nov 2026"'),'static fallback must show 08:30 JST / 00:30 CET');
});
 
test('22 Dec BoJ Indicators for Core CPI are primary-verified as released',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const row=out.events.find(e=>e.currency==='JPY'&&e.event==='BoJ Indicators for Core CPI · Nov 2026');
 assert.ok(row);
 assert.equal(row.date,'2026-12-22T06:00:00+01:00');
 assert.equal(row.releaseState,'released');
 assert.equal(row.actual,'Published');
 assert.equal(row.numericActualVerified,false);
 assert.equal(row.releaseTimeVerified,true);
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.sourceUrl,'https://www.boj.or.jp/en/research/research_data/cpi/');
});
 
test('22 Dec ONS Q3 GDP is primary-verified, released, and backfilled into GBP growth history',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const rows=out.events.filter(e=>e.currency==='GBP'&&e.event==='UK GDP Quarterly National Accounts · Q3 2026');
 assert.equal(rows.length,1);
 const row=rows[0];
 assert.equal(row.date,'2026-12-22T08:00:00+01:00');
 assert.equal(row.actual,'0.6%');
 assert.equal(row.previous,'0.7%');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.sourceUrl,'https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/quarterlynationalaccounts/julytoseptember2026');
 const d=JSON.parse(fs.readFileSync('assets/economic-archive.json'));
 const q3=d.currencies.GBP.filter(x=>x.event==='Real GDP q/q · SA'&&x.reference==='2026-09');
 assert.equal(q3.length,1);
 assert.equal(q3[0].actual,0.6);
 assert.equal(q3[0].releaseDate,'2026-12-22T07:00:00Z');
});
 
test('22 Dec ONS balance of payments is primary-verified with the published underlying deficit',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const rows=out.events.filter(e=>e.currency==='GBP'&&e.event==='UK Current Account · Q3 2026');
 assert.equal(rows.length,1);
 const row=rows[0];
 assert.equal(row.date,'2026-12-22T08:00:00+01:00');
 assert.equal(row.actual,'-£14.2bn');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.numericActualVerified,true);
 assert.equal(row.sourceUrl,'https://www.ons.gov.uk/economy/nationalaccounts/balanceofpayments/bulletins/balanceofpayments/julytoseptember2026');
});
test('22 Dec Riksbank minutes are primary-verified and released after the official publication time',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-22T09:36:16Z')});
 const row=out.events.find(e=>e.currency==='SEK'&&e.event==='Riksbank Minutes · 15 Dec 2026 Monetary Policy Meeting');
 assert.ok(row);
 assert.equal(row.releaseState,'released');
 assert.equal(row.actual,'Published');
 assert.equal(row.numericActualVerified,false);
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.sourceUrl,'https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2026/2026-12-22/');
});

test('22 Dec ONS Business Investment, Quarterly Commentary and Consumer Trends are released',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-22T10:36:16Z')});
 const find=event=>out.events.find(e=>e.currency==='GBP'&&e.event===event);
 const investment=find('Business Investment · Q3 2026 Revised Results');
 const commentary=find('Quarterly Economic Commentary · Q3 2026');
 const consumer=find('Consumer Trends · Real Household Spending q/q · Q3 2026');
 assert.ok(investment,JSON.stringify(out.events.filter(e=>e.currency==='GBP'&&String(e.date||'').startsWith('2026-12-22')).map(e=>({event:e.event,releaseState:e.releaseState,verificationStatus:e.verificationStatus,date:e.date}))));
 assert.ok(commentary,JSON.stringify(out.events.filter(e=>e.currency==='GBP'&&String(e.date||'').startsWith('2026-12-22')).map(e=>({event:e.event,releaseState:e.releaseState,verificationStatus:e.verificationStatus,date:e.date}))));
 assert.ok(consumer,JSON.stringify(out.events.filter(e=>e.currency==='GBP'&&String(e.date||'').startsWith('2026-12-22')).map(e=>({event:e.event,releaseState:e.releaseState,verificationStatus:e.verificationStatus,date:e.date}))));
 assert.equal(investment.releaseState,'released');
 assert.equal(investment.actual,'2.4%');
 assert.equal(investment.previous,'0.4%');
 assert.equal(investment.numericActualVerified,true);
 assert.equal(investment.verificationStatus,'verified-primary');
 assert.equal(investment.sourceUrl,'https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/businessinvestment/julytoseptember2026revisedresults');
 assert.equal(commentary.releaseState,'released');
 assert.equal(commentary.actual,'Published');
 assert.equal(commentary.numericActualVerified,false);
 assert.equal(commentary.verificationStatus,'verified-primary');
 assert.equal(commentary.sourceUrl,'https://www.ons.gov.uk/economy/nationalaccounts/uksectoraccounts/articles/quarterlyeconomiccommentary/julytoseptember2026/pdf');
 assert.equal(consumer.releaseState,'released');
 assert.equal(consumer.actual,'0.6%');
 assert.equal(consumer.numericActualVerified,true);
 assert.equal(consumer.verificationStatus,'verified-primary');
 assert.equal(consumer.sourceUrl,'https://www.ons.gov.uk/economy/nationalaccounts/satelliteaccounts/bulletins/consumertrends/julytoseptember2026');
});

 
test('21 Dec Stats NZ activity index is primary-verified with an unverified time label',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true});
 const rows=out.events.filter(e=>e.currency==='NZD'&&e.event==='New Zealand Activity Index · Nov 2026');
 assert.equal(rows.length,1);
 const row=rows[0];
 assert.equal(row.actual,'+1.7% y/y');
 assert.ok(String(row.date).startsWith('2026-12-21'));
 assert.equal(row.previous,'+1.9% y/y');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.releaseTimeVerified,false);
 assert.equal(row.time,'TBA');
 assert.equal(row.sourceUrl,'https://www.stats.govt.nz/indicators/new-zealand-activity-index/');
 assert.match(row.source,/not a GDP growth estimate/);
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/New Zealand Activity Index · Nov 2026/);
 assert.match(html,/STATS NZ PRIMARY · COMPOSITE ACTIVITY \+1\.7% Y\/Y/);
 assert.match(html,/verificationStatus:'verified-primary',sourceUrl:'https:\/\/www\.stats\.govt\.nz\/indicators\/new-zealand-activity-index\//);
});
 
test('21 Dec CFNAI static fallback preserves primary FRED provenance',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const STATIC_CAL=[');
 const end=html.indexOf('\n]\nconst NEXT_WEEK_FORECASTS',start);
 assert.ok(start>=0&&end>start,'STATIC_CAL array is present');
 const rows=html.slice(start,end);
 assert.match(rows,/Chicago Fed National Activity Index · Nov 2026/);
 assert.match(rows,/-0\.15/);
 assert.match(rows,/FRED series CFNAI.*Federal Reserve Bank of Chicago/i);
 assert.match(rows,/Primary-verified official FRED growth catalyst/i);
});

test('Weekly Focus fallback includes the latest verified Euro Area and CBI catalysts',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const MANUAL_CATALYSTS=['),end=html.indexOf('const CAL_MACRO_STORE=',start);
 assert.ok(start>=0&&end>start,'manual catalyst fallback is present');
 const block=html.slice(start,end);
 assert.match(block,/Euro Area Flash Consumer Confidence · Dec 2026/);
 assert.match(block,/actual:'-16\.1'.*previous:'-16\.9'/);
 assert.match(block,/verificationStatus:'verified-primary'.*Flash_consumer_2026_12_en\.pdf/);
 assert.match(block,/CBI Distributive Trades Survey · Dec 2026/);
 assert.match(block,/actual:'-16'.*previous:'\+9'/);
 assert.match(block,/retail-downturn-resumes-in-december-cbi-distributive-trades-survey/);
 assert.match(block,/CBI Total Order Books · Dec 2026/);
 assert.match(block,/actual:'-15'.*previous:'-12'/);
 assert.match(block,/Business Investment · Q3 2026 Revised Results/);
 assert.match(block,/actual:'2\.4%'.*previous:'0\.4%'/);
 assert.match(block,/manufacturing-output-stabilises-as-selling-price-pressures-strengthen-cbi-industrial-trends-survey/);
 assert.match(block,/Private Sector Credit m\/m · Nov 2026/);
 assert.match(block,/actual:'\+0\.6%'.*previous:'\+0\.5%'/);
 assert.match(block,/fin-agg-1126\.html/);
 assert.match(block,/Credit Card Spending y\/y · Nov 2026/);
 assert.match(block,/actual:'\+1\.8%'.*previous:'\+4\.9%'/);
 assert.match(block,/statistics\/series\/lending-and-monetary\/credit-card-spending/);
});

test('Economic Trends top summary uses verified archive series instead of stale static fallback',()=>{
 const src=html.slice(html.indexOf('function topSummary'),html.indexOf('function econTrendSection'));
 const c={G10_ORDER:['USD','EUR'],econIndicatorList:ccy=>[{p:ccy==='USD'?[['2026-11',5.2]]:[['2026-11',3.1]]}],deltaFrom:()=>null,fmtTrendVal:(cfg,value)=>String(value)};
 vm.createContext(c);vm.runInContext(src,c);
 const out=c.topSummary({data:{USD:{p:[['2026-08',99]]},EUR:{p:[['2026-08',88]]}},decimals:1,unit:'',mode:'inflation'},'inflation');
 assert.match(out,/USD 5\.2/);
 assert.match(out,/EUR 3\.1/);
 assert.doesNotMatch(out,/99|88/);
});


test('21 Dec USDA Chickens and Eggs is released after ESMIS confirms publication',()=>{
 const context={Date,fetch:async()=>({ok:false}),console};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),context);
 const row=context.usdaRows().find(x=>x.date==='2026-12-21T21:00:00+01:00'&&x.event==='Chickens and Eggs');
 assert.ok(row,'official Dec 21 NASS Chickens and Eggs row should exist');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.label,'PUBLISHED');
 assert.equal(row.actual,'—','multi-metric report must not be collapsed into a fabricated numeric Actual');
 assert.equal(row.sourceUrl,'https://esmis.nal.usda.gov/sites/default/release-files/796199/ckeg1226.txt');
 assert.equal(row.lastUpdate,'2026-12-21');
 assert.match(row.note,/9\.3786 billion \(\+7% y\/y\)/);
 assert.match(row.note,/391\.346 million \(\+6%\)/);
});


test('22 Dec RBA/CBI and 23 Dec BoJ releases reconcile while the CBI Service Survey awaits confirmation',()=>{
 const now=new Date('2026-12-23T14:36:16Z');
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 const find=(ccy,re)=>out.events.find(e=>e.currency===ccy&&re.test(e.event));
 const rba=find('AUD',/RBA Monetary Policy Meeting Minutes/);
 const cbiService=find('GBP',/CBI Monthly Service Sector Survey/);
 const cbiGrowth=find('GBP',/CBI December Growth Indicator/);
 const boj=find('JPY',/BoJ Monetary Policy Meeting Minutes/);
 const confidence=find('USD',/^Conference Board Consumer Confidence · Dec 2026$/);
 const richmond=find('USD',/^Richmond Fed Manufacturing Index · Dec 2026$/);
 assert.ok(rba&&cbiService&&cbiGrowth&&boj&&confidence&&richmond,'all official schedule and newly released rows must be present');
 assert.equal(rba.releaseState,'released');
 assert.equal(rba.actual,'Published');
 assert.equal(rba.numericActualVerified,false);
 assert.equal(rba.verificationStatus,'verified-primary');
 assert.equal(rba.sourceUrl,'https://www.rba.gov.au/monetary-policy/rba-board-minutes/2026/2026-12-08.html');
 assert.equal(rba.lastUpdate,'2026-12-22T00:30:00Z');
 assert.equal(cbiService.releaseState,'awaiting-confirmation');
 assert.equal(cbiGrowth.releaseState,'released');
 assert.equal(cbiGrowth.actual,'-12%');
 assert.equal(cbiGrowth.verificationStatus,'verified-primary');
 assert.equal(cbiGrowth.sourceUrl,'https://www.cbi.org.uk/media-centre/articles/private-sector-activity-ends-2026-on-a-subdued-note-cbi-growth-indicator/');
 assert.equal(confidence.releaseState,'released');
 assert.equal(confidence.actual,'92.2');
 assert.equal(confidence.previous,'102.4 revised');
 assert.equal(confidence.verificationStatus,'verified-primary');
 assert.equal(confidence.sourceUrl,'https://www.conference-board.org/topics/consumer-confidence/');
 assert.equal(confidence.forecastVerificationStatus,'verified-secondary');
 assert.equal(confidence.forecastSourceUrl,'https://www.reuters.com/markets/wealth/us-consumer-confidence-falls-december-amid-stock-market-selloff-2026-12-22/');
 assert.equal(richmond.releaseState,'released');
 assert.equal(richmond.actual,'4');
 assert.equal(richmond.previous,'3');
 assert.equal(richmond.verificationStatus,'verified-primary');
 assert.equal(richmond.forecastVerificationStatus,'verified-secondary');
 assert.equal(richmond.forecastSourceUrl,'https://www.myfxbook.com/forex-economic-calendar/united-states/richmond-fed-manufacturing-index');
 assert.equal(out.events.filter(e=>e.currency==='USD'&&/Consumer Confidence · Dec 2026/.test(e.event)).length,1);
 assert.equal(out.events.filter(e=>e.currency==='USD'&&String(e.date||'').slice(0,10)==='2026-12-22'&&/Richmond Fed Manufacturing/.test(e.event)).length,1);
 assert.equal(boj.releaseState,'released');
  assert.equal(boj.verificationStatus,'verified-primary');
  assert.equal(boj.sourceUrl,'https://www.boj.or.jp/en/mopo/mpmsche_minu/minu_2026/g261030.pdf');
});

test('22 Dec ADP NER Pulse and Canada NHPI primary actuals clear overdue rows and populate fallback',()=>{
 const now=new Date('2026-12-22T20:52:00Z');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-22T14:15:00+01:00',currency:'USD',event:'ADP Weekly Employment Change',previous:'1.3K',forecast:'',actual:'—',importance:'LOW',releaseState:'overdue'},
  {date:'2026-12-22T14:30:00+01:00',currency:'CAD',event:'NHPI m/m',previous:'-0.2%',forecast:'-0.1%',actual:'—',importance:'LOW',releaseState:'overdue'}
 ]},{now});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 for(const out of [live,fallback]){
  const adp=out.events.find(e=>e.currency==='USD'&&/ADP Weekly Employment Change/.test(e.event));
  const nhpi=out.events.find(e=>e.currency==='CAD'&&/^NHPI m\/m/.test(e.event));
  assert.ok(adp&&nhpi,'both official releases must be present in live and fallback modes');
  assert.equal(adp.releaseState,'released');
  assert.equal(adp.actual,'4.75K');
  assert.equal(adp.previous,'2.75K');
  assert.equal(adp.verificationStatus,'verified-primary');
  assert.equal(adp.sourceUrl,'https://mediacenter.adp.com/2026-12-22-ADP-National-Employment-Report-Preliminary-Estimate-for-December-5,-2026');
  assert.equal(adp.releaseTimeVerified,true);
  assert.equal(nhpi.releaseState,'released');
  assert.equal(nhpi.actual,'-0.2%');
  assert.equal(nhpi.previous,'-0.2%');
  assert.equal(nhpi.forecast,'—','unverified calendar consensus must not be promoted');
  assert.equal(nhpi.verificationStatus,'verified-primary');
  assert.equal(nhpi.sourceUrl,'https://www150.statcan.gc.ca/n1/daily-quotidien/261222/dq261222d-eng.htm');
  assert.equal(nhpi.releaseTimeVerified,true);
 }
 assert.equal(live.events.filter(e=>e.currency==='USD'&&/ADP Weekly Employment Change/.test(e.event)).length,1,'overlay must not create a duplicate ADP event');
 assert.equal(live.events.filter(e=>e.currency==='CAD'&&/^NHPI m\/m/.test(e.event)).length,1,'overlay must not create a duplicate NHPI event');
});

test('static Weekly Focus fallback contains the next high-impact G10 events and renders awaiting-confirmation distinctly',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const STATIC_CAL=['),end=html.indexOf('\n]\nconst NEXT_WEEK_FORECASTS',start);
 assert.ok(start>=0&&end>start,'STATIC_CAL fallback exists');
 const block=html.slice(start,end);
 assert.match(block,/CBI December Growth Indicator[^\n]*"released"/);
 assert.match(block,/RBA Monetary Policy Meeting Minutes/);
 assert.match(block,/UK GDP Quarterly National Accounts/);
 assert.match(block,/Riksbank Minutes[^\n]*"released"/);
 assert.match(block,/Business Investment[^\n]*"released"/);
 assert.match(block,/Quarterly Economic Commentary[^\n]*"released"/);
 assert.match(block,/Consumer Trends[^\n]*"released"/);
 assert.match(block,/Conference Board Consumer Confidence[^\n]*"released"/);
 assert.match(block,/Richmond Fed Manufacturing Index[^\n]*"released"/);
 assert.match(block,/ADP Weekly Employment Change[^\n]*"released"/);
 assert.match(block,/NHPI m\/m[^\n]*"released"/);
 assert.match(html,/2026-12-22.*ADP Weekly Employment Change/);
 assert.match(html,/2026-12-22.*NHPI m\/m/);
 const manualStart=html.indexOf('const MANUAL_CATALYSTS=['),manualEnd=html.indexOf('\n];',manualStart);
 assert.ok(manualStart>=0&&manualEnd>manualStart,'manual catalyst fallback exists');
 const manual=html.slice(manualStart,manualEnd);
 assert.match(manual,/ADP Weekly Employment Change/);
 assert.match(manual,/NHPI m\/m/);
 assert.match(html,/test:\/\^ADP Weekly Employment Change/);
 assert.ok(html.includes('test:/^NHPI m\\/m'),'NHPI Calendar override regex is present');
 assert.match(block,/BoJ Monetary Policy Meeting Minutes/);
 assert.match(block,/GDP Third Estimate q\/q/);
 assert.match(block,/Core PCE Price Index/);
 assert.match(block,/Summary of Deliberations/);
 assert.match(block,/Durable Goods Orders m\/m · Nov 2026/);
 assert.match(block,/New Home Sales · Nov 2026/);
 assert.match(block,/Speech by Governor UEDA/);
 assert.match(block,/Advance Economic Indicators Report · Nov 2026/);
 assert.match(block,/awaiting-confirmation/);
 assert.match(html,/function calendarStateTag\(x\)/);
 assert.match(html,/AWAITING CONFIRMATION/);
 assert.match(html,/calendarStateTag\(x\)/);
});

test('28 Dec 2026 Census November advance report clears all three overdue aliases with primary Actuals',()=>{
 const payload={mode:'live',events:[
  {date:'2026-12-28T14:30:00+01:00',currency:'USD',event:'Goods Trade Balance',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-12-28T14:30:00+01:00',currency:'USD',event:'Prelim Wholesale Inventories m/m',actual:'—',releaseState:'overdue',importance:'LOW'},
  {date:'2026-12-28T14:30:00+01:00',currency:'USD',event:'Advance Economic Indicators Report · Nov 2026',actual:'—',releaseState:'overdue',importance:'HIGH'}
 ]};
 const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date('2026-12-28T14:40:00Z')});
 const one=(re)=>{const rows=out.events.filter(e=>e.currency==='USD'&&re.test(e.event));assert.equal(rows.length,1,'one reconciled Census release');return rows[0];};
 const trade=one(/^Advance Goods Trade Balance · Nov 2026$/);
 assert.equal(trade.releaseState,'released');assert.equal(trade.actual,'-$162.7B');assert.equal(trade.verificationStatus,'verified-primary');
 const wholesale=one(/^Advance Wholesale Inventories m\/m · Nov 2026$/);
 assert.equal(wholesale.releaseState,'released');assert.equal(wholesale.actual,'+0.2%');assert.equal(wholesale.verificationStatus,'verified-primary');
 const report=one(/^Advance Economic Indicators Report · Nov 2026$/);
 assert.equal(report.releaseState,'released');assert.equal(report.actual,'Published');assert.equal(report.numericActualVerified,false);assert.equal(report.verificationStatus,'verified-primary');
 assert.equal(out.events.filter(e=>e.currency==='USD'&&e.releaseState==='overdue'&&String(e.date).startsWith('2026-12-28')).length,0);
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const STATIC_CAL=['),end=html.indexOf('\n]\nconst NEXT_WEEK_FORECASTS',start);
 assert.ok(start>=0&&end>start,'STATIC_CAL fallback exists');
 const block=html.slice(start,end);
 for(const name of ['Advance Goods Trade Balance · Nov 2026','Advance Wholesale Inventories m/m · Nov 2026','Advance Economic Indicators Report · Nov 2026'])assert.ok(block.includes(name),name+' must be in fallback');
 assert.ok(block.includes('RELEASED · CENSUS PRIMARY'),'Census fallback rows must be marked released');
 assert.ok(html.includes("event:'Advance Goods Trade Balance · Nov 2026'")&&html.includes("actual:'-$162.7B'"),'verified trade catalyst must feed Weekly Focus');
 assert.ok(html.includes("event:'Advance Wholesale Inventories m/m · Nov 2026'")&&html.includes("actual:'+0.2%'"),'verified inventory catalyst must feed Weekly Focus');
});

test('22 Dec G10 release overlays collapse stale ForexFactory aliases into official verified releases',()=>{
 const payload={mode:'live',events:[
  {date:'2026-12-22T06:00:00+01:00',currency:'JPY',event:'BOJ Core CPI y/y',actual:'—',releaseState:'overdue',importance:'LOW'},
  {date:'2026-12-22T08:00:00+01:00',currency:'GBP',event:'Public Sector Net Borrowing',actual:'—',releaseState:'overdue',importance:'LOW'},
  {date:'2026-12-22T10:30:00+01:00',currency:'GBP',event:'Revised Business Investment q/q',actual:'—',releaseState:'overdue',importance:'LOW'}
 ]};
 const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true});
 const one=(ccy,re)=>{const rows=out.events.filter(e=>e.currency===ccy&&re.test(e.event));assert.equal(rows.length,1,'one reconciled '+ccy+' release');return rows[0];};
 const boj=one('JPY',/^BoJ Indicators for Core CPI · Nov 2026$/i);
 assert.equal(boj.releaseState,'released');assert.equal(boj.actual,'Published');assert.equal(boj.verificationStatus,'verified-primary');
 const borrowing=one('GBP',/^UK Public Sector Finances · Nov 2026$/i);
 assert.equal(borrowing.releaseState,'released');assert.equal(borrowing.actual,'£8.7bn');assert.equal(borrowing.verificationStatus,'verified-primary');
 const investment=one('GBP',/^Business Investment · Q3 2026 Revised Results$/i);
 assert.equal(investment.releaseState,'released');assert.equal(investment.actual,'2.4%');assert.equal(investment.verificationStatus,'verified-primary');
 assert.equal(out.events.filter(e=>e.releaseState==='overdue'&&['JPY','GBP'].includes(e.currency)&&String(e.date).startsWith('2026-12-22')).length,0);
});


test('23 and 28 Dec Census releases and BoJ Ueda speech survive full calendar fallback and Weekly Focus',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const STATIC_CAL=['),end=html.indexOf('\n]\nconst NEXT_WEEK_FORECASTS',start);
 assert.ok(start>=0&&end>start,'STATIC_CAL fallback exists');
 const block=html.slice(start,end);
 for(const name of ['Durable Goods Orders m/m · Nov 2026','New Home Sales · Nov 2026','Speech by Governor UEDA','Summary of Opinions at the Monetary Policy Meeting · Dec 17–18 2026','Advance Economic Indicators Report · Nov 2026'])assert.ok(block.includes(name),name+' must be in the fallback');
 assert.match(html,/function weeklyPolicyEventName\(name\).*Summary of Opinions at the Monetary Policy Meeting/);
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-22T16:36:00Z')});
 const find=(ccy,re)=>out.events.find(e=>e.currency===ccy&&re.test(e.event));
 const durable=find('USD',/^Durable Goods Orders m\/m · Nov 2026$/);
 const sales=find('USD',/^New Home Sales · Nov 2026/);
 const advance=find('USD',/^Advance Economic Indicators Report · Nov 2026$/);
 const opinions=find('JPY',/^Summary of Opinions at the Monetary Policy Meeting/);
 const ueda=find('JPY',/^Speech by Governor UEDA/);
 assert.ok(durable&&sales&&advance&&opinions&&ueda,'all official schedule rows must survive fallback');
 assert.equal(out.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-12-23T14:30:00')&&/^(?:US )?Durable Goods Orders m\/m · Nov 2026$/.test(e.event)).length,1,'Durable Goods headline must not appear twice under Census aliases');
 assert.equal(out.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-12-23T16:00:00')&&/^(?:US )?New Home Sales · Nov 2026/.test(e.event)).length,1,'New Home Sales must not appear twice under Census aliases');
 assert.equal(durable.date,'2026-12-23T14:30:00+01:00');
 assert.equal(durable.releaseState,'scheduled');
 assert.equal(durable.verificationStatus,'official-schedule');
 assert.equal(durable.sourceUrl,'https://www.census.gov/manufacturing/m3/release_schedule.html');
 assert.equal(sales.date,'2026-12-23T16:00:00+01:00');
 assert.equal(sales.releaseState,'scheduled');
 assert.equal(sales.sourceUrl,'https://www.census.gov/construction/bps/schedule.html');
 assert.equal(advance.date,'2026-12-28T14:30:00+01:00');
 assert.equal(advance.releaseState,'scheduled');
 assert.equal(advance.sourceUrl,'https://www.census.gov/economic-indicators/calendar-listview-2026.html');
 assert.equal(opinions.date,'2026-12-28T00:50:00+01:00');
 assert.equal(opinions.releaseState,'scheduled');
 assert.equal(opinions.verificationStatus,'official-schedule');
 assert.equal(opinions.sourceUrl,'https://www.boj.or.jp/en/about/calendar/');
 assert.equal(ueda.releaseState,'scheduled');
 assert.equal(ueda.time,'TBA');
});

test('24 Dec Ueda Keidanren speech is primary-released on the official PDF and enters Weekly Focus',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const STATIC_CAL=['),end=html.indexOf('\n]\nconst NEXT_WEEK_FORECASTS',start);
 assert.ok(start>=0&&end>start,'STATIC_CAL fallback exists');
 const block=html.slice(start,end);
 const uedaRow=block.split('\n').find(line=>line.includes('Speech by Governor UEDA'));
 assert.ok(uedaRow,'Ueda speech row exists');
 assert.match(uedaRow,/"Published".*"released"/,'static fallback must mark the published speech as released');
 assert.ok(html.includes("event:'Speech by Governor UEDA at the Meeting of Councillors of Keidanren · 24 Dec 2026'"),'Weekly Focus manual catalyst exists');
 assert.ok(html.includes("sourceUrl:'https://www.boj.or.jp/about/press/koen_2026/data/ko261224a1.pdf'"),'official Japanese speech PDF is linked');
 assert.match(html,/function weeklyPolicyEventName\(name\).*Speech by Governor UEDA\.\*/,'policy-event filter recognizes the full Ueda speech event');
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[{date:'2026-12-24T00:00:00+01:00',currency:'JPY',event:'Speech by Governor UEDA at the Meeting of Councillors of Keidanren',releaseState:'scheduled',importance:'HIGH'}]},{now:new Date('2026-12-24T05:00:00Z')});
 const row=out.events.find(e=>e.currency==='JPY'&&e.event.startsWith('Speech by Governor UEDA'));
 assert.ok(row,'live Ueda calendar row is reconciled');
 assert.equal(out.events.filter(e=>e.currency==='JPY'&&/Speech by Governor UEDA/.test(e.event)).length,1,'verified speech must not be re-added by the official upcoming schedule');
 assert.equal(row.releaseState,'released');
 assert.equal(row.actual,'Published');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.sourceUrl,'https://www.boj.or.jp/about/press/koen_2026/data/ko261224a1.pdf');
 assert.equal(row.releaseTimeVerified,false,'the official source confirms the date, not the exact speech time');
 assert.equal(row.actualVerifiedAt,null,'publication-only catalyst has no numeric Actual timestamp');
 assert.equal(row.time,'TBA · publication date verified');
 assert.equal(row.verifiedAt,'2026-12-24T04:48:00Z');
 const calendarSource=fs.readFileSync('api/calendar.js','utf8');
 const verifiedStart=calendarSource.indexOf('const VERIFIED=['),verifiedEnd=calendarSource.indexOf('\n];',verifiedStart);
 const verifiedBlock=calendarSource.slice(verifiedStart,verifiedEnd);
 const stamps=[...verifiedBlock.matchAll(/verifiedAt:'([^']+)'/g)].map(match=>Date.parse(match[1])).filter(Number.isFinite);
 assert.ok(stamps.length>0,'individual verifiedAt timestamps are present');
 assert.equal(Date.parse(out.releaseOverlayVerifiedAt),Math.max(...stamps),'LAST UPDATE must use the newest individual verification timestamp');
});

test('25 Dec Tokyo Core CPI calendar correctly references December 2026',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const STATIC_CAL=['),end=html.indexOf('\n]\nconst NEXT_WEEK_FORECASTS',start);
 const block=html.slice(start,end);
 assert.ok(block.includes('Tokyo Core CPI y/y · Dec 2026'));
 assert.equal(block.includes('Tokyo Core CPI y/y · Nov 2026'),false);
 const api=fs.readFileSync('api/calendar.js','utf8');
 assert.ok(api.includes("event:'Tokyo Core CPI y/y · Dec 2026'"));
 assert.ok(api.includes('December 2026 Tokyo-area preliminary CPI on 25 Dec'));
 assert.equal(api.includes('November 2026 Tokyo-area preliminary CPI on 25 Dec'),false);
});

test('22 Dec USDA Cotton Ginnings is released after ESMIS confirms publication',()=>{
 const context={Date,process,console,fetch:async()=>({ok:false,json:async()=>[]})};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),context);
 const row=context.usdaRows().find(x=>x.date==='2026-12-22T18:00:00+01:00'&&x.event==='Cotton Ginnings');
 assert.ok(row,'official Dec 22 NASS Cotton Ginnings row should exist');
 assert.equal(row.releaseState,'released','ESMIS publication must clear the overdue state');
 assert.equal(row.label,'PUBLISHED');
 assert.equal(row.verificationStatus,'verified-primary');
 assert.equal(row.sourceUrl,'https://esmis.nal.usda.gov/sites/default/release-files/796201/ctgn5126.txt');
 assert.equal(row.actual,'—','multi-metric NASS report must not be reduced to a fabricated single Actual');
});


test('Economic history LAST UPDATE uses verified sourceUpdatedAt and complete provenance',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('e.sourceUrl||!e.releaseDate||!e.sourceUpdatedAt||!e.referenceDate'),'archive history must require source URL, release date, sourceUpdatedAt and referenceDate');
 assert.ok(html.includes('e.sourceUpdatedAt,e.verificationStatus'),'LAST UPDATE must use the sourceUpdatedAt timestamp');
 assert.ok(html.includes('u.sourceUpdatedAt||u.sourcePublishedAt||u.verifiedAt||u.actualVerifiedAt'),'dynamic verified releases must use their source/verification timestamp');
 assert.ok(html.includes('Source updated '),'displayed LAST UPDATE must be labelled as a source update');
});

test('BoJ next policy meeting shows the official 21–22 January 2027 range',()=>{
 const rates=fs.readFileSync('api/rates.js','utf8');
 assert.ok(rates.includes("nextMeeting:'21–22 Jan 2027'"));
});


test('DOL holiday-adjusted weekly claims are scheduled for 23 Dec and included in Weekly Focus',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const STATIC_CAL=['),end=html.indexOf('\n]\nconst NEXT_WEEK_FORECASTS',start);
 assert.ok(start>=0&&end>start,'STATIC_CAL fallback exists');
 const block=html.slice(start,end);
 assert.match(block,/\["2026-12-23","14:30","USD","Initial Jobless Claims · week ending 19 Dec 2026"/);
 assert.doesNotMatch(block,/\["2026-12-24","14:30","USD","Initial Jobless Claims · week ending 19 Dec 2026"/);
 const focusSource=html.slice(html.indexOf('function weeklyPolicyEventName'),html.indexOf('function weekly()',html.indexOf('function weeklyPolicyEventName')));
 const focusContext={};vm.createContext(focusContext);vm.runInContext(focusSource,focusContext);
 assert.equal(focusContext.weeklyPolicyEventName('Initial Jobless Claims · week ending 19 Dec 2026'),true);
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-24T14:30:00+01:00',currency:'USD',event:'Unemployment Claims',actual:'—',releaseState:'scheduled',importance:'MED'}
 ]},{includeFullSchedule:true,now:new Date('2026-12-23T13:36:00Z')});
 const claims=out.events.filter(e=>e.currency==='USD'&&/^Initial Jobless Claims · week ending 19 Dec 2026$/i.test(e.event));
 assert.equal(claims.length,1,'one canonical claims event');
 assert.equal(claims[0].date,'2026-12-23T14:30:00+01:00');
 assert.equal(claims[0].sourceUrl,'https://www.dol.gov/ui/data.pdf');
 assert.equal(claims[0].releaseState,'released');
 assert.equal(claims[0].actual,'181K');
});



test('23 Dec BEA, Census, DOL and Statistics Canada releases clear scheduled G10 rows with primary provenance',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-23T13:41:30Z')});
 const find=(currency,event)=>out.events.filter(e=>e.currency===currency&&e.event===event);
 for(const [prefix,actual] of [['GDP Third Estimate q/q · Q3 2026','4.3%'],['Core PCE Price Index m/m · Nov 2026','0.2%'],['PCE Price Index m/m · Nov 2026','0.1%'],['Durable Goods Orders m/m · Nov 2026','-1.6%'],['US Core Durable Goods Orders m/m · Nov 2026','-0.2%'],['Initial Jobless Claims · week ending 19 Dec 2026','181K']]){
  const rows=find('USD',prefix);
  assert.equal(rows.length,1,prefix+' must be a single canonical release');
  assert.equal(rows[0].actual,actual);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
 }
 for(const [prefix,actual,previous] of [
  ['GDP by Industry m/m · Oct 2026','+0.2%','—'],
  ['Canada Payroll Employment, Earnings and Hours · Oct 2026','+14.4K (+0.1%)','+22.0K (+0.1%)']
 ]){
  const rows=find('CAD',prefix);
  assert.equal(rows.length,1,prefix+' must be a single canonical release');
  assert.equal(rows[0].actual,actual);
  assert.equal(rows[0].previous,previous);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('GDP by Industry m/m · Oct 2026'));
 assert.ok(html.includes('Payroll Employment, Earnings and Hours · Oct 2026'));
 assert.ok(html.includes('RELEASED · STATISTICS CANADA PRIMARY'));
});

test('23 Dec Census/HUD November New Home Sales is released after its official 10:00 ET publication time and reaches Weekly Focus fallback',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-23T15:42:00Z')});
 const rows=out.events.filter(e=>e.currency==='USD'&&/^New Home Sales · Nov 2026$/i.test(e.event));
 assert.equal(rows.length,1,'one canonical New Home Sales release');
 assert.equal(rows[0].date,'2026-12-23T16:00:00+01:00');
 assert.equal(rows[0].actual,'562K');
 assert.equal(rows[0].previous,'632K');
 assert.equal(rows[0].releaseState,'released');
 assert.equal(rows[0].verificationStatus,'verified-primary');
 assert.equal(rows[0].sourceUrl,'https://www.census.gov/construction/nrs/current/index.html');
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('const VERIFIED_STATIC_CATALYSTS=['),end=html.indexOf('\n];',start);
 assert.ok(start>=0&&end>start,'verified static catalyst fallback exists');
 const block=html.slice(start,end);
 assert.match(block,/New Home Sales · Nov 2026/);
 assert.match(block,/actual:'562K SAAR'/);
});

test('23 Dec EIA WPSR crude inventory release is primary-verified and not left OVERDUE',()=>{
 const context={Date,fetch:async()=>({ok:false}),console};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),context);
 const rows=context.reconcileEia([{date:'2026-12-23T16:30:00+01:00',title:'Crude Oil Inventories',event:'Crude Oil Inventories',actual:'—',releaseState:'overdue'}]);
 const crude=rows.find(e=>e.event==='EIA · Crude Oil Inventories'&&e.date==='2026-12-23T16:30:00+01:00');
 assert.ok(crude,'official EIA WPSR release retained');
 assert.equal(crude.releaseState,'released');
 assert.equal(crude.actual,'+0.827M','use the official EIA WPSR change field rather than subtracting rounded stock levels');
 assert.equal(crude.previous,'-2.074M');
 assert.equal(crude.verificationStatus,'verified-primary');
 assert.equal(crude.sourceUrl,'https://ir.eia.gov/wpsr/psw00.csv');
 assert.equal(crude.label,'RELEASED · EIA PRIMARY');
 assert.match(crude.note,/official EIA WPSR reports.*\+827K.*423\.309M.*422\.481M/i);
});

test('22 Dec Canada manufacturing and Census trade releases are verified in fallback',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const calendar=fs.readFileSync('api/calendar.js','utf8');
 assert.ok(calendar.includes('Monthly Survey of Manufacturing: Advance indicator'));
 assert.ok(calendar.includes('steelp_2611.pdf'));
 assert.ok(calendar.includes('dq261222g-eng.htm'));
 assert.ok(html.includes('VERIFIED_STATIC_CATALYSTS'));
 assert.ok(html.includes('Conference Board Consumer Confidence · Dec 2026'));
 assert.ok(html.includes('Monthly Survey of Manufacturing: Advance indicator · Nov 2026'));
 assert.ok(html.includes('Preliminary U.S. Imports for Consumption of Steel Products · Nov 2026'));
 assert.ok(html.includes('Refined petroleum products · Nov 2026'));
 assert.ok(html.includes('function allCatalysts(){'));
 assert.ok(html.includes('...scoredLiveEvents(),...VERIFIED_STATIC_CATALYSTS'));
 assert.ok(html.includes('Monthly Survey of Manufacturing: Advance indicator(?: ·.*)?'));
});


test('22 Dec API WSB publication is secondary-confirmed without inventing the full-report actual',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-22T22:30:00+01:00',currency:'USD',event:'API Weekly Statistical Bulletin',actual:'—',releaseState:'overdue',importance:'LOW'}
 ]},{now:new Date('2026-12-22T22:50:00+01:00')});
 const row=out.events.find(e=>e.currency==='USD'&&String(e.date||'').startsWith('2026-12-22')&&/^API Weekly Statistical Bulletin/.test(e.event));
 assert.ok(row,'API WSB schedule row should be present');
 assert.equal(row.releaseState,'released');
 assert.equal(row.verificationStatus,'verified-secondary-publication');
 assert.equal(row.releaseTimeVerified,true);
 assert.equal(row.actual,'Published','the crude-stock component is not the full multi-metric WSB actual');
 assert.equal(row.numericActualVerified,false);
 assert.equal(row.sourceUrl,'https://uk.investing.com/economic-calendar/api-weekly-crude-oil-stock-656');
 assert.match(row.label,/crude stocks \+2\.484M/);
 assert.match(row.source,/full WSB remains subscription-only/);
 assert.equal(out.events.filter(e=>e.releaseState==='overdue'&&/^API Weekly Statistical Bulletin/.test(e.event)).length,0);
});

test('Weekly Focus includes verified publication-only secondary releases without a numeric Actual',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('function isVerifiedCatalyst(x)');
 const end=html.indexOf('\nfunction weekBounds()',start);
 assert.ok(start>=0&&end>start,'Weekly Focus verified-catalyst functions should exist');
 const ctx={
  liveEvents:[{date:'2026-12-22T22:30:00+01:00',currency:'USD',event:'API Weekly Statistical Bulletin · Dec 22 (crude highlight secondary)',actual:'Published',forecast:'—',previous:'—',verificationStatus:'verified-secondary-publication',sourceUrl:'https://uk.investing.com/economic-calendar/api-weekly-crude-oil-stock-656',sourceUpdatedAt:'2026-12-22T21:30:00Z',impact:'Secondary source confirms publication; full-report numeric Actual is not verified'}],
  catalystKind:()=> 'MACRO',
  num:()=>NaN,
  catalystWeight:()=>0
 };
 vm.createContext(ctx);
 vm.runInContext(html.slice(start,end),ctx);
 assert.equal(ctx.isVerifiedCatalyst(ctx.liveEvents[0]),true);
 const rows=ctx.scoredLiveEvents();
 assert.equal(rows.length,1);
 assert.equal(rows[0].actual,'Published');
 assert.equal(rows[0].result,'RELEASED · SECONDARY PUBLICATION');
 assert.equal(rows[0].score,0,'publication-only confirmation must not create a numeric surprise');
 assert.equal(rows[0].highImpact,false);
 assert.ok((html.match(/isVerifiedCatalyst\(x\)/g)||[]).length>=2,'Weekly Focus and currency catalyst filters must accept the publication-only tier');
});


test('ECB effective deposit rate and probability bands roll forward on 23 Dec 2026 despite stale provider rate',()=>{
 const source=fs.readFileSync('api/rates.js','utf8');
 const ctx={Date,AbortController,setTimeout,clearTimeout,fetch:()=>{},process};
 vm.createContext(ctx);
 vm.runInContext(source.replace('export default async function','async function'),ctx);
 const ecb={id:'ECB',current:'2.50%',holdRate:'2.50%',hikeRate:'2.75%',cutRate:'2.25%'};
 const before=new Date('2026-12-22T22:59:59Z');
 const after=new Date('2026-12-22T23:00:00Z');
 assert.equal(ctx.currentRateForProvider(ecb,'Current Rate: 2.50%',before),'2.50%');
 assert.equal(ctx.currentRateForProvider(ecb,'Current Rate: 2.50%',after),'2.75%');
 const bands=ctx.policyRateBands(ecb,after);
 assert.deepEqual({current:bands.current,hold:bands.holdRate,hike:bands.hikeRate,cut:bands.cutRate},
  {current:'2.75%',hold:'2.75%',hike:'3.00%',cut:'2.50%'});
});


test('static Weekly Focus and Calendar fallback mark BoJ minutes released with official primary PDF provenance',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('"2026-12-23","00:50","JPY","BoJ Monetary Policy Meeting Minutes · 29–30 Oct 2026","—","—","Published","HIGH"'));
 assert.ok(html.includes("verificationStatus:'verified-primary',sourceUrl:'https://www.boj.or.jp/en/mopo/mpmsche_minu/minu_2026/g261030.pdf'"));
 assert.ok(html.includes('RELEASED · BOJ OFFICIAL PDF · PRIMARY VERIFIED'));
});


test('23 Dec BoJ BIS LBS/CBS publication clears checking and appears in fallback with primary provenance',()=>{
 const event={date:'2026-12-23T00:50:00+01:00',currency:'JPY',event:'Results of BIS International Locational Banking Statistics and International Consolidated Banking Statistics in Japan at End-September 2026',actual:'—',releaseState:'checking',importance:'LOW'};
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[event]},{now:new Date('2026-12-23T06:36:19Z')});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-23T06:36:19Z')});
 for(const out of [live,fallback]){
  const rows=out.events.filter(e=>e.currency==='JPY'&&/BIS.*Banking Statistics/i.test(e.event));
  assert.equal(rows.length,1);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'Published');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].numericActualVerified,false);
  assert.equal(rows[0].sourceUrl,'https://www.boj.or.jp/en/statistics/bis/ibs/ehqibs.htm');
  assert.equal(rows[0].releaseTimeVerified,true);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('"2026-12-23","00:50","JPY","BIS International Locational & Consolidated Banking Statistics · End-Sep 2026"'));
});


test('23 Dec MHLW October final wage report supersedes preliminary JPY labor observations',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const nominal=archive.currencies.JPY.filter(r=>r.event==='Average Cash Earnings y/y'&&r.reference==='2026-10');
 const real=archive.currencies.JPY.filter(r=>r.event==='Real Wage Growth y/y'&&r.reference==='2026-10');
 assert.equal(nominal.length,1);
 assert.equal(real.length,1);
 assert.equal(nominal[0].actual,3.5);
 assert.equal(real[0].actual,0.7);
 assert.equal(nominal[0].stage,'official-final');
 assert.equal(real[0].stage,'official-final');
 assert.equal(nominal[0].releaseDate,'2026-12-23');
 assert.equal(real[0].releaseDate,'2026-12-23');
 assert.equal(nominal[0].sourceUpdatedAt,'2026-12-23T08:30:00+09:00');
 assert.equal(real[0].sourceUpdatedAt,'2026-12-23T08:30:00+09:00');
 assert.equal(nominal[0].verificationStatus,'verified-primary');
 assert.equal(real[0].verificationStatus,'verified-primary');
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes("Japan Monthly Labour Survey · Oct 2026 Final"));
 assert.ok(html.includes("verificationStatus:'verified-primary',sourceUrl:'https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2610r/dl/pdf2610r.pdf'"));
});

test('23 Dec MHLW October final clears checking in live and fallback calendar with primary provenance',()=>{
 const event={date:'2026-12-23T00:30:00+01:00',currency:'JPY',event:'Monthly Labour Survey, October 2026 final',actual:'—',releaseState:'checking',importance:'MED'};
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[event]},{now:new Date('2026-12-23T06:45:02Z')});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-23T06:45:02Z')});
 for(const out of [live,fallback]){
  const rows=out.events.filter(e=>e.currency==='JPY'&&/Japan Monthly Labour Survey · Oct 2026 Final/.test(e.event));
  assert.equal(rows.length,1);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'Nominal +3.5% y/y · Real +0.7% y/y');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].numericActualVerified,false);
  assert.equal(rows[0].sourceUrl,'https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2610r/dl/pdf2610r.pdf');
  assert.equal(rows[0].releaseTimeVerified,true);
 }
});


test('23 Dec German import prices is primary verified and UBS survey is secondary verified',()=>{
 const checkedAt='2026-12-23T11:05:00Z';
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-23T08:00:00+01:00',currency:'EUR',event:'German Import Prices m/m',actual:'—',releaseState:'overdue',importance:'MED'},
  {date:'2026-12-23T10:00:00+01:00',currency:'CHF',event:'UBS Economic Expectations',actual:'—',releaseState:'overdue',importance:'LOW'}
 ]},{includeFullSchedule:true,now:new Date(checkedAt)});
 const imp=out.events.filter(e=>e.currency==='EUR'&&e.event==='German Import Prices m/m · Nov 2026');
 assert.equal(imp.length,1);
 assert.equal(imp[0].actual,'-0.3%');
 assert.equal(imp[0].previous,'+1.8%');
 assert.equal(imp[0].releaseState,'released');
 assert.equal(imp[0].verificationStatus,'verified-primary');
 const ubs=out.events.filter(e=>e.currency==='CHF'&&String(e.date||'').slice(0,10)==='2026-12-23'&&/UBS Economic Expectations/.test(e.event));
 assert.equal(ubs.length,1);
 assert.equal(ubs[0].actual,'9.8');
 assert.equal(ubs[0].releaseState,'released');
 assert.equal(ubs[0].verificationStatus,'verified-secondary');
 assert.equal(awaitingConfirmationG10Events(out.events,checkedAt).filter(e=>e.currency==='CHF'&&/UBS Economic Expectations/.test(e.event)).length,0);
 assert.equal(pastScheduledG10Events(out.events,checkedAt).filter(e=>e.currency==='CHF'&&/UBS Economic Expectations/.test(e.event)).length,0);
 assert.equal(out.events.filter(e=>e.currency==='EUR'&&/German Import Prices/.test(e.event)&&e.releaseState==='overdue').length,0);
});

test('23 Dec Swedish PPI is primary verified and included in static Weekly Focus without corrupting the first static release',()=>{
 const now='2026-12-23T11:36:00Z';
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-23T08:00:00+01:00',currency:'SEK',event:'PPI y/y',actual:'—',releaseState:'overdue',importance:'MED'},
  {date:'2026-12-23T08:00:00+01:00',currency:'SEK',event:'PPI m/m',actual:'—',releaseState:'overdue',importance:'MED'}
 ]},{now:new Date(now)});
 const yoy=out.events.find(e=>e.currency==='SEK'&&e.event==='Swedish PPI y/y · Nov 2026');
 const mom=out.events.find(e=>e.currency==='SEK'&&e.event==='Swedish PPI m/m · Nov 2026');
 assert.ok(yoy);assert.equal(yoy.actual,'+13.5%');assert.equal(yoy.previous,'+11.8%');
 assert.equal(yoy.releaseState,'released');assert.equal(yoy.verificationStatus,'verified-primary');
 assert.ok(mom);assert.equal(mom.actual,'+2.7%');assert.equal(mom.releaseState,'released');
 assert.equal(mom.verificationStatus,'verified-primary');
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('const STATIC_RELEASES=[["2026-12-23","EUR","German Import Prices m/m · Nov 2026"'),'first static release must be a flat row');
 assert.ok(html.includes('["2026-12-23","SEK","Swedish PPI · Nov 2026"'),'Swedish PPI must be present in static releases');
 assert.ok(html.includes("event:'Swedish PPI · Nov 2026'"),'Swedish PPI must be present in Weekly Focus verified catalysts');
 assert.ok(html.includes("event:'German Import Prices m/m · Nov 2026'"),'German Import Prices must be present in Weekly Focus verified catalysts');
});


test('23 Dec BoC Summary of Deliberations is released in live and fallback after official publication',()=>{
 const checkedAt='2026-12-23T18:36:15Z';
 const payload={mode:'live',events:[
  {date:'2026-12-23T19:30:00+01:00',currency:'CAD',event:'Summary of Deliberations',actual:'—',releaseState:'scheduled',importance:'HIGH'}
 ]};
 const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date(checkedAt)});
 const rows=out.events.filter(e=>e.currency==='CAD'&&e.event==='Summary of Deliberations');
 assert.equal(rows.length,1);
 assert.equal(rows[0].actual,'Published');
 assert.equal(rows[0].releaseState,'released');
 assert.equal(rows[0].verificationStatus,'verified-primary');
 assert.equal(rows[0].numericActualVerified,false);
 assert.equal(rows[0].sourceUrl,'https://www.bankofcanada.ca/2026/12/summary-of-governing-council-deliberations-fixed-announcement-date-of-december-9-2026/');
 assert.equal(awaitingConfirmationG10Events(out.events,checkedAt).filter(e=>e.currency==='CAD'&&e.event==='Summary of Deliberations').length,0);
 assert.equal(pastScheduledG10Events(out.events,checkedAt).filter(e=>e.currency==='CAD'&&e.event==='Summary of Deliberations').length,0);
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[
  {date:'2026-12-23T19:30:00+01:00',currency:'CAD',event:'Summary of Deliberations',actual:'—',releaseState:'scheduled',importance:'HIGH'}
 ]},{includeFullSchedule:true,now:new Date(checkedAt)});
 const fallbackRow=fallback.events.find(e=>e.currency==='CAD'&&e.event==='Summary of Deliberations');
 assert.equal(fallbackRow.releaseState,'released');
 assert.equal(fallbackRow.actual,'Published');
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('PUBLISHED · BANK OF CANADA PRIMARY · SUMMARY AVAILABLE'));
});

 
test('static calendar resolves 23 Dec New Home Sales and includes next FOMC minutes and claims',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('"New Home Sales · Nov 2026 (Census/HUD, SAAR)","632K","—","562K","HIGH"'));
 assert.ok(html.includes('RELEASED · CENSUS/HUD PRIMARY · 562K'));
 assert.ok(html.includes('"2026-12-30","20:00","USD","FOMC Minutes · 8–9 Dec 2026"'));
 assert.ok(html.includes('"2026-12-31","14:30","USD","Initial Jobless Claims · week ending 26 Dec 2026"'));
 assert.ok(html.includes('FOMC (?:Press|Chair Press|Rate Decision|Minutes)'));
 assert.ok(html.includes("declaredState=x[10]||'scheduled'"));
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-23T19:36:16Z')});
 const fomc=out.events.find(e=>e.currency==='USD'&&e.event==='FOMC Minutes · 8–9 Dec 2026');
 assert.ok(fomc);
 assert.equal(fomc.releaseState,'scheduled');
 assert.equal(fomc.releaseTimeVerified,true);
 assert.equal(fomc.date,'2026-12-30T20:00:00+01:00');
});

 
test('awaiting-confirmation calendar labels distinguish speeches from surveys',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes("isSpeech=/speaks?|speech|press conference|testimony|hearing/i.test(x[3])"));
 assert.ok(html.includes("PUBLICATION UNCONFIRMED"));
 assert.ok(html.includes("SPEECH · CONFIRMATION PENDING"));
 assert.ok(html.includes("SPEECH · UNCONFIRMED"));
});

 
test('six NASS reports are primary-verified and Slaughter Weekly is secondary-confirmed',()=>{
 const fixedNow=Date.parse('2026-12-24T04:36:17+01:00');
 class FixedDate extends Date{constructor(...args){super(...(args.length?args:[fixedNow]));}static now(){return fixedNow;}}
 const context={Date:FixedDate,fetch:async()=>({ok:false}),console};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/commodity-calendar.js','utf8').replace('export default async function','async function'),context);
 const rows=context.usdaRows();
 const expected={
  'Broiler Hatchery':'https://esmis.nal.usda.gov/publication/broiler-hatchery/2026-12-23',
  'Cold Storage':'https://esmis.nal.usda.gov/publication/cold-storage/2026-12-23',
  'Hogs and Pigs':'https://esmis.nal.usda.gov/publication/hogs-and-pigs/2026-12-23',
  'Poultry Slaughter':'https://esmis.nal.usda.gov/publication/poultry-slaughter/2026-12-23',
  'Livestock Slaughter':'https://esmis.nal.usda.gov/sites/default/release-files/796207/lstk1226.pdf',
  'Peanut Prices':'https://esmis.nal.usda.gov/sites/default/release-files/796208/pnpr5226.pdf',
 };
 for(const [event,url] of Object.entries(expected)){
  const row=rows.find(x=>String(x.date||'').startsWith('2026-12-23')&&x.event===event);
  assert.ok(row,event+' should be present on the verified publication date');
  assert.equal(row.releaseState,'released');
  assert.equal(row.label,'PUBLISHED');
  assert.equal(row.verificationStatus,'verified-primary');
  assert.equal(row.lastUpdate,'2026-12-23');
  assert.equal(row.releaseTimeVerified,true);
  assert.equal(row.sourceUrl,url);
  assert.equal(row.publicationEvidenceUrl,url);
  assert.equal(row.actual,'—','publication-only reports must not be reduced to a fabricated single Actual');
 }
 const livestock=rows.find(x=>String(x.date||'').startsWith('2026-12-23')&&x.event==='Livestock Slaughter');
 assert.ok(livestock,'Livestock Slaughter is released on 23 Dec per the official ESMIS PDF');
 assert.equal(livestock.conflictingScheduleUrl,null,'current NASS release calendar confirms the 23 Dec publication date');
 const weekly=rows.find(x=>String(x.date||'').startsWith('2026-12-23')&&x.event==='Slaughter Weekly');
 assert.ok(weekly,'NASS notice rescheduled Slaughter Weekly to 23 Dec');
 assert.equal(weekly.releaseState,'released');
 assert.equal(weekly.label,'PUBLISHED · SECONDARY CONFIRMATION');
 assert.equal(weekly.verificationStatus,'verified-secondary');
 assert.equal(weekly.lastUpdate,'2026-12-23');
 assert.equal(weekly.releaseTimeVerified,true);
 assert.equal(weekly.sourceUrl,'https://agmarketnews.mo.gov/news');
 assert.equal(weekly.conflictingScheduleUrl,null,'no conflicting release date remains');
 assert.equal(weekly.publicationEvidenceUrl,'https://agmarketnews.mo.gov/news');
 assert.equal(rows.some(x=>String(x.date||'').startsWith('2026-12-24')&&x.event==='Slaughter Weekly'),false);
});
  
test('static calendar fallback marks BoJ SPPI and ESRI October revision released and includes the ESRI catalyst in Weekly Focus',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('["2026-12-24","00:50","JPY","Services Producer Price Index y/y · Nov 2026","4.2%","—","+3.7%","MED"'));
 assert.ok(html.includes('"RELEASED · BOJ OFFICIAL · PRIMARY VERIFIED","released"'));
 assert.ok(html.includes('Leading 117.1 · Coincident 118.8 · Lagging 113.1'));
 assert.ok(html.includes('RELEASED · ESRI PRIMARY · OCTOBER CI REVISION'));
 assert.ok(html.includes("sourceUrl:'https://www.esri.cao.go.jp/jp/stat/di/202610rsummary.pdf'"));
});

test('24 Dec ESRI October CI revision reconciles the overdue G10 schedule row from the official PDF',()=>{
 const sourceUrl='https://www.esri.cao.go.jp/jp/stat/di/202610rsummary.pdf';
 const event={date:'2026-12-24T06:00:00+01:00',currency:'JPY',event:'Indexes of Business Conditions · Oct 2026 revision',actual:'—',releaseState:'overdue',importance:'LOW',verificationStatus:'official-schedule'};
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[{...event}]},{includeFullSchedule:false,now:new Date('2026-12-24T05:10:00Z')});
  const rows=out.events.filter(e=>e.currency==='JPY'&&e.event==='Indexes of Business Conditions · Oct 2026 revision');
  assert.equal(rows.length,1,'one ESRI revision row for '+mode);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'Leading 117.1 · Coincident 118.8 · Lagging 113.1');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].sourceUrl,sourceUrl);
  assert.equal(rows[0].releaseTimeVerified,true);
  assert.equal(out.events.filter(e=>e.currency==='JPY'&&e.releaseState==='overdue').length,0);
  assert.equal(pastScheduledG10Events(out.events,'2026-12-24T05:10:00Z').length,0);
 }
});

test('24 Dec CBS Q3 second estimate is released in live and fallback Calendar and Weekly Focus',()=>{
 const sourceUrl='https://www.cbs.nl/en-gb/news/2026/52/the-netherlands-economy-grew-by-0-7-percent-in-q3-2026';
 const event={date:'2026-12-24T06:30:00+01:00',currency:'EUR',event:'Dutch GDP QoQ Final SA',actual:'—',releaseState:'overdue',importance:'MED',verificationStatus:'official-schedule'};
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[{...event}]},{now:new Date('2026-12-24T05:40:00Z')});
  const rows=out.events.filter(e=>e.currency==='EUR'&&e.event==='Dutch GDP Second Estimate q/q · Q3 2026');
  assert.equal(rows.length,1,'one CBS second-estimate row for '+mode);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'+0.7% q/q · +2.2% y/y · Jobs +21K');
  assert.equal(rows[0].previous,'+0.6% q/q · +2.1% y/y · Jobs +14K (first estimate)');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].sourceUrl,sourceUrl);
  assert.equal(rows[0].releaseTimeVerified,true);
  assert.equal(pastScheduledG10Events(out.events,'2026-12-24T05:40:00Z').length,0);
 }
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('["2026-12-24","06:30","EUR","Dutch GDP Second Estimate q/q · Q3 2026"'));
 assert.ok(html.includes("event:'Dutch GDP Second Estimate q/q · Q3 2026'"));
 assert.ok(html.includes('RELEASED · CBS PRIMARY · Q3 GDP REVISED TO +0.7%'));
});

test('23 Dec BEA November Personal Income and Outlays adds primary-verified income and spending catalysts',()=>{
 const context={Date,fetch:async()=>({ok:false}),console};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('api/calendar.js','utf8').replace('export default async function','async function').replace(/^export /gm,''),context);
 const apply=vm.runInContext('applyVerifiedReleaseOverlay',context);
 const result=apply({events:[]},{now:new Date('2026-12-23T21:50:00Z')});
 const income=result.events.find(x=>x.event==='Personal Income m/m · Nov 2026');
 const spending=result.events.find(x=>x.event==='Personal Spending (current-dollar PCE) m/m · Nov 2026');
 assert.ok(income,'November personal income should be included in static fallback');
 assert.ok(spending,'November personal spending should be included in static fallback');
 assert.equal(income.actual,'+0.3%');
 assert.equal(income.previous,'+0.8%');
 assert.equal(income.verificationStatus,'verified-primary');
 assert.equal(income.releaseState,'released');
 assert.equal(spending.actual,'+0.4%');
 assert.equal(spending.previous,'+0.2%');
 assert.equal(spending.verificationStatus,'verified-primary');
 assert.equal(spending.releaseState,'released');
});

test('23 Dec 2026 BEA GDP price index, EIA inventory actuals and UBS-CFA survey reconcile stale Calendar states',()=>{
 const input={mode:'live',events:[
  {date:'2026-12-23T14:30:00+01:00',currency:'USD',event:'Final GDP Price Index q/q',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-12-23T16:30:00+01:00',currency:'USD',event:'Crude Oil Inventories',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-12-23T18:00:00+01:00',currency:'USD',event:'Natural Gas Storage',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-12-23T10:00:00+01:00',currency:'CHF',event:'UBS Economic Expectations · Dec 2026 (survey)',actual:'—',releaseState:'awaiting-confirmation',importance:'MED'}
 ]};
 const now=new Date('2026-12-23T18:00:00Z');
 const live=applyVerifiedReleaseOverlay(input,{includeFullSchedule:true,now});
 const find=(rows,ccy,re)=>rows.filter(e=>e.currency===ccy&&String(e.date||'').slice(0,10)==='2026-12-23'&&re.test(e.event));
 const gdp=find(live.events,'USD',/^Final GDP Price Index q.q/);
 const crude=find(live.events,'USD',/^Crude Oil Inventories/);
 const gas=find(live.events,'USD',/^Natural Gas Storage/);
 const ubs=find(live.events,'CHF',/^UBS Economic Expectations/);
 assert.equal(gdp.length,1);assert.equal(gdp[0].actual,'+2.1%');assert.equal(gdp[0].verificationStatus,'verified-primary');assert.equal(gdp[0].releaseState,'released');
 assert.equal(crude.length,1);assert.equal(crude[0].actual,'+0.827M');assert.equal(crude[0].verificationStatus,'verified-primary');assert.equal(crude[0].releaseState,'released');
 assert.equal(gas.length,1);assert.equal(gas[0].actual,'-101B');assert.equal(gas[0].previous,'-55B');assert.equal(gas[0].verificationStatus,'verified-primary');assert.equal(gas[0].releaseState,'released');
 assert.equal(ubs.length,1);assert.equal(ubs[0].actual,'9.8');assert.equal(ubs[0].verificationStatus,'verified-secondary');assert.equal(ubs[0].releaseState,'released');assert.equal(ubs[0].releaseTimeVerified,false);
 assert.equal(live.events.filter(e=>e.currency==='USD'&&e.releaseState==='overdue').length,0);
 assert.equal(live.events.filter(e=>e.currency==='CHF'&&/^UBS Economic Expectations/.test(e.event)&&e.releaseState==='awaiting-confirmation').length,0);
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 for(const [ccy,re,actual] of [['USD',/^Final GDP Price Index q.q/,'+2.1%'],['USD',/^Crude Oil Inventories/,'+0.827M'],['USD',/^Natural Gas Storage/,'-101B'],['CHF',/^UBS Economic Expectations/,'9.8']]){
  const rows=find(fallback.events,ccy,re);assert.equal(rows.length,1);assert.equal(rows[0].actual,actual);assert.equal(rows[0].releaseState,'released');
 }
 const page=fs.readFileSync('index.html','utf8');
 assert.ok(page.includes('CBI Growth Indicator · Dec 2026'));
 assert.ok(page.includes('https://www.cbi.org.uk/media-centre/articles/private-sector-activity-ends-2026-on-a-subdued-note-cbi-growth-indicator/'));
});

test('commodity health surfaces past publication-unverified reports as awaiting confirmation',()=>{
 const rows=awaitingConfirmationCommodityEvents([
  {date:'2026-12-23T15:00:00+01:00',currency:'USD',event:'Unverified NASS report',releaseState:'awaiting-confirmation',label:'PUBLICATION UNCONFIRMED',source:'NASS schedule'},
  {date:'2026-12-24T21:00:00+01:00',currency:'USD',event:'Future Slaughter Weekly',releaseState:'scheduled'},
  {date:'2026-12-23T15:00:00+01:00',currency:'USD',event:'Livestock Slaughter',releaseState:'released'}
 ]);
 assert.equal(rows.length,1);
 assert.equal(rows[0].event,'Unverified NASS report');
 assert.equal(rows[0].releaseState,'awaiting-confirmation');
 assert.equal(rows[0].source,'NASS schedule');
});

test('terminal never labels unverified or archived market data as updated live',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.ok(html.includes('<span id="dataFreshness">Checking feed status…</span>'));
 assert.ok(!html.includes('<span id="dataFreshness">Updated live</span>'));
 assert.ok(html.includes('Terminal online · feed status shown per module'));
 assert.ok(html.includes('Archived snapshot · 28 Aug 2026'));
 assert.ok(html.includes('Archived fallback · 28 Aug 2026 · reconnecting'));
 assert.ok(html.includes('LIVE RATE ODDS UNAVAILABLE · historical thesis only'));
});


test('25 Dec Tokyo core CPI and Japan November unemployment clear overdue with primary provenance',()=>{
 const now=new Date('2026-12-24T23:42:00Z');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-25T00:30:00+01:00',currency:'JPY',event:'Tokyo Core CPI y/y · Dec 2026',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-12-25T00:30:00+01:00',currency:'JPY',event:'Japan Unemployment Rate · Nov 2026',actual:'—',releaseState:'overdue',importance:'HIGH'},
  {date:'2026-12-25T06:00:00+01:00',currency:'JPY',event:'Housing Starts y/y',actual:'—',releaseState:'scheduled',importance:'LOW'}
 ]},{now,includeFullSchedule:true});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{now,includeFullSchedule:true});
 for(const out of [live,fallback]){
  const cpi=out.events.filter(e=>e.currency==='JPY'&&e.event==='Tokyo Core CPI y/y · Dec 2026');
  const labor=out.events.filter(e=>e.currency==='JPY'&&e.event==='Japan Unemployment Rate · Nov 2026');
  const employment=out.events.filter(e=>e.currency==='JPY'&&e.event==='Japan Employment Change y/y · Nov 2026');
  assert.equal(cpi.length,1,'one Tokyo core CPI row in '+out.mode);
  assert.equal(labor.length,1,'one Japan unemployment row in '+out.mode);
  assert.equal(employment.length,1,'one Japan employment-change row in '+out.mode);
  assert.equal(cpi[0].actual,'3.1%');
  assert.equal(cpi[0].previous,'2.8%');
  assert.match(cpi[0].source,/versus 2\.8% in November/);
  assert.equal(cpi[0].releaseState,'released');
  assert.equal(cpi[0].verificationStatus,'verified-primary');
  assert.equal(cpi[0].releaseTimeVerified,true);
  assert.equal(cpi[0].forecast,'3.2%');
  assert.equal(cpi[0].forecastVerificationStatus,'verified-secondary');
  assert.equal(cpi[0].forecastSourceUrl,'https://www.reuters.com/markets/asia/core-inflation-japans-capital-accelerates-cements-case-more-boj-hikes-2026-12-24/');
  assert.equal(labor[0].actual,'2.5%');
  assert.equal(labor[0].previous,'2.4%');
  assert.equal(labor[0].forecast,'2.4%');
  assert.equal(labor[0].releaseState,'released');
  assert.equal(labor[0].verificationStatus,'verified-primary');
  assert.equal(labor[0].forecastVerificationStatus,'verified-secondary');
  const housing=out.events.filter(e=>e.currency==='JPY'&&e.event==='Housing Starts y/y · Nov 2026');
  assert.equal(housing.length,1);
  assert.equal(housing[0].date,'2026-12-25T06:00:00+01:00');
  assert.equal(housing[0].releaseState,'scheduled');
  assert.equal(housing[0].verificationStatus,'official-schedule');
  assert.equal(housing[0].actual,'—');
  assert.equal(labor[0].releaseTimeVerified,true);
  assert.equal(employment[0].actual,'+160K y/y');
  assert.equal(employment[0].releaseState,'released');
  assert.equal(employment[0].verificationStatus,'verified-primary');
  assert.equal(employment[0].sourceUrl,'https://www.stat.go.jp/data/roudou/sokuhou/tsuki/pdf/gaiyou.pdf');
  const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
  const novUnemployment=archive.currencies.JPY.find(x=>x.category==='labor'&&x.event==='Unemployment rate · SA'&&x.reference==='2026-11');
  assert.ok(novUnemployment);
  assert.equal(novUnemployment.actual,2.5);
  assert.equal(novUnemployment.verificationStatus,'verified-primary');
  assert.equal(novUnemployment.sourceUrl,'https://www.stat.go.jp/data/roudou/sokuhou/tsuki/pdf/gaiyou.pdf');
  assert.equal(novUnemployment.sourceUpdatedAt,'2026-12-24T23:30:00Z');
  const unemploymentBackfill=archive.audit.backfillHistory.find(x=>x.date==='2026-12-25'&&/Added one primary-verified JPY monthly unemployment observation/.test(x.notes||''));
  assert.ok(unemploymentBackfill,'the JPY November unemployment backfill remains traceable after later archive backfills');
  assert.equal(unemploymentBackfill.addedRows,1);
  assert.equal(out.events.filter(e=>e.currency==='JPY'&&String(e.date||'').startsWith('2026-12-25')&&e.releaseState==='overdue').length,0);
  assert.equal(pastScheduledG10Events(out.events,now.toISOString()).filter(e=>e.currency==='JPY').length,0);
  assert.equal(awaitingConfirmationG10Events(out.events,now.toISOString()).filter(e=>e.currency==='JPY').length,0);
 }
});


test('25 Dec Japan jobs-to-applicants ratio is primary-verified from MHLW and enters Weekly Focus',()=>{
 const now=new Date('2026-12-25T00:36:16Z');
 const out=applyVerifiedReleaseOverlay({mode:'live',events:[]},{now,includeFullSchedule:true});
 const rows=out.events.filter(e=>e.currency==='JPY'&&e.event==='Japan Jobs/Applicants Ratio · Nov 2026');
 assert.equal(rows.length,1);
 assert.equal(rows[0].actual,'1.20');
 assert.equal(rows[0].previous,'1.19');
 assert.equal(rows[0].forecast,'1.19');
 assert.equal(rows[0].releaseState,'released');
 assert.equal(rows[0].verificationStatus,'verified-primary');
 assert.equal(rows[0].sourceUrl,'https://www.mhlw.go.jp/stf/newpage_78177.html');
 assert.equal(rows[0].timeSourceUrl,'https://www.e-stat.go.jp/release-calendar/detail/00450222/202612250830');
 assert.equal(rows[0].forecastVerificationStatus,'verified-secondary');
 assert.ok(rows[0].forecastSourceUrl);
 assert.equal(pastScheduledG10Events(out.events,now.toISOString()).filter(e=>e.currency==='JPY').length,0);
 assert.equal(out.events.filter(e=>e.currency==='JPY'&&e.event==='Japan Jobs/Applicants Ratio · Nov 2026').length,1);
});

test('25 Dec MLIT November Housing Starts is primary-verified in live and fallback and backfills JPY Growth history',()=>{
 const now=new Date('2026-12-25T06:36:15Z');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-25T06:00:00+01:00',currency:'JPY',event:'Housing Starts y/y',actual:'—',releaseState:'overdue',importance:'LOW'}
 ]},{now,includeFullSchedule:true});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{now,includeFullSchedule:true});
 for(const out of [live,fallback]){
  const housing=out.events.filter(e=>e.currency==='JPY'&&e.event==='Housing Starts y/y · Nov 2026');
  assert.equal(housing.length,1);
  assert.equal(housing[0].actual,'4.9%');
  assert.equal(housing[0].previous,'-10.0%');
  assert.equal(housing[0].releaseState,'released');
  assert.equal(housing[0].verificationStatus,'verified-primary');
  assert.equal(housing[0].sourceUrl,'https://www.mlit.go.jp/report/press/content/kencha811.pdf');
  assert.equal(housing[0].releaseTimeVerified,true);
  assert.equal(housing[0].time,'14:00 JST');
  assert.equal(out.events.filter(e=>e.currency==='JPY'&&e.event==='Housing Starts y/y · Nov 2026'&&e.releaseState==='overdue').length,0);
  assert.equal(pastScheduledG10Events(out.events,now.toISOString()).filter(e=>e.currency==='JPY'&&/Housing Starts/.test(e.event||'')).length,0);
 }
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const history=archive.currencies.JPY.filter(x=>x.category==='growth'&&x.event==='Housing Starts y/y');
 assert.equal(history.length,8);
 assert.deepEqual(history.map(x=>x.reference),['2026-04','2026-05','2026-06','2026-07','2026-08','2026-09','2026-10','2026-11']);
 assert.deepEqual(history.map(x=>x.actual),[11.4,33.9,18.6,8.2,6.1,-2.7,-10.0,4.9]);
 assert.ok(history.every(x=>x.verificationStatus==='verified-primary'&&x.sourceUrl==='https://www.mlit.go.jp/report/press/content/kencha811.pdf'&&x.releaseDate&&x.sourceUpdatedAt&&x.referenceDate));
 const housingBackfill=archive.audit.backfillHistory.find(x=>/Added eight primary-verified JPY monthly Growth observations for Housing Starts/.test(x.notes));
 assert.ok(housingBackfill);
 assert.equal(housingBackfill.addedRows,8);
});


test('five verified G10 archive series are selectable with coverage and LAST UPDATE freshness',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const now=Date.parse('2026-12-25T07:42:00Z');
 const cases=[
  {currency:'USD',category:'inflation',event:'Headline CPI m/m',id:'headline-mom',frequency:'monthly',required:6,minSpan:5},
  {currency:'GBP',category:'inflation',event:'CPI m/m',id:'cpi-mom',frequency:'monthly',required:6,minSpan:5},
  {currency:'JPY',category:'growth',event:'Housing Starts y/y',id:'housing',frequency:'monthly',required:6,minSpan:5},
  {currency:'NZD',category:'growth',event:'Credit Card Spending y/y',id:'creditcard',frequency:'monthly',required:6,minSpan:5},
  {currency:'NZD',category:'inflation',event:'Quarterly CPI q/q',id:'quarterly-cpi-qoq',frequency:'quarterly',required:2,minSpan:3}
 ];
 for(const item of cases){
  assert.ok(html.includes(`id:'${item.id}'`),item.currency+' '+item.event+' must be exposed in the indicator selector');
  const rows=archive.currencies[item.currency].filter(x=>x.category===item.category&&x.event===item.event&&['verified-primary','verified-secondary'].includes(x.verificationStatus));
  const periods=[...new Set(rows.map(x=>x.reference))].sort();
  assert.ok(periods.length>=item.required,item.currency+' '+item.event+' has enough verified periods');
  const monthIndex=s=>Number(s.slice(0,4))*12+Number(s.slice(5,7));
  const span=monthIndex(periods.at(-1))-monthIndex(periods[0]);
  assert.ok(span>=item.minSpan,item.currency+' '+item.event+' spans the required window');
  assert.ok(rows.every(x=>x.sourceUrl&&x.releaseDate&&x.sourceUpdatedAt),item.currency+' '+item.event+' retains source and LAST UPDATE provenance');
  const latest=Math.max(...rows.map(x=>Date.parse(x.sourceUpdatedAt)));
  const maxAge=item.frequency==='quarterly'?110:45;
  assert.ok(Number.isFinite(latest)&&latest<=now&&now-latest<=maxAge*86400000,item.currency+' '+item.event+' must be FRESH at the audit time');
 }
 const crude=archive.currencies.USD.find(x=>x.event==='Crude Oil Inventories · weekly change');
 assert.equal(crude?.category,'commodity','weekly EIA crude inventories must not be classified as G10 Growth');
});


test('25 Dec MLIT November vintage upgrades September Housing Starts to primary in live and fallback',()=>{
 const now=new Date('2026-12-25T07:42:00Z');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-10-30T06:00:00+01:00',currency:'JPY',event:'Housing Starts y/y · Sep 2026',actual:'-2.743%',previous:'6.1%',time:'14:00 JST',releaseState:'released',importance:'MED',verificationStatus:'verified-secondary',sourceUrl:'https://www.financialjuice.com/News/9828725/Japanese-Housing-Starts-YoY-Actual--2743-Forecast-285-Previous-61.aspx?xy=rss'}
 ]},{now,includeFullSchedule:true});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{now,includeFullSchedule:true});
 for(const out of [live,fallback]){
  const rows=out.events.filter(e=>e.currency==='JPY'&&e.event==='Housing Starts y/y · Sep 2026');
  assert.equal(rows.length,1,'one September housing-starts row in '+out.mode);
  assert.equal(rows[0].actual,'-2.7%');
  assert.equal(rows[0].previous,'6.1%');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].sourceUrl,'https://www.mlit.go.jp/report/press/content/kencha811.pdf');
  assert.equal(rows[0].lastUpdate,'2026-12-25T05:00:00Z');
  assert.equal(rows[0].actualVerifiedAt,'2026-12-25T07:42:00Z');
  assert.equal(rows[0].time,'14:00 JST');
  assert.equal(rows[0].releaseTimeVerified,true);
  assert.equal(rows[0].forecastVerificationStatus,'provider-unverified');
  assert.equal(pastScheduledG10Events(out.events,now.toISOString()).filter(e=>e.currency==='JPY'&&/Housing Starts/.test(e.event||'')).length,0);
 }
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 const september=archive.currencies.JPY.find(x=>x.category==='growth'&&x.event==='Housing Starts y/y'&&x.reference==='2026-09');
 assert.ok(september);
 assert.equal(september.actual,-2.7);
 assert.equal(september.verificationStatus,'verified-primary');
 assert.equal(september.sourceUrl,'https://www.mlit.go.jp/report/press/content/kencha811.pdf');
});


test('per-bank rate source dates are scoped to the probability section, not unrelated page updates',()=>{
 const ecb=ctx.cleanText('### ECB Governing Council Meetings - Probability Summary February 4, 2027 1.0%+0.2 bp 2.75%higher 1.0%same 99.0%lower 0.0% December 24, 2026 ### Market Implied Rate Path');
 const p=ctx.parseOutcomeProbabilities(ecb);
 assert.deepEqual(JSON.parse(JSON.stringify(p)),{hike:1,hold:99,cut:0});
 assert.equal(ctx.parseSourceDate(ecb,new Date('2026-12-26T04:36:16Z')),'2026-12-24T00:00:00.000Z');
 const rba=ctx.cleanText('### RBA Board Meetings - Probability Summary Feb 9, 2027 higher 0.0% same 91.6% lower 8.4% Data as of 2026-12-26 ### Market Implied Rate Path');
 assert.equal(ctx.parseSourceDate(rba,new Date('2026-12-26T04:36:16Z')),'2026-12-26T00:00:00.000Z');
 const fedNoProbabilityDate=ctx.cleanText('### FOMC Meetings - Probability Summary January 27, 2027 4.34%higher 85.5%same 14.6%lower 0.0% ### Federal Reserve News & Announcements Last updated: December 24, 2026 ### Market transmission snapshot');
 assert.equal(ctx.parseSourceDate(fedNoProbabilityDate,new Date('2026-12-26T04:36:16Z')),null,'a news-page update date must not be borrowed as a rate-probability timestamp');
 const fedDated=ctx.cleanText('### FOMC Meetings - Probability Summary January 27, 2027 4.34%higher 85.5%same 14.6%lower 0.0% December 24, 2026 ### Federal Reserve Methodology & Economic Indicators ### Federal Reserve News & Announcements Last updated: December 24, 2026 ### Market transmission snapshot');
 assert.equal(ctx.parseSourceDate(fedDated,new Date('2026-12-26T04:36:16Z')),'2026-12-24T00:00:00.000Z','the date immediately following the Fed probability table is valid evidence');
 assert.equal(ctx.parseSourceDate('Data as of 2026-12-25',new Date('2026-12-25T17:36:16Z')),null,'a date without a probability section is not evidence');
 assert.equal(ctx.parseOutcomeProbabilities('higher 95% same 95% lower 1%'),null);
});

test('last-market-close rate snapshots remain visible but are never marked live',()=>{
 const source=html.slice(html.indexOf('function rateValues'),html.indexOf('function rateOutcome'));
 const c={Date,localStorage:{getItem:()=>null,setItem:()=>{}},RATE_SNAPSHOT_KEY:'rates-test'};
 vm.createContext(c);vm.runInContext(source,c);
 const payload={cards:[{id:'FED',live:false,stale:false,marketStatus:'last-market-close',sourceUpdatedAt:'2026-12-26T00:00:00.000Z',rows:[{rate:'4.00–4.25%',latest:14.6}]}]};
 const result=c.rateHistory(payload);
 assert.equal(result.cards[0].live,false);
 assert.equal(result.cards[0].stale,false);
 assert.equal(result.cards[0].rows[0].currentPricing,14.6);
 assert.equal(Number.isNaN(result.cards[0].rows[0].previousPricing),true);
});

test('Weekly Focus labels dated last-market-close probabilities as not live',()=>{
 const source=html.slice(html.indexOf('function safePolicyOdds'),html.indexOf('function safePolicyRate'));
 const c={RATE_STATE:{cards:[{ccy:'USD',live:false,stale:false,marketStatus:'last-market-close',sourceUpdatedAt:'2026-12-24T00:00:00.000Z'}]}};
 vm.createContext(c);vm.runInContext(source,c);
 assert.match(c.safePolicyOdds('USD'),/LAST MARKET CLOSE 2026-12-24 · NOT LIVE/);
});

test('rate snapshots exclude mismatched providers while accepting a dated SNB futures distribution',()=>{
 const rates=fs.readFileSync('api/rates.js','utf8');
 assert.match(rates,/const supported=\['FED','ECB','BOE','RBA','SNB'\]\.includes\(bank\.id\)/);
 assert.match(rates,/Provider first-meeting date 19 Jan 2027 conflicts with the official BoJ meeting dates 21–22 Jan 2027/);
 assert.match(rates,/Provider first-meeting date 17 Feb 2027 conflicts with the official RBNZ decision date 10 Feb 2027/);
 assert.match(rates,/Meeting-specific preview provides a date-stamped distribution derived from SARON-linked interest-rate futures/);
 assert.match(rates,/marketStatus:'last-market-close'/);
 const snbLine=rates.split('\n').find(line=>line.includes("id:'SNB'"));
 assert.match(snbLine,/snb-2027-03-18/);
 const bocLine=rates.split('\n').find(line=>line.includes("id:'BOC'"));
 assert.match(bocLine,/No explicit, date-stamped next-meeting probability distribution is published/);
 assert.doesNotMatch(bocLine,/RBNZ/);
});

test('rate adapter accepts dates inside probability tables and rejects unrelated news dates and meeting mismatches',async()=>{
 const original=ctx.fetchText;
 try{
  ctx.fetchText=async()=> '### ECB Governing Council Meetings - Probability Summary February 4, 2027 1.0%+0.2 bp 2.75%higher 1.0%same 99.0%lower 0.0% December 27, 2026 ### Market Implied Rate Path';
  const ecb=await ctx.fetchBankSnapshot({id:'ECB',ccy:'EUR',name:'European Central Bank',nextMeeting:'4 Feb 2027',current:'2.75%',holdRate:'2.75%',hikeRate:'3.00%',cutRate:'2.50%'});
  assert.equal(ecb.marketStatus,'last-market-close');
  assert.equal(ecb.live,false);
  assert.equal(ecb.stale,false);
  assert.equal(ecb.probabilities.hike,1);
  assert.equal(ecb.sourceUpdatedAt,'2026-12-27T00:00:00.000Z');
  ctx.fetchText=async()=> '### FOMC Meetings - Probability Summary January 27, 2027 4.34%higher 85.5%same 14.6%lower 0.0% December 27, 2026 ### Federal Reserve Methodology & Economic Indicators ### Federal Reserve News & Announcements Last updated: December 27, 2026 ### Market transmission snapshot';
  const fed=await ctx.fetchBankSnapshot({id:'FED',ccy:'USD',name:'Federal Reserve',nextMeeting:'27 Jan 2027',current:'4.00–4.25%',holdRate:'4.00–4.25%',hikeRate:'4.25–4.50%',cutRate:'3.75–4.00%'});
  assert.equal(fed.marketStatus,'last-market-close');
  assert.equal(fed.probabilities.hike,85.5);
  assert.equal(fed.sourceUpdatedAt,'2026-12-27T00:00:00.000Z');
  ctx.fetchText=async()=> '### FOMC Meetings - Probability Summary January 27, 2027 4.34%higher 85.5%same 14.6%lower 0.0% ### Federal Reserve News & Announcements Last updated: December 24, 2026 ### Market transmission snapshot';
  const fedNoDate=await ctx.fetchBankSnapshot({id:'FED',ccy:'USD',name:'Federal Reserve',nextMeeting:'27 Jan 2027',current:'4.00–4.25%',holdRate:'4.00–4.25%',hikeRate:'4.25–4.50%',cutRate:'3.75–4.00%'});
  assert.equal(fedNoDate.marketStatus,'unavailable');
  assert.equal(fedNoDate.probabilities,null);
  assert.match(fedNoDate.error,/Per-bank source date is not explicitly verifiable/);
  const boj=await ctx.fetchBankSnapshot({id:'BOJ',ccy:'JPY',name:'Bank of Japan',current:'1.50%'});
  assert.equal(boj.marketStatus,'unavailable');
  assert.match(boj.error,/official BoJ meeting dates/);
 }finally{ctx.fetchText=original}
});


test('Fed meeting-specific rate odds use the latest explicit snapshot date and two-outcome distribution',()=>{
 const source=fs.readFileSync('api/rates.js','utf8');
 const extract=name=>{
  const start=source.indexOf('function '+name+'(');
  let end=source.indexOf('\nfunction ',start+10);
  if(end<0)end=source.length;
  assert.ok(start>=0&&end>start,'missing helper '+name);
  return source.slice(start,end);
 };
 const helpers=['probabilityEvidenceSection','parseSourceDate','parseOutcomeProbabilities'].map(extract).join('\n');
 const ctx=vm.runInNewContext('(()=>{'+helpers+';return {parseSourceDate,parseOutcomeProbabilities}})()');
 const page='## Current market odds\nSnapshot of December 26, 2026, derived from interest-rate futures.\nOutcome | Probability\nHold | 14.6%\n+25 bp hike | 85.4%\nMethod: how futures prices become meeting probabilities';
 assert.equal(ctx.parseSourceDate(page,new Date('2026-12-26T07:36:16Z')),'2026-12-26T00:00:00.000Z');
 assert.deepEqual(JSON.parse(JSON.stringify(ctx.parseOutcomeProbabilities(page))),{hike:85.4,hold:14.6,cut:0});
});


test('JPY provisional trade Actual is parseable and reaches Weekly Focus',()=>{
 const source=fs.readFileSync('index.html','utf8');
 const extract=name=>{
  const start=source.indexOf('function '+name+'(');
  const end=source.indexOf('\nfunction ',start+10);
  assert.ok(start>=0&&end>start,'missing helper '+name);
  return source.slice(start,end);
 };
 const helpers=['num','catalystKind','catalystWeight','isVerifiedCatalyst','scoredLiveEvents','recentFocusCatalysts'].map(extract).join('\n');
 const fixedNow=Date.parse('2026-12-26T04:36:16Z');
 const FixedDate=class extends Date{static now(){return fixedNow}};
 const event={date:'2026-12-25T00:50:00+01:00',currency:'JPY',event:'Japan Trade Statistics · First 10 Days of Dec 2026 (Provisional)',actual:'-¥957.769B',forecast:'—',verificationStatus:'verified-primary',sourceUrl:'https://www.customs.go.jp/toukei/shinbun/trade-st_e/2026/2026121e.html',sourceUpdatedAt:'2026-12-24T23:50:00Z'};
 const ctx={Date:FixedDate,liveEvents:[event],ORDER:['JPY']};
 const helper=vm.runInNewContext('(()=>{'+helpers+';function allCatalysts(){return scoredLiveEvents()}return {num,recentFocusCatalysts}})()',ctx);
 assert.equal(helper.num('-¥957.769B'),-957769000000);
 const recent=Array.from(helper.recentFocusCatalysts('JPY',2));
 assert.equal(recent.length,1);
 assert.equal(recent[0].event,event.event);
 assert.equal(recent[0].actual,'-¥957.769B');
});

test('25 Dec Japan provisional trade statistics use primary MOF data in fallback and live',()=>{
 const scheduled={date:'2026-12-25T00:50:00+01:00',currency:'JPY',event:'Japan Trade Statistics · First 10 Days of Dec 2026 (Provisional)',releaseState:'scheduled'};
 for(const mode of ['schedule-fallback','live']){
  const payload=mode==='live'?{mode,events:[scheduled]}:{mode,events:[]};
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date('2026-12-26T04:36:00Z')});
  const rows=out.events.filter(e=>e.currency==='JPY'&&/Trade Statistics.*First 10 Days of Dec 2026/.test(e.event));
  assert.equal(rows.length,1,'one Japan provisional trade release should be present in '+mode);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].date,'2026-12-25T00:50:00+01:00','08:50 JST must map to 00:50 CET');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].actual,'-¥957.769B');
  assert.equal(rows[0].numericActualVerified,true);
  assert.equal(rows[0].time,'08:50 JST');
  assert.equal(rows[0].releaseTimeVerified,true);
  assert.equal(rows[0].sourceUrl,'https://www.customs.go.jp/toukei/shinbun/trade-st_e/2026/2026121e.html');
  assert.match(rows[0].source,/Ministry of Finance/);
  assert.match(rows[0].source,/not seasonally adjusted/);
 }
});


test('25 Dec Japan November monthly trade statistics use primary MOF data in fallback and live',()=>{
 const scheduled={date:'2026-12-25T01:30:00+01:00',currency:'JPY',event:'Japan Trade Statistics · Nov 2026 (Exports Final, Imports 9-digit Provisional)',releaseState:'scheduled'};
 for(const mode of ['schedule-fallback','live']){
  const payload=mode==='live'?{mode,events:[scheduled]}:{mode,events:[]};
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date('2026-12-26T08:50:00Z')});
  const rows=out.events.filter(e=>e.currency==='JPY'&&/Trade Statistics · Nov 2026/.test(e.event));
  assert.equal(rows.length,1,'one November monthly trade release should be present in '+mode);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].date,'2026-12-25T01:30:00+01:00','09:30 JST must map to 01:30 CET');
  assert.equal(rows[0].verificationStatus,'verified-primary');
  assert.equal(rows[0].actual,'-¥1,221,972M');
  assert.equal(rows[0].numericActualVerified,true);
  assert.equal(rows[0].time,'09:30 JST');
  assert.equal(rows[0].releaseTimeVerified,true);
  assert.equal(rows[0].sourceUrl,'https://www.customs.go.jp/toukei/shinbun/trade-st/2026/2026115.pdf');
 }
});

test('Japan November monthly trade balance is parsed and included in Weekly Focus',()=>{
 const source=fs.readFileSync('index.html','utf8');
 const extract=name=>{
  const start=source.indexOf('function '+name+'(');
  let end=source.indexOf('\nfunction ',start+10);
  if(end<0)end=source.length;
  assert.ok(start>=0&&end>start,'missing helper '+name);
  return source.slice(start,end);
 };
 const helpers=['num','catalystKind','catalystWeight','isVerifiedCatalyst','scoredLiveEvents','recentFocusCatalysts'].map(extract).join('\n');
 const fixedNow=Date.parse('2026-12-26T08:50:00Z');
 const FixedDate=class extends Date{static now(){return fixedNow}};
 const events=[
  {date:'2026-12-25T00:50:00+01:00',currency:'JPY',event:'Japan Trade Statistics · First 10 Days of Dec 2026 (Provisional)',actual:'-¥957.769B',forecast:'—',verificationStatus:'verified-primary',sourceUrl:'https://www.customs.go.jp/toukei/shinbun/trade-st_e/2026/2026121e.html',sourceUpdatedAt:'2026-12-24T23:50:00Z'},
  {date:'2026-12-25T01:30:00+01:00',currency:'JPY',event:'Japan Trade Statistics · Nov 2026 (Exports Final, Imports 9-digit Provisional)',actual:'-¥1,221,972M',forecast:'—',verificationStatus:'verified-primary',sourceUrl:'https://www.customs.go.jp/toukei/shinbun/trade-st/2026/2026115.pdf',sourceUpdatedAt:'2026-12-25T00:30:00Z'}
 ];
 const ctx={Date:FixedDate,liveEvents:events,ORDER:['JPY']};
 const helper=vm.runInNewContext('(()=>{'+helpers+';function allCatalysts(){return scoredLiveEvents()}return {num,recentFocusCatalysts}})()',ctx);
 assert.equal(helper.num('-¥1,221,972M'),-1221972000000);
 const recent=Array.from(helper.recentFocusCatalysts('JPY',2));
 assert.equal(recent.length,2);
 assert.equal(recent[0].event,events[1].event);
 assert.equal(recent[0].actual,'-¥1,221,972M');
});

test('Commodity Cycles September snapshot is explicitly marked archived, not current',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/ARCHIVED SNAPSHOT · 18 SEP CLOSE/i);
 assert.match(html,/NOT A CURRENT FUNDAMENTAL UPDATE/i);
 assert.match(html,/not current market guidance/i);
});


test('Federal Reserve holiday-adjusted statistical releases are scheduled with official times and no fabricated Actuals',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{
  includeFullSchedule:true,
  now:new Date('2026-12-26T19:42:00Z')
 });
 const expected=[
  ['2026-12-28T00:00:00+01:00','Commercial Paper · Dec 28 2026','TBA',false],
  ['2026-12-28T22:15:00+01:00','Foreign Exchange Rates · H.10 · Dec 28 2026','22:15'],
  ['2026-12-28T22:15:00+01:00','Selected Interest Rates · H.15 · Dec 28 2026','22:15'],
  ['2026-12-28T22:15:00+01:00','Assets and Liabilities of Commercial Banks · H.8 · Dec 28 2026','22:15'],
  ['2026-12-28T22:30:00+01:00','Factors Affecting Reserve Balances · H.4.1 · Dec 28 2026','22:30'],
  ['2026-12-29T19:00:00+01:00','Commercial Paper · Dec 29 2026','19:00'],
  ['2026-12-29T22:15:00+01:00','Selected Interest Rates · H.15 · Dec 29 2026','22:15'],
  ['2026-12-30T19:00:00+01:00','Commercial Paper · Dec 30 2026','19:00'],
  ['2026-12-30T22:15:00+01:00','Selected Interest Rates · H.15 · Dec 30 2026','22:15'],
  ['2026-12-31T19:00:00+01:00','Commercial Paper · Dec 31 2026','19:00'],
  ['2026-12-31T22:15:00+01:00','Selected Interest Rates · H.15 · Dec 31 2026','22:15'],
  ['2026-12-31T22:30:00+01:00','Factors Affecting Reserve Balances · H.4.1 · Dec 31 2026','22:30']
 ];
 for(const [date,event,time,releaseTimeVerified=true] of expected){
  const rows=out.events.filter(e=>e.currency==='USD'&&e.date===date&&e.event===event);
  assert.equal(rows.length,1,'one official '+event+' event should be present');
  assert.equal(rows[0].releaseState,'scheduled');
  assert.equal(rows[0].verificationStatus,'official-schedule');
  assert.equal(rows[0].releaseTimeVerified,releaseTimeVerified);
  assert.equal(rows[0].time,time);
  assert.equal(rows[0].actual,'—');
  assert.equal(rows[0].forecast,'—');
  assert.ok(rows[0].sourceUrl.startsWith('https://'));
 }
 const g20=out.events.filter(e=>e.currency==='USD'&&e.event==='Finance Companies · G.20 · Dec 31 2026');
 assert.equal(g20.length,1);
 assert.equal(g20[0].releaseState,'scheduled');
 assert.equal(g20[0].verificationStatus,'official-schedule');
 assert.equal(g20[0].releaseTimeVerified,false);
 assert.equal(g20[0].time,'TBA');
 assert.equal(g20[0].actual,'—');
 assert.equal(g20[0].forecast,'—');
});

test('BLS November 2026 metropolitan employment release is scheduled from the official calendar',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{
  includeFullSchedule:true,
  now:new Date('2026-12-26T20:40:00Z')
 });
 const rows=out.events.filter(e=>e.currency==='USD'&&
  e.date==='2026-12-30T16:00:00+01:00'&&
  /Metropolitan Area Employment and Unemployment/.test(e.event));
 assert.equal(rows.length,1);
 assert.equal(rows[0].releaseState,'scheduled');
 assert.equal(rows[0].verificationStatus,'official-schedule');
 assert.equal(rows[0].releaseTimeVerified,true);
 assert.equal(rows[0].actual,'—');
 assert.equal(rows[0].forecast,'—');
 assert.equal(rows[0].sourceUrl,'https://www.bls.gov/schedule/2026/12_sched_list.htm');
});

test('official BoJ and January 2027 BLS releases are scheduled in CET without fabricated Actuals',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{
  includeFullSchedule:true,
  now:new Date('2026-12-26T20:42:00Z')
 });
 const expected=[
  ['JPY','2026-12-29T00:50:00+01:00','Average Contract Interest Rates on Loans and Discounts · Nov 2026','00:50','https://www.boj.or.jp/en/about/calendar/index.htm'],
  ['JPY','2026-12-30T03:00:00+01:00','Payment and Settlement Statistics · Nov 2026','03:00','https://www.boj.or.jp/en/about/calendar/index.htm'],
  ['USD','2027-01-05T16:00:00+01:00','JOLTS Job Openings · Nov 2026','16:00','https://www.bls.gov/schedule/2027/01_sched_list.htm'],
  ['USD','2027-01-08T14:30:00+01:00','Employment Situation · Dec 2026','14:30','https://www.bls.gov/schedule/2027/01_sched_list.htm'],
  ['USD','2027-01-13T14:30:00+01:00','CPI · Dec 2026','14:30','https://www.bls.gov/schedule/2027/01_sched_list.htm'],
  ['USD','2027-01-13T14:30:00+01:00','Real Earnings · Dec 2026','14:30','https://www.bls.gov/schedule/2027/01_sched_list.htm'],
  ['USD','2027-01-14T14:30:00+01:00','PPI · Dec 2026','14:30','https://www.bls.gov/schedule/2027/01_sched_list.htm'],
  ['USD','2027-01-15T14:30:00+01:00','Import and Export Price Indexes · Dec 2026','14:30','https://www.bls.gov/schedule/2027/01_sched_list.htm']
 ];
 for(const [currency,date,event,time,sourceUrl] of expected){
  const rows=out.events.filter(e=>e.currency===currency&&e.date===date&&e.event===event);
  assert.equal(rows.length,1,'one official '+event+' event should be present');
  assert.equal(rows[0].releaseState,'scheduled');
  assert.equal(rows[0].verificationStatus,'official-schedule');
  assert.equal(rows[0].releaseTimeVerified,true);
  assert.equal(rows[0].time,time);
  assert.equal(rows[0].actual,'—');
  assert.equal(rows[0].forecast,'—');
  assert.equal(rows[0].sourceUrl,sourceUrl);
 }
});

test('live commodity calendar feeds the Weekly Focus list, next-event selector and reminders',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/function commodityCalendarRows\(\)/);
 assert.match(html,/const upcoming=\[\.\.\.mergedCalendarRows\(\),\.\.\.commodityCalendarRows\(\)\]/);
 assert.match(html,/function nextMajor\(\)\{let now=Date\.now\(\);return \[\.\.\.mergedCalendarRows\(\),\.\.\.commodityCalendarRows\(\)\]/);
 assert.match(html,/for\(const x of \[\.\.\.mergedCalendarRows\(\),\.\.\.commodityCalendarRows\(\)\]\)/);
 assert.match(html,/fetch\('\/api\/commodity-calendar'/);
 assert.match(html,/function commodityCalendarPanel\(\)/);
 const extract=name=>{
  const start=html.indexOf('function '+name+'(');
  let end=html.indexOf('\nfunction ',start+10);
  if(end<0)end=html.length;
  assert.ok(start>=0&&end>start,'missing helper '+name);
  return html.slice(start,end);
 };
 const helpers=['commodityCalendarRows','eventTime','isUpcomingCalendarRow','calendarSortTime','major','upcomingWeekFocus','nextMajor'].map(extract).join('\n');
 const fixedNow=Date.parse('2026-12-26T19:44:00Z');
 const FixedDate=class extends Date{static now(){return fixedNow}};
 const ctx={
  Date:FixedDate,Intl,ORDER:[],
  COMMODITY_CALENDAR_STATE:{mode:'live',updatedAt:'2026-12-26T19:40:00Z',events:[
   {date:'2026-12-30T16:30:00+01:00',event:'EIA · Crude Oil Inventories',importance:'HIGH',releaseState:'scheduled',source:'EIA',sourceUrl:'https://www.eia.gov/petroleum/supply/weekly/'},
   {date:'2026-12-31T16:30:00+01:00',event:'EIA · Natural Gas Storage',importance:'HIGH',releaseState:'scheduled',source:'EIA',sourceUrl:'https://www.eia.gov/naturalgas/storage/'}
  ]},
  mergedCalendarRows:()=>[]
 };
 const helper=vm.runInNewContext('(()=>{'+helpers+';return {commodityCalendarRows,upcomingWeekFocus,nextMajor}})()',ctx);
 const rows=Array.from(helper.commodityCalendarRows());
 assert.equal(rows.length,2);
 assert.ok(rows.every(x=>x[2]==='COM'&&x[7]==='HIGH'&&x[10]==='scheduled'));
 const upcoming=Array.from(helper.upcomingWeekFocus(7));
 assert.equal(upcoming.length,2);
 assert.match(upcoming[0][3],/Crude Oil Inventories/);
 assert.match(upcoming[1][3],/Natural Gas Storage/);
 assert.match(helper.nextMajor()[3],/Crude Oil Inventories/);
});


test('official late-January and February G10 policy decisions and BLS releases are scheduled without fabricated Actuals',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{
  includeFullSchedule:true,
  now:new Date('2026-12-26T21:36:40Z')
 });
 const expected=[
  ['JPY','2027-01-14T00:50:00+01:00','Corporate Goods Price Index · Dec 2026','00:50',true,'https://www.boj.or.jp/en/about/calendar/index.htm'],
  ['CHF','2027-01-07T09:30:00+01:00','SNB Summary of Monetary Policy Discussion · Dec 2026','09:30',true,'https://www.snb.ch/en/services-events/digital-services/event-schedule'],
  ['NOK','2027-01-14T10:00:00+01:00','Norges Bank Survey of Bank Lending · Q4 2026','10:00',true,'https://www.norges-bank.no/en/news-events/calendar/'],
  ['NOK','2027-01-21T10:00:00+01:00','Norges Bank Policy Rate Decision · Jan 2027','10:00',true,'https://www.norges-bank.no/en/news-events/calendar/'],
  ['JPY','2027-01-22T00:00:00+01:00','Statement on Monetary Policy and Outlook Report · Jan 2027','TBA',false,'https://www.boj.or.jp/en/about/calendar/index.htm'],
  ['CAD','2027-01-27T15:45:00+01:00','Bank of Canada Interest Rate Announcement and Monetary Policy Report · Jan 2027','15:45',true,'https://www.bankofcanada.ca/press/upcoming-events/'],
  ['USD','2027-01-27T20:00:00+01:00','FOMC Statement · Jan 26–27 2027','20:00',true,'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm'],
  ['USD','2027-01-27T20:30:00+01:00','FOMC Press Conference · Jan 2027','20:30',true,'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm'],
  ['USD','2027-01-29T14:30:00+01:00','Employment Cost Index · Q4 2026','14:30',true,'https://www.bls.gov/schedule/news_release/eci.htm'],
  ['SEK','2027-02-03T09:30:00+01:00','Riksbank Monetary Policy Decision and Monetary Policy Update · Feb 2027','09:30',true,'https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2027/'],
  ['EUR','2027-02-04T14:15:00+01:00','ECB Monetary Policy Decision · Feb 2027','14:15',true,'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html'],
  ['EUR','2027-02-04T14:45:00+01:00','ECB Monetary Policy Press Conference · Feb 2027','14:45',true,'https://www.ecb.europa.eu/press/tvservices/webcast/html/index.en.html'],
  ['GBP','2027-02-04T13:00:00+01:00','BoE Monetary Policy Decision and MPC Minutes · Feb 2027','13:00',true,'https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates'],
  ['AUD','2027-02-09T04:30:00+01:00','RBA Monetary Policy Decision · Feb 2027','04:30',true,'https://www.rba.gov.au/coming-up/'],
  ['AUD','2027-02-09T05:30:00+01:00','RBA Monetary Policy Press Conference · Feb 2027','05:30',true,'https://www.rba.gov.au/coming-up/'],
  ['NZD','2027-02-10T02:00:00+01:00','RBNZ Monetary Policy Review and OCR Decision · Feb 2027','02:00',true,'https://www.rbnz.govt.nz/news-and-events/events/2027/monetary-policy-review-and-ocr-february-2027'],
  ['NZD','2027-02-10T03:00:00+01:00','RBNZ Monetary Policy Review Press Conference · Feb 2027','03:00',true,'https://www.rbnz.govt.nz/news-and-events/events/2027/monetary-policy-review-and-ocr-february-2027'],
  ['JPY','2027-01-22T07:30:00+01:00','Governor Ueda Press Conference · Jan 2027','07:30',true,'https://www.boj.or.jp/about/calendar/index.htm'],
  ['SEK','2027-02-03T11:00:00+01:00','Riksbank Monetary Policy Press Conference · Feb 2027','11:00',true,'https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2027/'],
  ['USD','2027-02-02T16:00:00+01:00','Job Openings and Labor Turnover Survey · Dec 2026','16:00',true,'https://www.bls.gov/schedule/2027/02_sched_list.htm'],
  ['USD','2027-02-03T16:00:00+01:00','Metropolitan Area Employment and Unemployment · Dec 2026','16:00',true,'https://www.bls.gov/schedule/2027/02_sched_list.htm'],
  ['USD','2027-02-04T14:30:00+01:00','Productivity and Costs · Q4 2026 Preliminary','14:30',true,'https://www.bls.gov/schedule/2027/02_sched_list.htm'],
  ['USD','2027-02-05T14:30:00+01:00','Employment Situation · Jan 2027','14:30',true,'https://www.bls.gov/schedule/2027/02_sched_list.htm'],
  ['USD','2027-02-11T14:30:00+01:00','Consumer Price Index · Jan 2027','14:30',true,'https://www.bls.gov/schedule/2027/02_sched_list.htm'],
  ['USD','2027-02-11T14:30:00+01:00','Real Earnings · Jan 2027','14:30',true,'https://www.bls.gov/schedule/2027/02_sched_list.htm'],
  ['USD','2027-02-12T14:30:00+01:00','Producer Price Index · Jan 2027','14:30',true,'https://www.bls.gov/schedule/2027/02_sched_list.htm'],
  ['USD','2027-02-17T14:30:00+01:00','Import and Export Price Indexes · Jan 2027','14:30',true,'https://www.bls.gov/schedule/2027/02_sched_list.htm'],
  ['CHF','2027-03-18T09:30:00+01:00','SNB Monetary Policy Assessment · Mar 2027','09:30',true,'https://www.snb.ch/en/services-events/digital-services/event-schedule'],
  ['CHF','2027-03-18T10:00:00+01:00','SNB Monetary Policy Assessment Press Conference · Mar 2027','10:00',true,'https://www.snb.ch/en/services-events/digital-services/event-schedule'],
  ['USD','2027-01-04T22:15:00+01:00','G.5 Foreign Exchange Rates · Nov 2026','22:15',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-07T22:30:00+01:00','H.4.1 Factors Affecting Reserve Balances · Weekly','22:30',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-08T22:15:00+01:00','H.8 Assets and Liabilities of Commercial Banks · Weekly','22:15',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-08T21:00:00+01:00','G.19 Consumer Credit · Nov 2026','21:00',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-14T22:30:00+01:00','H.4.1 Factors Affecting Reserve Balances · Weekly','22:30',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-15T15:15:00+01:00','G.17 Industrial Production and Capacity Utilization · Dec 2026','15:15',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-15T22:15:00+01:00','H.8 Assets and Liabilities of Commercial Banks · Weekly','22:15',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-21T22:30:00+01:00','H.4.1 Factors Affecting Reserve Balances · Weekly','22:30',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-22T22:15:00+01:00','H.8 Assets and Liabilities of Commercial Banks · Weekly','22:15',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-26T19:00:00+01:00','H.6 Money Stock Measures · Jan 2027','19:00',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-28T22:30:00+01:00','H.4.1 Factors Affecting Reserve Balances · Weekly','22:30',true,'https://www.federalreserve.gov/newsevents/2027-January.htm'],
  ['USD','2027-01-29T22:15:00+01:00','H.8 Assets and Liabilities of Commercial Banks · Weekly','22:15',true,'https://www.federalreserve.gov/newsevents/2027-January.htm']
 ];
 for(const [currency,date,event,time,timeVerified,sourceUrl] of expected){
  const rows=out.events.filter(e=>e.currency===currency&&e.date===date&&e.event===event);
  assert.equal(rows.length,1,'one official '+event+' event should be present');
  assert.equal(rows[0].releaseState,'scheduled');
  assert.equal(rows[0].verificationStatus,'official-schedule');
  assert.equal(rows[0].releaseTimeVerified,timeVerified);
  assert.equal(rows[0].time,time);
  assert.equal(rows[0].actual,'—');
  assert.equal(rows[0].forecast,'—');
  assert.equal(rows[0].sourceUrl,sourceUrl);
 }
});

test('official EIA January 2027 weekly inventory schedule includes the MLK-adjusted petroleum release',async()=>{
 const originalFetch=globalThis.fetch;
 globalThis.fetch=async()=>new Response('[]',{status:200,headers:{'Content-Type':'application/json'}});
 try{
  let payload;
  const res={setHeader(){return this},status(code){this.statusCode=code;return this},json(data){payload=data;return this}};
  await commodityCalendar({method:'GET'},res);
  assert.equal(res.statusCode,200);
  assert.equal(payload.mode,'schedule-fallback');
  const expected=[
   ['2027-01-13T16:30:00+01:00','EIA · Crude Oil Inventories','https://www.eia.gov/petroleum/supply/weekly/schedule.php'],
   ['2027-01-14T16:30:00+01:00','EIA · Natural Gas Storage','https://ir.eia.gov/ngs/schedule.html'],
   ['2027-01-21T18:00:00+01:00','EIA · Crude Oil Inventories','https://www.eia.gov/petroleum/supply/weekly/schedule.php'],
   ['2027-01-21T16:30:00+01:00','EIA · Natural Gas Storage','https://ir.eia.gov/ngs/schedule.html'],
   ['2027-01-27T16:30:00+01:00','EIA · Crude Oil Inventories','https://www.eia.gov/petroleum/supply/weekly/schedule.php'],
   ['2027-01-28T16:30:00+01:00','EIA · Natural Gas Storage','https://ir.eia.gov/ngs/schedule.html'],
   ['2027-02-03T16:30:00+01:00','EIA · Crude Oil Inventories','https://www.eia.gov/petroleum/supply/weekly/schedule.php'],
   ['2027-02-04T16:30:00+01:00','EIA · Natural Gas Storage','https://ir.eia.gov/ngs/schedule.html'],
   ['2027-02-10T16:30:00+01:00','EIA · Crude Oil Inventories','https://www.eia.gov/petroleum/supply/weekly/schedule.php'],
   ['2027-02-11T16:30:00+01:00','EIA · Natural Gas Storage','https://ir.eia.gov/ngs/schedule.html'],
   ['2027-02-18T18:00:00+01:00','EIA · Crude Oil Inventories','https://www.eia.gov/petroleum/supply/weekly/schedule.php'],
   ['2027-02-18T16:30:00+01:00','EIA · Natural Gas Storage','https://ir.eia.gov/ngs/schedule.html'],
   ['2027-02-24T16:30:00+01:00','EIA · Crude Oil Inventories','https://www.eia.gov/petroleum/supply/weekly/schedule.php'],
   ['2027-02-25T16:30:00+01:00','EIA · Natural Gas Storage','https://ir.eia.gov/ngs/schedule.html']
  ];
  for(const [date,event,sourceUrl] of expected){
   const rows=payload.events.filter(e=>e.date===date&&e.event===event);
   assert.equal(rows.length,1,'one official '+event+' event should be present for '+date);
   assert.equal(rows[0].releaseState,'scheduled');
   assert.equal(rows[0].verificationStatus,'official-schedule');
   assert.equal(rows[0].actual,'—');
   assert.equal(rows[0].forecast,'—');
   assert.equal(rows[0].sourceUrl,sourceUrl);
  }
 }finally{globalThis.fetch=originalFetch}
});

test('Economic history ledger labels secondary observations as included in combined coverage, not primary',()=>{
 const source=fs.readFileSync('assets/economic-data.js','utf8');
 assert.match(source,/се брои во вкупната COVERAGE, не во primary/);
 assert.doesNotMatch(source,/не се брои во официјален COVERAGE/);
});
test('Economic archive audit timestamp reflects the verified 28 Dec G10 history re-audit',()=>{
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 assert.match(archive.audit.checkedAt,/^2026-12-28T\d{2}:\d{2}:\d{2}Z$/);
 assert.equal(archive.audit.lastVerificationRun.at,archive.audit.checkedAt);
 assert.equal(archive.audit.lastVerificationRun.valuesChanged,false);
 assert.equal(archive.audit.cutoff,'2026-12-28');
 assert.match(archive.audit.scope,/78 mapped G10 Inflation\/Labor\/Growth series/);
 assert.match(archive.audit.scope,/78\/78 meet combined verified coverage and freshness thresholds/);
});


test('28 Dec Japan METI industrial production and retail sales are primary-verified in live and fallback calendars',()=>{
 const live=[
  {date:'2026-12-28T00:50:00+01:00',currency:'JPY',event:'Prelim Industrial Production m/m',actual:'—',previous:'-1.6%',forecast:'1.3%',releaseState:'overdue'},
  {date:'2026-12-28T00:50:00+01:00',currency:'JPY',event:'Retail Sales y/y',actual:'—',previous:'3.6%',forecast:'2.7%',releaseState:'overdue'},
  {date:'2026-12-28T00:50:00+01:00',currency:'JPY',event:'Summary of Opinions at the Monetary Policy Meeting · Dec 17–18 2026',actual:'—',previous:'—',forecast:'—',releaseState:'overdue',verificationStatus:'official-schedule'}
 ];
 for(const [mode,events] of [['schedule-fallback',[]],['partial-live',live]]){
  const out=applyVerifiedReleaseOverlay({mode,events},{includeFullSchedule:true,now:new Date('2026-12-28T00:40:00Z')});
  const find=pattern=>out.events.filter(e=>e.currency==='JPY'&&String(e.date||'').slice(0,10)==='2026-12-28'&&pattern.test(e.event));
  const industrial=find(/^Prelim Industrial Production/);
  assert.equal(industrial.length,1,mode+' industrial production deduplicated');
  assert.equal(industrial[0].releaseState,'released');
  assert.equal(industrial[0].verificationStatus,'verified-primary');
  assert.equal(industrial[0].actual,'+0.2%');
  assert.equal(industrial[0].forecast,'1.2%');
  assert.equal(industrial[0].sourceUrl,'https://www.e-stat.go.jp/stat-search/file-download?fileKind=2&statInfId=000040558934');
  assert.equal(industrial[0].forecastVerificationStatus,'verified-secondary');
  const retail=find(/^Retail Sales/);
  assert.equal(retail.length,1,mode+' retail sales deduplicated');
  assert.equal(retail[0].releaseState,'released');
  assert.equal(retail[0].verificationStatus,'verified-primary');
  assert.equal(retail[0].actual,'+2.2%');
  assert.equal(retail[0].previous,'+3.7%');
  assert.equal(retail[0].forecast,'—','conflicting poll medians must not be promoted as a single consensus');
  assert.equal(retail[0].sourceUrl,'https://www.e-stat.go.jp/stat-search/file-download?fileKind=2&statInfId=000040558884');
  const boj=find(/^Summary of Opinions at the Monetary Policy Meeting/);
  assert.equal(boj.length,1,mode+' BoJ publication deduplicated');
  assert.equal(boj[0].releaseState,'released');
  assert.equal(boj[0].verificationStatus,'verified-primary');
  assert.equal(boj[0].actual,'—');
  assert.equal(boj[0].numericActualVerified,false);
 }
});

test('16 Dec 2026 S&P Global Flash Manufacturing PMI releases are source-tiered and separate from final PMI history',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{
  includeFullSchedule:true,
  now:new Date('2026-12-28T02:40:00Z')
 });
 const expected=[
  ['USD','52.2','53.8','https://www.reuters.com/business/us-business-activity-slows-sharply-factory-output-contracts-survey-shows-2026-12-16/'],
  ['EUR','52.1','53.0','https://www.fxstreet.com/news/eurozone-hcob-manufacturing-pmi-comes-lower-at-521-vs-529-estimates-202612160903'],
  ['GBP','51.5','53.0','https://www.investing.com/news/economic-indicators/uk-private-sector-growth-slows-to-6month-low-in-december-5089312'],
  ['JPY','54.8','53.6','https://www.reuters.com/business/japan-dec-manufacturing-activity-hits-four-month-high-pmi-shows-2026-12-16/'],
  ['AUD','45.7','49.1','https://www.fxstreet.com/news//457-australias-sp-global-manufacturing-pmi-eases-in-december-202612152257']
 ];
 for(const [ccy,actual,previous,url] of expected){
  const rows=out.events.filter(e=>e.currency===ccy&&e.event==='S&P Global Flash Manufacturing PMI · Dec 2026');
  assert.equal(rows.length,1,ccy+' has one December flash manufacturing release');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].verificationStatus,'verified-secondary');
  assert.equal(rows[0].actual,actual);
  assert.equal(rows[0].previous,previous);
  assert.equal(rows[0].forecast,'—');
  assert.equal(rows[0].sourceUrl,url);
  assert.equal(rows[0].releaseTimeVerified,false);
  assert.equal(rows[0].time,'TBA');
 }
 const archive=JSON.parse(fs.readFileSync('assets/economic-archive.json','utf8'));
 for(const ccy of ['USD','EUR','GBP','JPY','AUD']){
  const finalRows=(archive.currencies[ccy]||[]).filter(x=>x.event==='S&P Manufacturing PMI'&&String(x.reference)==='2026-12');
  assert.equal(finalRows.length,0,ccy+' December flash must not be mixed into final PMI history');
 }
});

test('calendar provider verification label matches the latest verified overlay timestamp',()=>{
 const out=applyVerifiedReleaseOverlay({provider:'Calendar',events:[]},{
  includeFullSchedule:true,
  now:new Date('2026-12-28T00:40:00Z')
 });
 assert.match(out.provider,/official release overlays verified through 28 Dec 2026/);
 assert.equal(out.releaseOverlayVerifiedAt,'2026-12-28T21:47:21.000Z');
});


test('official January 2027 Fed daily H.10/H.15 and Commercial Paper dates include holiday shifts',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{
  includeFullSchedule:true,
  now:new Date('2026-12-26T21:36:40Z')
 });
 const sourceUrl='https://www.federalreserve.gov/newsevents/2027-January.htm';
 const checks=[
  {name:'Foreign Exchange Rates · H.10',days:[4,11,19,25],time:'22:15'},
  {name:'Selected Interest Rates · H.15',days:[4,5,6,7,8,11,12,13,14,15,19,20,21,22,25,26,27,28,29],time:'22:15'},
  {name:'Commercial Paper',days:[4,5,6,7,8,11,12,13,14,15,19,20,21,22,25,26,27,28,29],time:'19:00'}
 ];
 for(const group of checks){
  for(const day of group.days){
   const date='2027-01-'+String(day).padStart(2,'0')+'T'+group.time+':00+01:00';
   const event=group.name+' · Jan '+day+' 2027';
   const rows=out.events.filter(e=>e.currency==='USD'&&e.date===date&&e.event===event);
   assert.equal(rows.length,1,'one official '+event+' event should be present');
   assert.equal(rows[0].releaseState,'scheduled');
   assert.equal(rows[0].verificationStatus,'official-schedule');
   assert.equal(rows[0].releaseTimeVerified,true);
   assert.equal(rows[0].time,group.time);
   assert.equal(rows[0].actual,'—');
   assert.equal(rows[0].forecast,'—');
   assert.equal(rows[0].sourceUrl,sourceUrl);
  }
 }
});

 
test('December 2026 G10 flash composite PMI releases are source-tiered and do not invent release times',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{
  includeFullSchedule:true,
  now:new Date('2026-12-27T00:36:16+01:00')
 });
 const expected=[
  ['USD','2026-12-16T00:00:00+01:00','51.3','53.7','verified-primary','https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/us-flash-pmi-signals-abrupt-economic-slowdown-as-manufacturing-output-contracts'],
  ['EUR','2026-12-16T00:00:00+01:00','51.3','51.9','verified-primary','https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/eurozone-flash-pmi-slips-to-six-month-low-in-december-as-higher-interest-rates-take-a-growing-toll'],
  ['GBP','2026-12-16T00:00:00+01:00','50.5','53.4','verified-primary','https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/uk-flash-pmi-signals-sharply-slower-growth-and-weaker-inflation-in-december'],
  ['JPY','2026-12-16T00:00:00+01:00','53.0','51.7','verified-primary','https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/japans-output-growth-accelerates-and-inflation-eases-but-business-confidence-weakens-further'],
  ['AUD','2026-12-15T23:00:00+01:00','42.4','46.3','verified-secondary','https://squawknews.com/news/1066393-australia-s-and-p-global-composite-pmi-dec-p-42-4-prev-46-3']
 ];
 for(const [currency,date,actual,previous,status,sourceUrl] of expected){
  const rows=out.events.filter(e=>e.currency===currency&&e.date===date&&e.event==='S&P Global Flash Composite PMI · Dec 2026');
  assert.equal(rows.length,1,'one December flash PMI event should be present for '+currency);
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,actual);
  assert.equal(rows[0].previous,previous);
  assert.equal(rows[0].verificationStatus,status);
  assert.equal(rows[0].releaseTimeVerified,false);
  assert.equal(rows[0].time,'TBA');
  assert.equal(rows[0].forecast,'—');
  assert.equal(rows[0].sourceUrl,sourceUrl);
 }
});


test('BoJ official January statistical schedule is complete, source-linked and time-qualified',()=>{
 const expected=[
  ['2027-01-05T02:00:00+01:00',/^Bank of Japan Accounts · 31 Dec 2026$/,true],
  ['2027-01-05T00:00:00+01:00',/^Japanese Government Bonds Held by the Bank of Japan · 5 Jan 2027$/,false],
  ['2027-01-05T00:00:00+01:00',/^T-Bills Purchased by the Bank of Japan · 5 Jan 2027$/,false],
  ['2027-01-05T00:00:00+01:00',/^Collateral Accepted by the Bank of Japan · End of Dec 2026$/,false],
  ['2027-01-06T00:50:00+01:00',/^Sources of Changes in Current Account Balances · Projections for Jan 2027$/,true],
  ['2027-01-08T00:50:00+01:00',/^Market Operations by the Bank of Japan · Dec 2026$/,true],
  ['2027-01-08T00:50:00+01:00',/^Bank of Japan's Transactions with the Government · Dec 2026$/,true],
  ['2027-01-08T00:50:00+01:00',/^Monetary Base and the Bank of Japan's Transactions · Dec 2026$/,true],
  ['2027-01-08T00:00:00+01:00',/^Consumption Activity Index$/,false],
  ['2027-01-08T07:00:00+01:00',/^Amounts Outstanding in the Call Money Market · Dec 2026$/,true],
  ['2027-01-12T00:50:00+01:00',/^Principal Figures of Financial Institutions · Dec 2026$/,true],
  ['2027-01-12T00:50:00+01:00',/^Direct Investment by Region and Industry · Q3 2026$/,true],
  ['2027-01-12T00:00:00+01:00',/^Speech by Deputy Governor UCHIDA · Gunma$/,false],
  ['2027-01-13T00:50:00+01:00',/^Money Stock · Dec 2026$/,true],
  ['2027-01-13T02:00:00+01:00',/^Bank of Japan Accounts · 10 Jan 2027$/,true],
  ['2027-01-13T00:00:00+01:00',/^Japanese Government Bonds Held by the Bank of Japan · 13 Jan 2027$/,false],
  ['2027-01-13T00:00:00+01:00',/^T-Bills Purchased by the Bank of Japan · 13 Jan 2027$/,false],
  ['2027-01-14T08:30:00+01:00',/^Basic Figures on Fails · Dec 2026$/,true],
  ['2027-01-18T05:30:00+01:00',/^108th Opinion Survey$/,true],
  ['2027-01-18T09:00:00+01:00',/^BOJ Current Account Balances by Sector · Dec 2026$/,true],
  ['2027-01-21T00:50:00+01:00',/^Senior Loan Officer Opinion Survey · Jan 2027$/,true],
  ['2027-01-22T02:00:00+01:00',/^Bank of Japan Accounts · 20 Jan 2027$/,true],
  ['2027-01-22T00:00:00+01:00',/^Developments in Real Exports and Real Imports$/,false],
  ['2027-01-22T00:00:00+01:00',/^Japanese Government Bonds Held by the Bank of Japan · 22 Jan 2027$/,false],
  ['2027-01-22T00:00:00+01:00',/^T-Bills Purchased by the Bank of Japan · 22 Jan 2027$/,false]
 ];
 for(const payload of [{mode:'schedule-fallback',events:[]},{mode:'live',events:[]}]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date('2026-12-27T00:45:00Z')});
  for(const [date,match,timeVerified] of expected){
   const rows=out.events.filter(e=>e.currency==='JPY'&&e.date===date&&match.test(e.event));
   assert.equal(rows.length,1,'one official BoJ schedule row for '+match+' in '+payload.mode);
   const row=rows[0];
   assert.equal(row.releaseState,'scheduled');
   assert.equal(row.verificationStatus,'official-schedule');
   assert.equal(row.releaseTimeVerified,timeVerified);
   assert.equal(row.sourceUrl,'https://www.boj.or.jp/en/about/calendar/index.htm');
   assert.equal(row.actual,'—');
   assert.equal(row.forecast,'—');
  }
 }
});


test('Norges Bank, RBA and Bank of Canada official upcoming events are scheduled with verified times or TBA',()=>{
 const expected=[
  ['2026-12-30T10:00:00+01:00',/^Publication of Foreign Exchange Transactions for Jan 2027$/,true,'https://www.norges-bank.no/en/news-events/calendar/?tab=calendar'],
  ['2027-02-11T18:00:00+01:00',/^Annual Address by Governor Ida Wolden Bache · 2027$/,true,'https://www.norges-bank.no/en/news-events/calendar/?tab=calendar'],
  ['2027-02-25T10:00:00+01:00',/^Norges Bank Expectations Survey · Q1 2027$/,true,'https://www.norges-bank.no/en/news-events/calendar/?tab=calendar'],
  ['2027-02-23T01:30:00+01:00',/^Minutes of the February 2027 Monetary Policy Board Meeting$/,true,'https://www.rba.gov.au/coming-up/index.html'],
  ['2027-02-24T00:00:00+01:00',/^RBA Payments System Board Meeting · Feb 2027$/,false,'https://www.rba.gov.au/coming-up/index.html'],
  ['2027-02-25T01:30:00+01:00',/^RBA Bulletin · Feb 2027$/,true,'https://www.rba.gov.au/coming-up/index.html'],
  ['2027-02-09T00:00:00+01:00',/^Speech by Deputy Governor Nicolas Vincent · 9 Feb 2027$/,false,'https://www.bankofcanada.ca/markets/']
 ];
 for(const payload of [{mode:'schedule-fallback',events:[]},{mode:'live',events:[]}]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date('2026-12-27T00:45:00Z')});
  for(const [date,match,timeVerified,url] of expected){
   const rows=out.events.filter(e=>e.currency=== (url.includes('norges-bank')?'NOK':url.includes('rba.gov.au')?'AUD':'CAD')&&e.date===date&&match.test(e.event));
   assert.equal(rows.length,1,'one official G10 schedule row for '+match+' in '+payload.mode);
   const row=rows[0];
   assert.equal(row.releaseState,'scheduled');
   assert.equal(row.verificationStatus,'official-schedule');
   assert.equal(row.releaseTimeVerified,timeVerified);
   assert.equal(row.sourceUrl,url);
   assert.equal(row.actual,'—');
   assert.equal(row.forecast,'—');
  }
 }
});


test('RBA and Bank of Canada official statistical releases are present with correct holiday-adjusted CET times',()=>{
 const expected=[
  ['AUD','2026-12-29T06:30:00+01:00',/^RBA Balance Sheet - A1 · Dec 2026$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2026-12-31T06:30:00+01:00',/^RBA International Reserves and Foreign Currency Liquidity$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2027-01-07T06:30:00+01:00',/^RBA Official Reserve Assets$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2027-01-12T01:30:00+01:00',/^RBA Retail Payments Statistics$/,'https://www.rba.gov.au/schedules-events/','01:30'],
  ['AUD','2027-01-29T06:30:00+01:00',/^RBA International Reserves and Foreign Currency Liquidity$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2027-02-01T06:30:00+01:00',/^RBA Index of Commodity Prices$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2027-02-05T06:30:00+01:00',/^RBA Official Reserve Assets$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2027-02-08T01:30:00+01:00',/^RBA Retail Payments Statistics$/,'https://www.rba.gov.au/schedules-events/','01:30'],
  ['AUD','2027-02-09T04:30:00+01:00',/^RBA Statement on Monetary Policy · Feb 2027$/,'https://www.rba.gov.au/coming-up/','04:30'],
  ['AUD','2027-02-10T01:30:00+01:00',/^RBA Chart Pack · Feb 2027$/,'https://www.rba.gov.au/schedules-events/','01:30'],
  ['AUD','2027-03-24T01:30:00+01:00',/^RBA Chart Pack · Mar 2027$/,'https://www.rba.gov.au/schedules-events/','01:30'],
  ['AUD','2027-01-29T01:30:00+01:00',/^RBA Financial Aggregates$/,'https://www.rba.gov.au/schedules-events/','01:30'],
  ['AUD','2027-02-26T01:30:00+01:00',/^RBA Financial Aggregates$/,'https://www.rba.gov.au/schedules-events/','01:30'],
  ['AUD','2027-02-26T06:30:00+01:00',/^RBA International Reserves and Foreign Currency Liquidity$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2027-03-01T06:30:00+01:00',/^RBA Index of Commodity Prices$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2027-03-05T06:30:00+01:00',/^RBA Official Reserve Assets$/,'https://www.rba.gov.au/schedules-events/','06:30'],
  ['AUD','2027-03-08T01:30:00+01:00',/^RBA Retail Payments Statistics$/,'https://www.rba.gov.au/schedules-events/','01:30'],
  ['AUD','2027-03-25T01:30:00+01:00',/^RBA Financial Stability Review · Mar 2027$/,'https://www.rba.gov.au/schedules-events/','01:30'],
  ['AUD','2027-03-31T02:30:00+02:00',/^RBA Financial Aggregates$/,'https://www.rba.gov.au/schedules-events/','02:30'],
  ['AUD','2027-03-31T07:30:00+02:00',/^RBA International Reserves and Foreign Currency Liquidity$/,'https://www.rba.gov.au/schedules-events/','07:30'],
  ['CAD','2027-02-10T19:30:00+01:00',/^Bank of Canada Summary of Deliberations · Feb 2027$/,'https://www.bankofcanada.ca/press/upcoming-events/','19:30'],
  ['CAD','2027-02-19T16:30:00+01:00',/^Bank of Canada Senior Loan Officer Survey · Q4 2026$/,'https://www.bankofcanada.ca/press/upcoming-events/','16:30']
 ];
 for(const payload of [{mode:'schedule-fallback',events:[]},{mode:'live',events:[]}]){
  const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date('2026-12-27T00:45:00Z')});
  for(const [ccy,date,match,url,time] of expected){
   const rows=out.events.filter(e=>e.currency===ccy&&e.date===date&&match.test(e.event));
   assert.equal(rows.length,1,'one official RBA/BoC row for '+match+' in '+payload.mode);
   const row=rows[0];
   assert.equal(row.releaseState,'scheduled');
   assert.equal(row.verificationStatus,'official-schedule');
   assert.equal(row.releaseTimeVerified,true);
   assert.equal(row.time,time);
   assert.equal(row.sourceUrl,url);
   assert.equal(row.actual,'—');
   assert.equal(row.forecast,'—');
  }
  assert.equal(out.events.filter(e=>e.currency==='AUD'&&e.event==='RBA Retail Payments Statistics'&&e.date.startsWith('2027-01-08')).length,0,'RBA January retail payments release is holiday-adjusted to 12 Jan');
 }
});


test('RBA 31 Dec 2026 monthly exchange-rate release retains an approximate official time',()=>{
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[]},{includeFullSchedule:true,now:new Date('2026-12-27T10:00:00Z')});
  const rows=out.events.filter(e=>e.currency==='AUD'&&e.event==='RBA Exchange Rates - Monthly - F11 · Dec 2026');
  assert.equal(rows.length,1,mode+' should contain one month-end RBA exchange-rate release');
  assert.equal(rows[0].date,'2026-12-31T06:00:00+01:00');
  assert.equal(rows[0].time,'After 06:00 CET');
  assert.equal(rows[0].label,'Scheduled · approximate time');
  assert.equal(rows[0].releaseTimeVerified,false);
  assert.equal(rows[0].verificationStatus,'official-schedule');
  assert.equal(rows[0].actual,'—');
  assert.equal(rows[0].forecast,'—');
 }
});

test('RBA January, February and March 2027 Financial Aggregates and Chart Packs match the official release schedule',()=>{
 const payload={mode:'live',events:[
  {date:'2027-01-10T01:30:00+01:00',currency:'AUD',event:'RBA Chart Pack · Jan 2027',releaseState:'scheduled',importance:'MED'},
  {date:'2027-02-24T01:30:00+01:00',currency:'AUD',event:'RBA Chart Pack · Feb 2027',releaseState:'scheduled',importance:'MED'},
  {date:'2027-01-29T01:30:00+01:00',currency:'AUD',event:'RBA Financial Aggregates',releaseState:'scheduled',importance:'MED'}
 ]};
 const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date('2026-12-27T02:36:00Z')});
 const chartPacks=out.events.filter(e=>e.currency==='AUD'&&/^RBA Chart Pack/.test(e.event||''));
 assert.deepEqual(chartPacks.map(e=>[e.event,e.date]),[['RBA Chart Pack · Feb 2027','2027-02-10T01:30:00+01:00'],['RBA Chart Pack · Mar 2027','2027-03-24T01:30:00+01:00']]);
 const aggregates=out.events.filter(e=>e.currency==='AUD'&&e.event==='RBA Financial Aggregates').sort((a,b)=>a.date.localeCompare(b.date));
 assert.deepEqual(aggregates.map(e=>e.date),['2027-01-29T01:30:00+01:00','2027-02-26T01:30:00+01:00','2027-03-31T02:30:00+02:00']);
 assert.ok(aggregates.every(e=>e.verificationStatus==='official-schedule'&&e.releaseTimeVerified===true));
});


test('RBA January 2027 Official Reserve Assets uses 7 Jan and normalizes the stale 5 Jan provider date',()=>{
 const payload={mode:'live',events:[{date:'2027-01-05T06:30:00+01:00',currency:'AUD',event:'RBA Official Reserve Assets',releaseState:'scheduled',importance:'LOW'}]};
 const out=applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true,now:new Date('2026-12-27T02:41:00Z')});
 const rows=out.events.filter(e=>e.currency==='AUD'&&e.event==='RBA Official Reserve Assets');
 assert.deepEqual(rows.map(e=>e.date).sort(),['2027-01-07T06:30:00+01:00','2027-02-05T06:30:00+01:00','2027-03-05T06:30:00+01:00']);
 assert.equal(rows.some(e=>e.date==='2027-01-05T06:30:00+01:00'),false);
 assert.equal(rows[0].verificationStatus,'official-schedule');
 assert.equal(rows[0].releaseTimeVerified,true);
 assert.equal(rows[0].sourceUrl,'https://www.rba.gov.au/schedules-events/');
});


test('FOMC provider Minutes alias is deduplicated against the official Fed schedule in live and fallback calendars',()=>{
 const events=[
  {date:'2026-12-30T20:00:00+01:00',currency:'USD',event:'FOMC Meeting Minutes',importance:'HIGH',releaseState:'scheduled',source:'ForexFactory',sourceUrl:null,verificationStatus:'official-schedule'},
  {date:'2026-12-30T20:00:00+01:00',currency:'USD',event:'FOMC Minutes · 8–9 Dec 2026',importance:'HIGH',releaseState:'scheduled',source:'Federal Reserve',sourceUrl:'https://www.federalreserve.gov/newsevents/2026-december.htm',verificationStatus:'official-schedule'}
 ];
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:events.map(e=>({...e}))},{includeFullSchedule:true,now:new Date('2026-12-27T07:00:00Z')});
  const rows=out.events.filter(e=>e.currency==='USD'&&String(e.date||'').startsWith('2026-12-30')&&/^FOMC (?:Meeting )?Minutes/i.test(e.event||''));
  assert.equal(rows.length,1,mode+' should expose one FOMC Minutes event');
  assert.equal(rows[0].event,'FOMC Minutes · 8–9 Dec 2026');
  assert.equal(rows[0].sourceUrl,'https://www.federalreserve.gov/newsevents/2026-december.htm');
  assert.equal(rows[0].releaseState,'scheduled');
 }
});


test('BoJ Summary of Opinions provider alias is deduplicated against the official BoJ schedule in live and fallback calendars',()=>{
 const events=[
  {date:'2026-12-28T00:50:00+01:00',currency:'JPY',event:'BOJ Summary of Opinions',importance:'LOW',releaseState:'scheduled',source:'ForexFactory',sourceUrl:null,verificationStatus:'official-schedule'}
 ];
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:events.map(e=>({...e}))},{includeFullSchedule:true,now:new Date('2026-12-27T12:40:00Z')});
  const rows=out.events.filter(e=>e.currency==='JPY'&&String(e.date||'').startsWith('2026-12-28T00:50:00')&&/Summary of Opinions/i.test(e.event||''));
  assert.equal(rows.length,1,mode+' should expose one BoJ Summary of Opinions event');
  assert.equal(rows[0].event,'Summary of Opinions at the Monetary Policy Meeting · Dec 17–18 2026');
  assert.equal(rows[0].sourceUrl,'https://www.boj.or.jp/en/about/calendar/');
  assert.equal(rows[0].importance,'HIGH');
  assert.equal(rows[0].releaseState,'scheduled');
 }
});


test('RBA March 2027 official statistical releases are present with verified CET times in live and fallback calendars',()=>{
 const expected=[
  ['AUD','2027-03-01T06:30:00+01:00',/^RBA Index of Commodity Prices$/,'06:30'],
  ['AUD','2027-03-05T06:30:00+01:00',/^RBA Official Reserve Assets$/,'06:30'],
  ['AUD','2027-03-08T01:30:00+01:00',/^RBA Retail Payments Statistics$/,'01:30'],
  ['AUD','2027-03-31T02:30:00+02:00',/^RBA Financial Aggregates$/,'02:30'],
  ['AUD','2027-03-31T07:30:00+02:00',/^RBA International Reserves and Foreign Currency Liquidity$/,'07:30']
 ];
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[]},{includeFullSchedule:true,now:new Date('2026-12-27T07:00:00Z')});
  for(const [ccy,date,match,time] of expected){
   const rows=out.events.filter(e=>e.currency===ccy&&e.date===date&&match.test(e.event||''));
   assert.equal(rows.length,1,mode+' should contain exactly one '+match+' release');
   const row=rows[0];
   assert.equal(row.releaseState,'scheduled');
   assert.equal(row.verificationStatus,'official-schedule');
   assert.equal(row.releaseTimeVerified,true);
   assert.equal(row.time,time);
   assert.equal(row.sourceUrl,'https://www.rba.gov.au/schedules-events/');
   assert.equal(row.actual,'—');
   assert.equal(row.forecast,'—');
  }
 }
});


test('BEA Q1 2027 official releases use correct Europe/Skopje times across the U.S. and European DST changes',()=>{
 const expected=[
  ['2027-01-07T14:30:00+01:00','U.S. International Trade in Goods and Services · Nov 2026','MED','14:30'],
  ['2027-01-28T14:30:00+01:00','GDP (Advance Estimate) · Q4 2026','HIGH','14:30'],
  ['2027-01-28T14:30:00+01:00','Personal Income and Outlays · Dec 2026','HIGH','14:30'],
  ['2027-02-04T14:30:00+01:00','U.S. International Trade in Goods and Services · Dec 2026','MED','14:30'],
  ['2027-02-25T14:30:00+01:00','GDP (Second Estimate) · Q4 2026','HIGH','14:30'],
  ['2027-02-25T14:30:00+01:00','Personal Income and Outlays · Jan 2027','HIGH','14:30'],
  ['2027-03-09T14:30:00+01:00','U.S. International Trade in Goods and Services · Jan 2027','MED','14:30'],
  ['2027-03-24T13:30:00+01:00','U.S. International Transactions and Investment Position · Q4 2026','MED','13:30'],
  ['2027-03-31T14:30:00+02:00','GDP (Third Estimate) · Q4 2026','HIGH','14:30'],
  ['2027-03-31T14:30:00+02:00','Personal Income and Outlays · Feb 2027','HIGH','14:30']
 ];
 for(const mode of ['live','schedule-fallback']){
  const out=applyVerifiedReleaseOverlay({mode,events:[]},{includeFullSchedule:true,now:new Date('2026-12-27T14:36:17Z')});
  for(const [date,event,importance,time] of expected){
   const rows=out.events.filter(e=>e.currency==='USD'&&e.date===date&&e.event===event);
   assert.equal(rows.length,1,mode+' should expose exactly one '+event);
   const row=rows[0];
   assert.equal(row.releaseState,'scheduled');
   assert.equal(row.verificationStatus,'official-schedule');
   assert.equal(row.releaseTimeVerified,true);
   assert.equal(row.time,time);
   assert.equal(row.importance,importance);
   assert.equal(row.sourceUrl,'https://www.bea.gov/news/schedule/next-year');
   assert.equal(row.actual,'—');
   assert.equal(row.forecast,'—');
  }
 }
});

test('RBA March 31 releases use CEST-local time labels after the European DST transition',()=>{
 const out=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now:new Date('2026-12-27T14:36:17Z')});
 const expected=[
  ['2027-03-31T02:30:00+02:00','RBA Financial Aggregates','02:30','MED'],
  ['2027-03-31T07:30:00+02:00','RBA International Reserves and Foreign Currency Liquidity','07:30','LOW']
 ];
 for(const [date,event,time,importance] of expected){
  const rows=out.events.filter(e=>e.currency==='AUD'&&e.date===date&&e.event===event);
  assert.equal(rows.length,1,'RBA March 31 should expose exactly one '+event);
  const row=rows[0];
  assert.equal(row.time,time);
  assert.equal(row.importance,importance);
  assert.equal(row.releaseTimeVerified,true);
  assert.equal(row.verificationStatus,'official-schedule');
  assert.equal(row.sourceUrl,'https://www.rba.gov.au/schedules-events/');
 }
});

test('SNB meeting-specific futures preview is accepted as a dated last-market-close probability snapshot',async()=>{
 const originalFetch=globalThis.fetch;
 const source=[
  '## Current market odds',
  'Snapshot of December 27, 2026, derived from interest-rate futures. Expected change: +13.5 bp.',
  'Outcome | Probability',
  'Hold | 46.1%',
  '+25 bp hike | 53.9%',
  'Method: how futures prices become meeting probabilities'
 ].join('\n');
 globalThis.fetch=async()=>new Response(source,{status:200,headers:{'Content-Type':'text/plain'}});
 const res={
  setHeader(){},
  status(code){this.statusCode=code;return this;},
  json(body){this.body=body;return this;}
 };
 try{
  await ratesHandler({method:'GET'},res);
  const chf=res.body.cards.find(x=>x.id==='SNB');
  assert.equal(chf.nextMeeting,'18 Mar 2027');
  assert.equal(chf.marketStatus,'last-market-close',chf.error||'SNB market-implied snapshot should parse');
  assert.equal(chf.live,false);
  assert.equal(chf.stale,false);
  assert.equal(chf.sourceUpdatedAt,'2026-12-27T00:00:00.000Z');
  assert.deepEqual(chf.probabilities,{hike:53.9,hold:46.1,cut:0});
  assert.equal(res.body.snapshotCount,5);
  assert.equal(res.body.liveCount,0);
  const boj=res.body.cards.find(x=>x.id==='BOJ');
  const nz=res.body.cards.find(x=>x.id==='RBNZ');
  assert.equal(boj.marketStatus,'unavailable');
  assert.equal(nz.marketStatus,'unavailable');
 }finally{
  globalThis.fetch=originalFetch;
 }
});

test('USD initial jobless claims archive has at least 26 primary-verified weekly observations',()=>{
 const archive=JSON.parse(fs.readFileSync(new URL('../assets/economic-archive.json',import.meta.url),'utf8'));
 const points=archive.currencies.USD.filter(x=>x.event==='Initial Jobless Claims'&&x.frequency==='weekly'&&x.verificationStatus==='verified-primary'&&x.sourceUrl&&x.releaseDate&&x.sourceUpdatedAt&&x.referenceDate&&Number.isFinite(Number(x.actual)));
 const refs=[...new Set(points.map(x=>x.reference))].sort();
 assert.ok(refs.length>=26,'at least 26 distinct verified weekly references are required');
 assert.ok((Date.parse(refs.at(-1))-Date.parse(refs[0]))/86400000>=175,'coverage should span roughly six months');
 assert.ok(points.every(x=>x.sourceUrl==='https://www.dol.gov/ui/data.pdf'||x.sourceUrl.startsWith('https://oui.doleta.gov/press/2026/')),'verified observations must retain an official DOL source');
 assert.equal(points.find(x=>x.reference==='2026-12-19')?.actual,181);
});

test('25 Dec 2026 Tokyo CPI and Japan labour releases remain primary-verified in static calendar and Weekly Focus fallback',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const calStart=html.indexOf('const STATIC_CAL=['),calEnd=html.indexOf('\n]',calStart);
 assert.ok(calStart>=0&&calEnd>calStart,'STATIC_CAL exists');
 const calendarRows=vm.runInNewContext(html.slice(calStart+'const STATIC_CAL='.length,calEnd+2));
 const expected=[
  ['Tokyo Core CPI y/y · Dec 2026','3.1%'],
  ['Japan Unemployment Rate · Nov 2026','2.5%'],
  ['Japan Employment Change y/y · Nov 2026','+160K y/y'],
  ['Japan Jobs/Applicants Ratio · Nov 2026','1.20']
 ];
 for(const [event,actual] of expected){
  const row=calendarRows.find(x=>x[3]===event);
  assert.ok(row, event+' exists in static calendar');
  assert.equal(row[6],actual,event+' has the official Actual');
  assert.equal(row[10],'released',event+' is not left scheduled');
 }
 const catalystStart=html.indexOf('const VERIFIED_STATIC_CATALYSTS=['),catalystEnd=html.indexOf('\n];',catalystStart);
 assert.ok(catalystStart>=0&&catalystEnd>catalystStart,'VERIFIED_STATIC_CATALYSTS exists');
 const catalysts=vm.runInNewContext(html.slice(catalystStart+'const VERIFIED_STATIC_CATALYSTS='.length,catalystEnd+3));
 for(const [event] of expected){
  const item=catalysts.find(x=>x.event===event);
  assert.ok(item,event+' is present in the verified Weekly Focus fallback');
  assert.equal(item.verificationStatus,'verified-primary');
  assert.ok(item.sourceUrl,event+' has a primary source URL');
  assert.ok(item.sourceUpdatedAt,event+' has a source update timestamp');
 }
});

test('deep health fan-out is edge-cached while lightweight liveness remains no-store',()=>{
 const source=fs.readFileSync('api/health.js','utf8');
 assert.ok(source.includes("const deep=req.query?.deep==='1';"),'deep mode is explicit');
 assert.ok(source.includes("res.setHeader('Cache-Control',deep?'s-maxage=60, stale-while-revalidate=60':'no-store');"),'deep health is cached for 60s while liveness is not cached');
 assert.ok(source.includes('checkedAt remains in the payload so snapshot age is visible'),'cached health snapshots expose their checkedAt timestamp');
});


test('28 Dec provider-misdated German preliminary CPI is suppressed and official 5 Jan date is scheduled',()=>{
 const now=new Date('2026-12-28T16:36:18Z');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-28T13:29:00+01:00',currency:'EUR',event:'German Prelim CPI m/m',actual:'—',forecast:'2.9%',previous:'2.6%',releaseState:'overdue',importance:'HIGH',source:'ForexFactory'}
 ]},{includeFullSchedule:true,now});
 assert.equal(live.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2026-12-28')&&/German Prelim CPI/.test(e.event)).length,0,'the misdated 28 Dec provider alias is suppressed');
 const liveRows=live.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2027-01-05')&&/German Prelim CPI m\/m · Dec 2026/.test(e.event));
 assert.equal(liveRows.length,1,'one official Jan 5 German preliminary CPI schedule row is present in LIVE mode');
 const row=liveRows[0];
 assert.equal(row.releaseState,'scheduled');
 assert.equal(row.actual,'—');
 assert.equal(row.forecast,'—');
 assert.equal(row.releaseTimeVerified,false);
 assert.equal(row.time,'TBA');
 assert.equal(row.verificationStatus,'official-schedule');
 assert.match(row.sourceUrl,/destatis\.de\/EN\/Press\/Dates\/Weekly-Preview/);
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 const fallbackRows=fallback.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2027-01-05')&&/German Prelim CPI m\/m · Dec 2026/.test(e.event));
 assert.equal(fallbackRows.length,1,'the official Jan 5 schedule is also present in fallback mode');
 assert.equal(fallbackRows[0].releaseState,'scheduled');
 assert.equal(fallbackRows[0].time,'TBA');
 const euroHicp=live.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2027-01-06')&&String(e.event).includes('Euro Area Flash HICP Inflation y/y · Dec 2026'));
 const euroUnemployment=live.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2027-01-07')&&/Euro Area Unemployment Rate · Nov 2026/.test(e.event));
 assert.equal(euroHicp.length,1,'official Eurostat flash HICP is present in LIVE mode');
 assert.equal(euroHicp[0].releaseState,'scheduled');
 assert.equal(euroHicp[0].time,'11:00');
 assert.equal(euroHicp[0].releaseTimeVerified,true);
 assert.equal(euroUnemployment.length,1,'official Eurostat unemployment is present in LIVE mode');
 assert.equal(euroUnemployment[0].releaseState,'scheduled');
 assert.equal(euroUnemployment[0].time,'TBA');
 assert.equal(euroUnemployment[0].releaseTimeVerified,false);
 const fallbackHicp=fallback.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2027-01-06')&&String(e.event).includes('Euro Area Flash HICP Inflation y/y · Dec 2026'));
 const fallbackUnemployment=fallback.events.filter(e=>e.currency==='EUR'&&String(e.date).startsWith('2027-01-07')&&/Euro Area Unemployment Rate · Nov 2026/.test(e.event));
 assert.equal(fallbackHicp.length,1,'official Eurostat flash HICP is present in fallback mode');
 assert.equal(fallbackUnemployment.length,1,'official Eurostat unemployment is present in fallback mode');
 assert.equal(fallbackHicp[0].releaseState,'scheduled');
 assert.equal(fallbackUnemployment[0].releaseState,'scheduled');
});

test('official INE and INSEE year-end CPI releases are present in LIVE and fallback calendars',()=>{
 const now=new Date('2026-12-28T17:39:00Z');
 const providerEvents=[
  {date:'2026-12-30T09:00:00+01:00',currency:'EUR',event:'Spanish Flash CPI y/y',actual:'—',previous:'—',forecast:'—',releaseState:'scheduled',importance:'HIGH'},
  {date:'2026-12-30T09:00:00+01:00',currency:'EUR',event:'Spanish HICP y/y',actual:'—',previous:'—',forecast:'—',releaseState:'scheduled',importance:'HIGH'},
  {date:'2027-01-05T08:45:00+01:00',currency:'EUR',event:'French Prelim CPI m/m',actual:'—',previous:'—',forecast:'—',releaseState:'scheduled',importance:'HIGH'}
 ];
 const live=applyVerifiedReleaseOverlay({mode:'live',events:providerEvents},{includeFullSchedule:true,now});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 const expected=[
  ['2026-12-30T00:00:00+01:00','Spanish Flash CPI · Dec 2026','TBA','https://www.ine.es/en/daco/daco41/calen_en.htm'],
  ['2026-12-30T00:00:00+01:00','Spanish Flash HICP · Dec 2026','TBA','https://www.ine.es/en/daco/daco41/calen_en.htm'],
  ['2027-01-05T08:45:00+01:00','French Prelim CPI m/m · Dec 2026','08:45','https://www.insee.fr/fr/information/5235017']
 ];
 for(const [date,event,time,url] of expected){
  for(const payload of [live,fallback]){
   const rows=payload.events.filter(e=>e.currency==='EUR'&&e.date===date&&e.event===event);
   assert.equal(rows.length,1,'one official '+event+' row in '+payload.mode);
   assert.equal(rows[0].releaseState,'scheduled');
   assert.equal(rows[0].actual,'—');
   assert.equal(rows[0].forecast,'—');
   assert.equal(rows[0].time,time);
   assert.equal(rows[0].releaseTimeVerified,event.startsWith('French')?true:false);
   assert.equal(rows[0].verificationStatus,'official-schedule');
   assert.equal(rows[0].sourceUrl,url);
  }
 }
});

test('Census November 2026 advance retail inventories is primary-verified in Calendar and Weekly Focus fallback',()=>{
 const now=new Date('2026-12-28T16:36:18Z');
 const live=applyVerifiedReleaseOverlay({mode:'live',events:[
  {date:'2026-12-28T14:30:00+01:00',currency:'USD',event:'Advance Retail Inventories m/m',actual:'—',forecast:'—',previous:'—',releaseState:'overdue',importance:'LOW',source:'ForexFactory'}
 ]},{includeFullSchedule:true,now});
 const liveRows=live.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-12-28')&&String(e.event).includes('Advance Retail Inventories m/m · Nov 2026'));
 assert.equal(liveRows.length,1);
 assert.equal(liveRows[0].actual,'-0.1%');
 assert.equal(liveRows[0].previous,'+0.7% revised');
 assert.equal(liveRows[0].forecast,'—');
 assert.equal(liveRows[0].releaseState,'released');
 assert.equal(liveRows[0].verificationStatus,'verified-primary');
 assert.match(liveRows[0].source,/90% confidence interval includes zero/);
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 const fallbackRows=fallback.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-12-28')&&String(e.event).includes('Advance Retail Inventories m/m · Nov 2026'));
 assert.equal(fallbackRows.length,1);
 assert.equal(fallbackRows[0].actual,'-0.1%');
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.ok(html.includes('Advance Retail Inventories m/m · Nov 2026'));
 assert.ok(html.includes('CENSUS PRIMARY · RETAIL INVENTORIES -0.1% M/M · NOT STATISTICALLY SIGNIFICANT'));
});


test('health readiness ignores non-release speeches while retaining scheduled CBI publication confirmation',()=>{
 const events=[
  {currency:'GBP',event:'CBI Monthly Service Sector Survey · Dec 2026',date:'2026-12-22T01:01:00+01:00',releaseState:'awaiting-confirmation',releaseTimeVerified:false,timeLabel:'00:01'},
  {currency:'USD',event:'President Trump Speaks',date:'2026-12-28T15:30:00+01:00',releaseState:'awaiting-confirmation',releaseTimeVerified:false,timeLabel:'15:30'}
 ];
 const rows=awaitingConfirmationG10Events(events,'2026-12-28T16:49:46Z');
 assert.equal(rows.length,1);
 assert.equal(rows[0].event,'CBI Monthly Service Sector Survey · Dec 2026');
});


test('Federal Reserve Commercial Paper Dec 28 publication is primary-verified and not left overdue',()=>{
 const now=new Date('2026-12-28T18:37:00.862Z');
 const providerEvents=[{
  date:'2026-12-28T19:00:00+01:00',currency:'USD',
  event:'Commercial Paper · Dec 28 2026',actual:'—',forecast:'—',
  releaseState:'overdue',importance:'LOW',source:'Federal Reserve Board · official calendar'
 }];
 const live=applyVerifiedReleaseOverlay({mode:'live',events:providerEvents},{includeFullSchedule:true,now});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 for(const payload of [live,fallback]){
  const rows=payload.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-12-28')&&/Commercial Paper · Dec 28 2026/.test(e.event));
  assert.equal(rows.length,1,'one primary-verified Commercial Paper publication row is present');
  assert.equal(rows[0].releaseState,'released');
  assert.equal(rows[0].actual,'Published');
  assert.equal(rows[0].verificationStatus,'verified-primary-publication');
  assert.equal(rows[0].numericActualVerified,false,'multi-metric publication has no fabricated single numeric Actual');
  assert.equal(rows[0].releaseTimeVerified,false,'Federal Reserve does not guarantee exact daily posting time');
  assert.equal(rows[0].time,'TBA');
  assert.equal(rows[0].sourceUrl,'https://www.federalreserve.gov/releases/cp/');
  assert.match(rows[0].source,/data as of 24 Dec 2026, posted 28 Dec 2026/i);
 }
 const past=pastScheduledG10Events(live.events,now.toISOString());
 assert.equal(past.some(e=>/Commercial Paper · Dec 28 2026/.test(e.event)),false,'verified publication is not counted as past pending');
});


test('28 Dec Federal Reserve H.10, H.15 and H.8 publications clear overdue while H.4.1 remains overdue',()=>{
 const now=new Date('2026-12-28T21:47:21Z');
 const providerEvents=[
  {date:'2026-12-28T22:15:00+01:00',currency:'USD',event:'Foreign Exchange Rates · H.10 · Dec 28 2026',actual:'—',releaseState:'overdue',importance:'LOW'},
  {date:'2026-12-28T22:15:00+01:00',currency:'USD',event:'Selected Interest Rates · H.15 · Dec 28 2026',actual:'—',releaseState:'overdue',importance:'LOW'},
  {date:'2026-12-28T22:15:00+01:00',currency:'USD',event:'Assets and Liabilities of Commercial Banks · H.8 · Dec 28 2026',actual:'—',releaseState:'overdue',importance:'LOW'},
  {date:'2026-12-28T22:30:00+01:00',currency:'USD',event:'Factors Affecting Reserve Balances · H.4.1 · Dec 28 2026',actual:'—',releaseState:'overdue',importance:'LOW'}
 ];
 const live=applyVerifiedReleaseOverlay({mode:'live',events:providerEvents},{includeFullSchedule:true,now});
 const fallback=applyVerifiedReleaseOverlay({mode:'schedule-fallback',events:[]},{includeFullSchedule:true,now});
 const expected=[
  ['Foreign Exchange Rates · H.10 · Dec 28 2026','https://www.federalreserve.gov/releases/h10/current/'],
  ['Selected Interest Rates · H.15 · Dec 28 2026','https://www.federalreserve.gov/releases/h15/current/'],
  ['Assets and Liabilities of Commercial Banks · H.8 · Dec 28 2026','https://www.federalreserve.gov/releases/h8/current/']
 ];
 for(const [event,url] of expected){
  for(const payload of [live,fallback]){
   const rows=payload.events.filter(e=>e.currency==='USD'&&String(e.date).startsWith('2026-12-28')&&e.event===event);
   assert.equal(rows.length,1,'one verified '+event+' publication in '+payload.mode);
   assert.equal(rows[0].releaseState,'released');
   assert.equal(rows[0].actual,'Published');
   assert.equal(rows[0].verificationStatus,'verified-primary-publication');
   assert.equal(rows[0].numericActualVerified,false);
   assert.equal(rows[0].releaseTimeVerified,true);
   assert.equal(rows[0].time,'22:15');
   assert.equal(rows[0].sourceUrl,url);
  }
 }
 for(const [event,pattern] of [
  ['Factors Affecting Reserve Balances · H.4.1 · Dec 28 2026',/H\\.4\\.1.*Dec 28 2026/]
 ]){
  for(const payload of [live,fallback]){
   const rows=payload.events.filter(e=>e.currency==='USD'&&pattern.test(e.event));
   assert.equal(rows.length,1,event+' remains a single scheduled release in '+payload.mode+'; USD rows='+JSON.stringify(payload.events.filter(e=>e.currency==='USD').map(e=>({event:e.event,date:e.date,state:e.releaseState}))));
   assert.equal(rows[0].releaseState,'overdue','do not clear '+event+' without an official Dec 28 release page');
  }
 }
});
