const BANKS = [
  {id:'FED',ccy:'USD',name:'Federal Reserve',nextMeeting:'27 Jan 2027',current:'4.00–4.25%',holdRate:'4.00–4.25%',hikeRate:'4.25–4.50%',cutRate:'3.75–4.00%',url:'https://centralbank.watch/federal-reserve/fomc-2027-01-27/',policyRateSource:'https://www.federalreserve.gov/economy-at-a-glance-policy-rate.htm',policyRateUpdatedAt:'2026-12-10',policyNote:'Provider-derived from Fed Funds futures; not the official CME FedWatch output. Probabilities are cumulative by meeting.',previous:{hike:66.0,hold:34.0,cut:0.0}},
  {id:'ECB',ccy:'EUR',name:'European Central Bank',nextMeeting:'4 Feb 2027',current:'2.75%',holdRate:'2.75%',hikeRate:'3.00%',cutRate:'2.50%',url:'https://centralbank.watch/european-central-bank/',policyRateSource:'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html',policyRateUpdatedAt:'2026-12-17',policyNote:'Deposit facility increased to 2.75% effective 23 Dec 2026 following the 17 Dec decision. Provider uses a Joint Least-Squares Bootstrap for missing curve points; odds are cumulative by meeting.',previous:{hike:38.6,hold:61.4,cut:0.0}},
  {id:'BOJ',ccy:'JPY',name:'Bank of Japan',nextMeeting:'21–22 Jan 2027',current:'1.50%',holdRate:'1.50%',hikeRate:'1.75%',cutRate:'1.25%',url:'https://centralbank.watch/bank-of-japan/',policyRateSource:'https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf',policyRateUpdatedAt:'2026-12-18',policyNote:'Provider probability date conflicts with the official BoJ meeting schedule; odds withheld until the meeting date is reconciled.',previous:{hike:0.0,hold:98.8,cut:1.2}},
  {id:'BOE',ccy:'GBP',name:'Bank of England',nextMeeting:'4 Feb 2027',current:'4.00%',holdRate:'4.00%',hikeRate:'4.25%',cutRate:'3.75%',url:'https://centralbank.watch/bank-of-england/',policyRateSource:'https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/december-2026',policyRateUpdatedAt:'2026-12-17',policyNote:'Provider uses a Joint Least-Squares Bootstrap for missing curve points; odds are cumulative by meeting.',previous:{hike:85.7,hold:14.3,cut:0.0}},
  {id:'BOC',ccy:'CAD',name:'Bank of Canada',nextMeeting:'27 Jan 2027',current:'2.75%',holdRate:'2.75%',hikeRate:'3.00%',cutRate:'2.50%',url:'https://centralbank.watch/bank-of-canada/',policyRateSource:'https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/',policyRateUpdatedAt:'2026-12-09',policyNote:'No explicit, date-stamped next-meeting probability distribution is published; odds remain unavailable.',previous:{hike:NaN,hold:NaN,cut:NaN}},
  {id:'RBA',ccy:'AUD',name:'Reserve Bank of Australia',nextMeeting:'9 Feb 2027',current:'4.85%',holdRate:'4.85%',hikeRate:'5.10%',cutRate:'4.60%',url:'https://centralbank.watch/reserve-bank-of-australia/',policyRateSource:'https://www.rba.gov.au/cash-rate-target-overview.html',policyRateUpdatedAt:'2026-12-08',policyNote:'ASX rate-tracker methodology; odds are cumulative by meeting, not independent bets.',previous:{hike:90.0,hold:10.0,cut:0.0}},
  {id:'RBNZ',ccy:'NZD',name:'Reserve Bank of New Zealand',nextMeeting:'10 Feb 2027',current:'3.00%',holdRate:'3.00%',hikeRate:'3.25%',cutRate:'2.75%',url:'https://centralbank.watch/reserve-bank-of-new-zealand/',policyRateSource:'https://www.rbnz.govt.nz/monetary-policy/about-monetary-policy/the-official-cash-rate-',policyRateUpdatedAt:'2026-12-09',previous:{hike:NaN,hold:NaN,cut:NaN}},
  {id:'SNB',ccy:'CHF',name:'Swiss National Bank',nextMeeting:'18 Mar 2027',current:'0.00%',holdRate:'0.00%',hikeRate:'0.25%',cutRate:'-0.25%',url:'https://centralbank.watch/swiss-national-bank/snb-2027-03-18/',policyRateSource:'https://www.snb.ch/en/publications/communication/press-releases-restricted/pre_20261210',policyRateUpdatedAt:'2026-12-10',policyNote:'Meeting-specific preview provides a date-stamped distribution derived from SARON-linked interest-rate futures; odds are cumulative by meeting, not independent single-step probabilities.',previous:{hike:39.9,hold:60.1,cut:0.0}},
  {id:'RIKSBANK',ccy:'SEK',name:'Riksbank',nextMeeting:'2 Feb 2027',current:'2.00%',holdRate:'2.00%',hikeRate:'2.25%',cutRate:'1.75%',url:'https://centralbank.watch/riksbank/',policyRateSource:'https://www.riksbank.se/en-gb/monetary-policy/monetary-policy-report/2026/monetary-policy-decision-december-2026/',policyRateUpdatedAt:'2026-12-16',policyNote:'Current effective policy rate on 21 Dec 2026 is 2.00% (effective since 11 Nov). The 16 Dec decision held 2.00%, with that decision applying from 23 Dec. Next meeting 2 Feb 2027; decision published 3 Feb.',previous:{hike:NaN,hold:NaN,cut:NaN}},
  {id:'NORGES',ccy:'NOK',name:'Norges Bank',nextMeeting:'21 Jan 2027',current:'4.50%',holdRate:'4.50%',hikeRate:'4.75%',cutRate:'4.25%',url:'https://centralbank.watch/norges-bank/',policyRateSource:'https://www.norges-bank.no/en/topics/monetary-policy/Monetary-policy-meetings/2026/december-2026/',policyRateUpdatedAt:'2026-12-17',previous:{hike:NaN,hold:NaN,cut:NaN}}
];

function cleanText(html=''){
  return String(html)
    .replace(/<h[1-3][^>]*>/gi,' ### ')
    .replace(/<script[\s\S]*?<\/script>/gi,' ')
    .replace(/<style[\s\S]*?<\/style>/gi,' ')
    .replace(/<[^>]+>/g,' ')
    .replace(/&nbsp;|&#160;/gi,' ')
    .replace(/&amp;/gi,'&')
    .replace(/\*\*/g,'')
    .replace(/\s+/g,' ')
    .trim();
}

function numberAfter(text,pattern){
  const m=text.match(pattern);
  return m?Number(m[1]):NaN;
}

function parseProbabilities(text){
  const hike=numberAfter(text,/Rate Hike\s*([0-9]+(?:\.[0-9]+)?)%/i);
  const hold=numberAfter(text,/(?:No Change|Hold)\s*([0-9]+(?:\.[0-9]+)?)%/i);
  const cut=numberAfter(text,/Rate Cut\s*([0-9]+(?:\.[0-9]+)?)%/i);
  if([hike,hold,cut].every(v=>Number.isFinite(v)&&v>=0&&v<=100)&&Math.abs(hike+hold+cut-100)<=0.3)return {hike,hold,cut};
  return null;
}

function parseOutcomeProbabilities(text){
  const source=String(text||'');
  const m=source.match(/\bhigher\s*([0-9]+(?:\.[0-9]+)?)%\s*same\s*([0-9]+(?:\.[0-9]+)?)%\s*lower\s*([0-9]+(?:\.[0-9]+)?)%/i);
  if(m){
    const probabilities={hike:Number(m[1]),hold:Number(m[2]),cut:Number(m[3])};
    if(Object.values(probabilities).every(v=>Number.isFinite(v)&&v>=0&&v<=100)&&Math.abs(probabilities.hike+probabilities.hold+probabilities.cut-100)<=0.6)return probabilities;
  }
  const meetingHold=source.match(/\bHold\s*(?:\|\s*)?([0-9]+(?:\.[0-9]+)?)%/i);
  const meetingHike=source.match(/\+25\s*bp\s+hike\s*(?:\|\s*)?([0-9]+(?:\.[0-9]+)?)%/i);
  const meetingCut=source.match(/[-−]25\s*bp\s+cut\s*(?:\|\s*)?([0-9]+(?:\.[0-9]+)?)%/i);
  if(meetingHold&&(meetingHike||meetingCut)){
    const probabilities={hike:meetingHike?Number(meetingHike[1]):0,hold:Number(meetingHold[1]),cut:meetingCut?Number(meetingCut[1]):0};
    if(Object.values(probabilities).every(v=>Number.isFinite(v)&&v>=0&&v<=100)&&Math.abs(probabilities.hike+probabilities.hold+probabilities.cut-100)<=0.6)return probabilities;
  }
  return parseProbabilities(source);
}

function rowsFor(bank,probs,previous){
  const p=probs||{hike:NaN,hold:NaN,cut:NaN};
  const prev=previous||{hike:NaN,hold:NaN,cut:NaN};
  return [
    {rate:bank.cutRate,direction:'cut',latest:p.cut,previous:prev.cut},
    {rate:bank.holdRate,direction:'hold',latest:p.hold,previous:prev.hold,current:true},
    {rate:bank.hikeRate,direction:'hike',latest:p.hike,previous:prev.hike}
  ];
}

async function fetchOnce(url,accept='text/html,application/xhtml+xml'){
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),12000);
  try{
    const r=await fetch(url,{
      headers:{'User-Agent':'TradingLabMacroTerminal/6.1','Accept':accept,'Cache-Control':'no-cache'},
      signal:ctrl.signal,
      cache:'no-store'
    });
    if(!r.ok)throw new Error('HTTP '+r.status);
    return await r.text();
  }finally{clearTimeout(timer)}
}

async function fetchText(url){
  const reader='https://r.jina.ai/'+url;
  let readerError=null;
  try{return cleanText(await fetchOnce(reader,'text/plain,text/markdown,*/*'))}
  catch(e){readerError=e}
  try{return cleanText(await fetchOnce(url))}
  catch(e){throw new Error('Reader failed: '+String(readerError?.message||readerError)+'; direct source failed: '+String(e?.message||e))}
}

function bankSection(rootText,bank){
  // Match an exact bank heading and stop before the next bank heading.
  // Subheadings (######) must not terminate or extend the bank's block.
  const name=bank.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const heading=new RegExp('(?:^|\\s)### '+name+'(?=\\s|$)','i');
  const match=heading.exec(rootText);
  if(!match)return '';
  const rest=rootText.slice(match.index+match[0].length);
  const next=rest.search(/(?:^|\s)### (?!#)/);
  return rest.slice(0,next<0?rest.length:next);
}

function parseMeeting(section,fallback){
  const m=section.match(/Next Meeting Date:?\s*([A-Za-z]+\s+\d{1,2},\s+\d{4})/i);
  return m?m[1]:fallback;
}

function parseCurrent(section,fallback){
  const m=section.match(/Current Rate:?\s*([0-9]+(?:\.[0-9]+)?%)/i);
  return m?m[1]:fallback;
}

function currentPolicyRate(bank,now=new Date()){
  if(bank.id==='ECB'&&now.getTime()>=Date.parse('2026-12-23T00:00:00+01:00'))return '2.75%';
  return bank.current;
}

function policyRateBands(bank,now=new Date()){
  const current=currentPolicyRate(bank,now);
  if(bank.id==='ECB'&&current==='2.75%')return {...bank,current,holdRate:'2.75%',hikeRate:'3.00%',cutRate:'2.50%'};
  return {...bank,current};
}

function currentRateForProvider(bank,section,now=new Date()){
  const resolved=policyRateBands(bank,now);
  // CentralBank.Watch still shows the pre-effective ECB rate on 23 Dec.
  // The official ECB effective-date override must win over that stale provider field.
  return bank.id==='ECB'?resolved.current:parseCurrent(section,resolved.current);
}

async function fetchBankSnapshot(bank){
  const checkedAt=new Date().toISOString();
  try{
    const supported=['FED','ECB','BOE','RBA','SNB'].includes(bank.id);
    if(!supported){const reasons={BOJ:'Provider first-meeting date 19 Jan 2027 conflicts with the official BoJ meeting dates 21–22 Jan 2027.',BOC:'No explicit, date-stamped next-meeting probability distribution is published.',RBNZ:'Provider first-meeting date 17 Feb 2027 conflicts with the official RBNZ decision date 10 Feb 2027.',RIKSBANK:'No supported, date-stamped per-meeting probability source is available.',SNB:'Provider explicitly blends analyst consensus, macro indicators and thin SARON futures; not a pure market-implied probability.',NORGES:'No supported, date-stamped per-meeting probability source is available.'};throw new Error(reasons[bank.id]||'No supported per-bank market-probability series for this currency');}
    const sourceText=await fetchText(bank.url);
    const sourceUpdatedAt=parseSourceDate(sourceText,new Date(checkedAt));
    if(!sourceUpdatedAt)throw new Error('Per-bank source date is not explicitly verifiable');
    const probabilities=parseOutcomeProbabilities(sourceText);
    if(!probabilities)throw new Error('Per-bank higher/same/lower probability distribution is unavailable or invalid');
    const checkedDay=Date.parse(checkedAt.slice(0,10)+'T00:00:00Z');
    const sourceDay=Date.parse(sourceUpdatedAt.slice(0,10)+'T00:00:00Z');
    const sourceAgeDays=(checkedDay-sourceDay)/86400000;
    if(!Number.isFinite(sourceAgeDays)||sourceAgeDays<0||sourceAgeDays>3)throw new Error('Per-bank market snapshot is older than three calendar days');
    return {
      ...policyRateBands(bank),
      probabilities,
      live:false,
      stale:false,
      marketStatus:'last-market-close',
      checkedAt,
      sourceUpdatedAt,
      sourceAgeDays,
      source:'CentralBank.Watch · per-bank source-derived probabilities · last market close'
    };
  }catch(e){
    return {
      ...policyRateBands(bank),
      probabilities:null,
      live:false,
      stale:true,
      marketStatus:'unavailable',
      checkedAt,
      sourceUpdatedAt:null,
      source:'Market probability unavailable · '+String(e?.message||e),
      error:String(e?.message||e)
    };
  }
}

export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store, max-age=0');
  const checkedAt=new Date().toISOString();
  const banks=await Promise.all(BANKS.map(bank=>fetchBankSnapshot(bank)));
  const cards=banks.map(bank=>({
    id:bank.id,ccy:bank.ccy,name:bank.name,nextMeeting:bank.nextMeeting,current:bank.current,
    policyRateUpdatedAt:bank.policyRateUpdatedAt||null,policyRateSource:bank.policyRateSource||null,policyNote:bank.policyNote||null,
    source:bank.source,live:bank.live,stale:bank.stale,marketStatus:bank.marketStatus||'unavailable',checkedAt:bank.checkedAt,
    sourceUpdatedAt:bank.sourceUpdatedAt||null,sourceAgeDays:bank.sourceAgeDays??null,error:bank.error||null,
    probabilities:bank.probabilities||{hike:NaN,hold:NaN,cut:NaN},
    previousProbabilities:null,
    rows:rowsFor(bank,bank.probabilities,null)
  }));
  const liveCount=cards.filter(x=>x.live===true).length;
  const snapshotCount=cards.filter(x=>x.marketStatus==='last-market-close'&&x.stale!==true).length;
  const sourceDates=cards.map(x=>x.sourceUpdatedAt).filter(Boolean).map(x=>Date.parse(x)).filter(Number.isFinite).sort((a,b)=>a-b);
  const sourceUpdatedAt=sourceDates.length?new Date(sourceDates[sourceDates.length-1]).toISOString():null;
  const freshnessDays=sourceUpdatedAt?Math.floor((Date.parse(checkedAt.slice(0,10)+'T00:00:00Z')-Date.parse(sourceUpdatedAt.slice(0,10)+'T00:00:00Z'))/86400000):null;
  const mode=liveCount===cards.length?'live':liveCount?'partial-live':snapshotCount===cards.length?'last-market-close':snapshotCount?'partial-last-market-close':'unavailable';
  return res.status(200).json({
    mode,
    snapshot:sourceUpdatedAt?sourceUpdatedAt.slice(0,10):null,
    updatedAt:checkedAt,
    sourceUpdatedAt,
    sourceTimestampPrecision:'date-only',
    freshnessSeconds:null,
    freshnessDays,
    liveCount,
    snapshotCount,
    totalCount:cards.length,
    previousReference:'Previous verified/reference market snapshot',
    cards
  });
}

function probabilityEvidenceSection(text){
  const source=String(text||'');
  const marker=/(?:Probability Summary|Rate Change Probabilities|Current market odds)/i.exec(source);
  if(!marker)return '';
  const rest=source.slice(marker.index);
  // Only dates inside the probability section may timestamp its odds. A page-wide
  // "Last updated" date for news, yield curves or another model is not sufficient.
  const boundary=/(?:^|\s)(?:Method:|#{1,3}\s*[^#\n]*\b(?:News\s*&\s*Announcements|Market transmission snapshot|Market Implied Rate Path|Theoretical Rate Analysis|Financial Tools|Methodology|Key Economic Indicators|Market Analysis)\b)/i.exec(rest);
  return rest.slice(0,boundary?boundary.index:rest.length);
}

function parseSourceDate(text,now=new Date()){
  const evidence=probabilityEvidenceSection(text);
  if(!evidence)return null;
  const explicit=evidence.match(/(?:Data as of|Snapshot of)\s+(\d{4}-\d{2}-\d{2}|[A-Za-z]+\s+\d{1,2},\s+\d{4})/i);
  if(explicit){
    const raw=explicit[1];
    const date=/^\d{4}-\d{2}-\d{2}$/.test(raw)?new Date(raw+'T00:00:00Z'):new Date(raw+' 00:00:00 UTC');
    return Number.isFinite(+date)&&+date<=now.getTime()?date.toISOString():null;
  }
  // Accept a date only when it appears in the probability section itself.
  // Dates in news feeds, page footers, policy calendars or unrelated market
  // transmission snapshots must never be borrowed as a probability timestamp.
  const dates=[...evidence.matchAll(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(\d{4})\b/gi)]
    .map(m=>new Date(m[1]+' '+m[2]+', '+m[3]+' 00:00:00 UTC'))
    .filter(d=>Number.isFinite(+d)&&+d<=now.getTime()&&+d>=now.getTime()-10*86400000)
    .sort((a,b)=>+a-+b);
  return dates.length?dates[dates.length-1].toISOString():null;
}
