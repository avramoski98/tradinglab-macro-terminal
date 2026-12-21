const FF_THIS_WEEK=[
  'https://nfs.faireconomy.media/ff_calendar_thisweek.json',
  'https://cdn-nfs.faireconomy.media/ff_calendar_thisweek.json'
];
const FF_NEXT_WEEK=[
  'https://nfs.faireconomy.media/ff_calendar_nextweek.json',
  'https://cdn-nfs.faireconomy.media/ff_calendar_nextweek.json'
];
const G10=new Set(['USD','EUR','GBP','JPY','CHF','AUD','NZD','CAD','SEK','NOK']);
const TARGET_TZ='Europe/Skopje';
const RETRY_DELAYS=[0,250,750];

const TODAY_FALLBACK_EVENTS=[
  // Week ahead · 05–09 Oct 2026 · Europe/Skopje (CEST, UTC+2)
  // MED = yellow calendar; HIGH = orange/red catalyst layer
  ['2026-10-05','01:00','AUD','MI Inflation Gauge m/m','0.5%','—','MED'],
  ['2026-10-05','01:00','NZD','ANZ Commodity Prices m/m','-0.4%','—','MED'],
  ['2026-10-05','06:00','JPY','Consumer Confidence','35.5','35.3','HIGH'],
  ['2026-10-05','08:15','EUR','Spanish Services PMI','57.8','57.1','MED'],
  ['2026-10-05','08:45','EUR','German Buba President Nagel Speaks','—','Policy / inflation outlook','HIGH'],
  ['2026-10-05','08:45','EUR','Italian Services PMI','55.2','54.6','MED'],
  ['2026-10-05','08:50','EUR','French Final Services PMI','51.4','51.4','MED'],
  ['2026-10-05','08:55','EUR','German Final Services PMI','52.9','52.9','MED'],
  ['2026-10-05','09:00','EUR','Final Services PMI','53.0','53.0','MED'],
  ['2026-10-05','09:30','EUR','Sentix Investor Confidence','5.1','4.5','MED'],
  ['2026-10-05','09:30','GBP','Final Services PMI','51.7','51.7','MED'],
  ['2026-10-05','10:00','EUR','PPI m/m','1.6%','1.9%','HIGH'],
  ['2026-10-05','10:00','EUR','PPI y/y','5.8%','—','MED'],
  ['2026-10-05','15:45','USD','Final Services PMI','58.7','58.7','MED'],
  ['2026-10-05','16:00','USD','ISM Services PMI','55.4','55.3','HIGH'],
  ['2026-10-05','16:00','USD','ISM Services Prices Paid','72.6','—','HIGH'],
  ['2026-10-05','16:00','USD','ISM Services Employment Index','47.8','—','MED'],
  ['2026-10-05','22:00','NZD','NZIER Business Confidence','8%','—','MED'],

  ['2026-10-06','08:00','EUR','German Factory Orders m/m','2.5%','-0.9%','HIGH'],
  ['2026-10-06','08:45','EUR','France Industrial Output m/m','-0.4%','0.2%','MED'],
  ['2026-10-06','08:35','JPY','BOJ Gov Ueda Speaks','—','Policy / normalization outlook','HIGH'],
  ['2026-10-06','10:00','CHF','Unemployment Rate','3.1%','3.1%','MED'],
  ['2026-10-06','10:30','GBP','Construction PMI','44.3','45.4','MED'],
  ['2026-10-06','11:00','EUR','Retail Sales m/m','-0.6%','0.4%','HIGH'],
  ['2026-10-06','14:30','CAD','Trade Balance','0.8B','—','MED'],
  ['2026-10-06','14:30','USD','Trade Balance','-88.6B','-89.8B','MED'],
  ['2026-10-06','16:00','CAD','Ivey PMI','64.3','65.2','MED'],

  ['2026-10-07','01:30','JPY','Labor Cash Earnings y/y','4.7%','3.7%','MED'],
  ['2026-10-07','08:00','EUR','German Industrial Production m/m','-1.1%','1.4%','HIGH'],
  ['2026-10-07','09:00','CHF','Foreign Currency Reserves','770B','—','MED'],
  ['2026-10-07','20:00','USD','FOMC Meeting Minutes','—','—','HIGH'],

  ['2026-10-08','01:01','GBP','RICS Housing Price Balance','-28%','-30%','MED'],
  ['2026-10-08','01:50','JPY','Current Account','2.52T','2.15T','MED'],
  ['2026-10-08','07:00','JPY','Eco Watchers Survey: Current','46.4','46.8','MED'],
  ['2026-10-08','08:00','EUR','German Trade Balance','21.3B','19.2B','MED'],
  ['2026-10-08','13:30','EUR','ECB Monetary Policy Meeting Accounts','—','—','HIGH'],
  ['2026-10-08','14:30','USD','Unemployment Claims','197K','200K','HIGH'],
  ['2026-10-08','16:00','USD','Wholesale Inventories m/m','0.7%','0.7%','MED'],

  ['2026-10-09','01:30','JPY','Overall Household Spending y/y','-3.6%','-3.5%','MED'],
  ['2026-10-09','14:30','CAD','Employment Change','-41.7K','9.5K','HIGH'],
  ['2026-10-09','14:30','CAD','Unemployment Rate','6.4%','6.5%','HIGH'],
  ['2026-10-09','16:00','USD','Prelim UoM Consumer Sentiment','48.1','48.1','HIGH'],
  ['2026-10-09','16:00','USD','Prelim UoM 1-Yr Inflation Expectations','4.6%','—','MED']
].map(([day,time,currency,event,previous,forecast,importance])=>({
  date:`${day}T${time}:00+02:00`,
  sourceDate:`${day}T${time}:00+02:00`,
  timeZone:TARGET_TZ,country:currency,currency,event,previous,forecast,actual:'—',
  importance,label:'Update',impact:'Neutral',lastUpdate:null,source:'TradingLab verified weekly schedule fallback'
}));


const VERIFIED_OVERRIDES=[
  {date:'2026-10-05',time:'01:00',currency:'AUD',match:/MI Inflation Gauge/i,actual:'0.3%',previous:'0.5%',forecast:'0.5%',importance:'MED',source:'Melbourne Institute / Trading Economics',event:'TD-MI Inflation Gauge m/m · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-10-05',time:'01:00',currency:'NZD',match:/ANZ Commodity Prices/i,actual:'+0.6%',previous:'-0.4%',forecast:'—',importance:'MED',source:'ANZ / AlCircle',event:'ANZ Commodity Prices m/m · Sep',label:'Improved',impact:'Strengthens'},
  {date:'2026-10-05',time:'06:00',currency:'JPY',match:/Consumer Confidence/i,actual:'35.4',previous:'35.5',forecast:'35.3',importance:'HIGH',source:'Japan Cabinet Office / market reports',event:'Consumer Confidence · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-10-05',time:'08:15',currency:'EUR',match:/Spanish Services PMI/i,actual:'58.3',previous:'57.8',forecast:'57.1',importance:'MED',source:'S&P Global / Reuters',event:'Spanish Services PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-10-05',time:'08:45',currency:'EUR',match:/Nagel Speaks/i,actual:'Inflation risks elevated; no second-round effects yet',previous:'—',forecast:'Policy / inflation outlook',importance:'HIGH',source:'Reuters / Bundesbank',event:'Bundesbank President Nagel Speaks',label:'Hawkish-leaning',impact:'Strengthens'},
  {date:'2026-10-05',time:'08:45',currency:'EUR',match:/Italian Services PMI/i,actual:'51.7',previous:'55.2',forecast:'54.7',importance:'MED',source:'S&P Global / Reuters',event:'Italian Services PMI · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-10-05',time:'08:50',currency:'EUR',match:/French Final Services PMI/i,actual:'51.2',previous:'48.0',forecast:'51.4',importance:'MED',source:'S&P Global / Reuters',event:'French Final Services PMI · Sep',label:'Slight miss',impact:'Neutral'},
  {date:'2026-10-05',time:'08:55',currency:'EUR',match:/German Final Services PMI/i,actual:'52.9',previous:'49.7',forecast:'52.9',importance:'MED',source:'S&P Global / Reuters',event:'German Final Services PMI · Sep',label:'In line',impact:'Strengthens'},
  {date:'2026-10-05',time:'09:00',currency:'EUR',match:/^Final Services PMI$/i,actual:'53.0',previous:'51.6',forecast:'53.0',importance:'MED',source:'S&P Global / Reuters',event:'Euro Area Final Services PMI · Sep',label:'In line',impact:'Strengthens'},
  {date:'2026-10-05',time:'09:30',currency:'EUR',match:/Sentix Investor Confidence/i,actual:'2.7',previous:'5.1',forecast:'5.0',importance:'MED',source:'Sentix / Reuters',event:'Sentix Investor Confidence · Oct',label:'Miss',impact:'Weakens'},
  {date:'2026-10-05',time:'09:30',currency:'GBP',match:/^Final Services PMI$/i,actual:'52.1',previous:'52.5',forecast:'51.7',importance:'MED',source:'S&P Global / Reuters',event:'UK Final Services PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-10-05',time:'10:00',currency:'EUR',match:/^PPI m\/m$/i,actual:'1.9%',previous:'1.6%',forecast:'1.9%',importance:'HIGH',source:'Eurostat',event:'Euro Area PPI m/m · Aug',label:'In line',impact:'Neutral'},
  {date:'2026-10-05',time:'10:00',currency:'EUR',match:/^PPI y\/y$/i,actual:'8.2%',previous:'5.8%',forecast:'8.1%',importance:'MED',source:'Eurostat',event:'Euro Area PPI y/y · Aug',label:'Hotter',impact:'Strengthens'},
  {date:'2026-10-05',time:'15:45',currency:'USD',match:/Final Services PMI/i,actual:'58.8',previous:'56.5',forecast:'58.7',importance:'MED',source:'S&P Global / market calendar',event:'S&P Global Services PMI · Sep final',label:'Beat',impact:'Strengthens'},
  {date:'2026-10-05',time:'16:00',currency:'USD',match:/^ISM Services PMI$/i,actual:'54.9',previous:'55.4',forecast:'55.2',importance:'HIGH',source:'ISM / Reuters',event:'ISM Services PMI · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-10-05',time:'16:00',currency:'USD',match:/ISM Services Prices Paid/i,actual:'74.0',previous:'72.6',forecast:'—',importance:'HIGH',source:'ISM',event:'ISM Services Prices Paid · Sep',label:'Hotter',impact:'Strengthens'},
  {date:'2026-10-05',time:'16:00',currency:'USD',match:/ISM Services Employment Index/i,actual:'50.1',previous:'47.8',forecast:'—',importance:'MED',source:'ISM',event:'ISM Services Employment Index · Sep',label:'Improved',impact:'Strengthens'},
  {date:'2026-10-06',time:'08:00',currency:'EUR',match:/German Factory Orders/i,actual:'-10.6%',previous:'3.2%',forecast:'-0.9%',importance:'HIGH',source:'Destatis / Reuters',event:'German Factory Orders m/m · Aug',label:'Miss',impact:'Weakens'},
  {date:'2026-10-06',time:'08:45',currency:'EUR',match:/French.*Industrial (Production|Output)/i,actual:'-0.3%',previous:'-0.6%',forecast:'0.2%',importance:'MED',source:'INSEE / ForexFactory',event:'French Industrial Production m/m · Aug',label:'Miss',impact:'Weakens'},
  {date:'2026-10-06',time:'09:00',currency:'CHF',match:/Unemployment Rate/i,actual:'3.1%',previous:'3.1%',forecast:'3.1%',importance:'MED',source:'SECO / ForexFactory',event:'Swiss Unemployment Rate · Sep',label:'In line',impact:'Neutral'},
  {date:'2026-10-06',time:'10:30',currency:'GBP',match:/Construction PMI/i,actual:'46.1',previous:'44.3',forecast:'45.0',importance:'MED',source:'S&P Global / ForexFactory',event:'UK Construction PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-10-06',time:'10:30',currency:'GBP',match:/Housing Equity Withdrawal/i,actual:'-6.8B',previous:'-10.6B',forecast:'-11.9B',importance:'LOW',source:'BoE / ForexFactory',event:'UK Housing Equity Withdrawal q/q',label:'Beat',impact:'Strengthens'},
  {date:'2026-10-06',time:'11:00',currency:'EUR',match:/Retail Sales m\/m/i,actual:'0.1%',previous:'-0.6%',forecast:'0.2%',importance:'HIGH',source:'Eurostat / ForexFactory',event:'Euro Area Retail Sales m/m · Aug',label:'Miss',impact:'Neutral'},
  {date:'2026-10-06',time:'14:30',currency:'CAD',match:/Trade Balance/i,actual:'4.2B',previous:'0.8B',forecast:'1.5B',importance:'MED',source:'Statistics Canada / ForexFactory',event:'Canada Trade Balance · Aug',label:'Beat',impact:'Strengthens'},
  {date:'2026-10-06',time:'14:30',currency:'USD',match:/Trade Balance/i,actual:'-105.6B',previous:'-92.8B',forecast:'-100.8B',importance:'MED',source:'U.S. Census / ForexFactory',event:'US Trade Balance · Aug',label:'Miss',impact:'Weakens'},
  {date:'2026-10-06',time:'16:00',currency:'CAD',match:/Ivey PMI/i,actual:'58.2',previous:'64.3',forecast:'65.2',importance:'MED',source:'Ivey / Reuters',event:'Ivey PMI · Sep',label:'Miss',impact:'Mixed'},
  {date:'2026-09-23',time:'01:00',currency:'AUD',match:/^Flash Manufacturing PMI$/i,actual:'49.3',previous:'52.0',forecast:'—',importance:'LOW',source:'S&P Global',event:'Flash Manufacturing PMI · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-09-23',time:'01:00',currency:'AUD',match:/^Flash Services PMI$/i,actual:'51.4',previous:'53.2',forecast:'—',importance:'LOW',source:'S&P Global',event:'Flash Services PMI · Sep',label:'Softer',impact:'Weakens'},
  {date:'2026-09-23',time:'09:15',currency:'EUR',match:/French Flash Manufacturing PMI/i,actual:'50.3',previous:'51.5',forecast:'50.9',importance:'MED',source:'S&P Global',event:'French Flash Manufacturing PMI · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-09-23',time:'09:15',currency:'EUR',match:/French Flash Services PMI/i,actual:'51.4',previous:'48.4',forecast:'48.3',importance:'MED',source:'S&P Global',event:'French Flash Services PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'09:30',currency:'EUR',match:/German Flash Manufacturing PMI/i,actual:'53.8',previous:'54.1',forecast:'54.1',importance:'MED',source:'S&P Global',event:'German Flash Manufacturing PMI · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-09-23',time:'09:30',currency:'EUR',match:/German Flash Services PMI/i,actual:'52.9',previous:'48.5',forecast:'49.9',importance:'MED',source:'S&P Global',event:'German Flash Services PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'10:00',currency:'EUR',match:/^Flash Manufacturing PMI$/i,actual:'52.7',previous:'52.8',forecast:'52.6',importance:'LOW',source:'S&P Global',event:'Euro Area Flash Manufacturing PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'10:00',currency:'EUR',match:/^Flash Services PMI$/i,actual:'53.0',previous:'51.7',forecast:'51.4',importance:'LOW',source:'S&P Global',event:'Euro Area Flash Services PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'10:30',currency:'GBP',match:/^Flash Manufacturing PMI$/i,actual:'52.0',previous:'51.5',forecast:'51.5',importance:'MED',source:'S&P Global',event:'UK Flash Manufacturing PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'10:30',currency:'GBP',match:/^Flash Services PMI$/i,actual:'51.7',previous:'52.8',forecast:'52.0',importance:'MED',source:'S&P Global',event:'UK Flash Services PMI · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-09-23',time:'15:45',currency:'USD',match:/^Flash Manufacturing PMI$/i,actual:'57.0',previous:'53.2',forecast:'53.6',importance:'LOW',source:'S&P Global',event:'US Flash Manufacturing PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'15:45',currency:'USD',match:/^Flash Services PMI$/i,actual:'58.7',previous:'56.8',forecast:'55.8',importance:'LOW',source:'S&P Global',event:'US Flash Services PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'16:30',currency:'USD',match:/^Crude Oil Inventories$/i,actual:'+2.969M',previous:'-0.640M',forecast:'-0.700M',importance:'LOW',source:'EIA',event:'Crude Oil Inventories',label:'Large build',impact:'Oil bearish'},
  {date:'2026-09-24',time:'02:30',currency:'JPY',match:/^Flash Manufacturing PMI$/i,actual:'54.1',previous:'55.1',forecast:'55.0',importance:'LOW',source:'S&P Global',event:'Jibun Bank Flash Manufacturing PMI · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-09-24',time:'03:30',currency:'AUD',match:/^Employment Change$/i,actual:'+39.5K',previous:'-15.8K',forecast:'21.5K',importance:'HIGH',source:'ABS',event:'Employment Change · Aug',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-24',time:'03:30',currency:'AUD',match:/^Unemployment Rate$/i,actual:'4.6%',previous:'4.5%',forecast:'4.5%',importance:'HIGH',source:'ABS',event:'Unemployment Rate · Aug',label:'Miss',impact:'Weakens'},
  {date:'2026-09-23',time:'01:00',currency:'AUD',match:/S&P Global Flash Manufacturing \+ Services PMI/i,actual:'Mfg 49.3 · Services 51.4',previous:'Mfg 52.0 · Services 53.2',forecast:'No published consensus',importance:'HIGH',source:'S&P Global / Investing',event:'S&P Global Flash Manufacturing + Services PMI · Sep',label:'Softer',impact:'Mixed'},
  {date:'2026-09-23',time:'09:15',currency:'EUR',match:/France Flash Manufacturing \+ Services PMI/i,actual:'Mfg 50.3 · Services 51.4',previous:'Mfg 51.1 · Services 48.0',forecast:'Mfg 50.9 · Services 48.3',importance:'HIGH',source:'S&P Global / Reuters',event:'France Flash Manufacturing + Services PMI · Sep',label:'Mixed',impact:'Strengthens'},
  {date:'2026-09-23',time:'09:30',currency:'EUR',match:/Germany Flash Manufacturing \+ Services PMI/i,actual:'Mfg 53.8 · Services 52.9',previous:'Mfg 54.3 · Services 49.7',forecast:'Mfg 54.1 · Services 49.9',importance:'HIGH',source:'S&P Global / Reuters',event:'Germany Flash Manufacturing + Services PMI · Sep',label:'Mixed',impact:'Strengthens'},
  {date:'2026-09-23',time:'10:00',currency:'EUR',match:/Euro Area Flash Manufacturing \+ Services PMI/i,actual:'Mfg 52.7 · Services 53.0',previous:'Mfg 52.7 · Services 51.6',forecast:'Mfg 52.6 · Services 51.4',importance:'HIGH',source:'S&P Global / Reuters',event:'Euro Area Flash Manufacturing + Services PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'10:30',currency:'GBP',match:/UK Flash Manufacturing \+ Services PMI/i,actual:'Mfg 52.0 · Services 51.7',previous:'Mfg 51.7 · Services 52.5',forecast:'Mfg 51.5 · Services 52.0',importance:'HIGH',source:'S&P Global / Reuters',event:'UK Flash Manufacturing + Services PMI · Sep',label:'Mixed',impact:'Neutral'},
  {date:'2026-09-23',time:'15:45',currency:'USD',match:/US Flash Manufacturing \+ Services PMI/i,actual:'Mfg 57.0 · Services 58.7',previous:'Mfg 53.9 · Services 56.5',forecast:'Mfg 53.4 · Services 56.0',importance:'HIGH',source:'S&P Global / Reuters',event:'US Flash Manufacturing + Services PMI · Sep',label:'Beat',impact:'Strengthens'},
  {date:'2026-09-23',time:'16:30',currency:'USD',match:/EIA Crude Oil Inventories/i,actual:'+2.969M',previous:'-0.640M',forecast:'-0.700M',importance:'HIGH',source:'EIA / Investing',event:'EIA Crude Oil Inventories',label:'Large build',impact:'Oil bearish'},
  {date:'2026-09-24',time:'02:30',currency:'JPY',match:/Jibun Bank Flash Manufacturing PMI/i,actual:'54.1',previous:'54.9',forecast:'55.0',importance:'HIGH',source:'S&P Global / Reuters',event:'Jibun Bank Flash Manufacturing PMI · Sep',label:'Miss',impact:'Weakens'},
  {date:'2026-09-24',time:'03:30',currency:'AUD',match:/Employment Change \+ Unemployment Rate/i,actual:'Employment +39.5K · Unemployment 4.6%',previous:'Employment -15.8K · Unemployment 4.5%',forecast:'Employment +20.0K · Unemployment 4.5%',importance:'HIGH',source:'ABS / Reuters',event:'Employment Change + Unemployment Rate · Aug',label:'Mixed',impact:'Neutral'},
  {date:'2026-09-14',time:'08:30',currency:'CHF',match:/PPI|Producer|Import Prices/i,actual:'0.7%',previous:'-0.1%',forecast:'—',importance:'MED',source:'FinancialJuice',event:'Swiss PPI m/m · Aug'},
  {date:'2026-09-14',time:'08:30',currency:'CHF',match:/PPI.*y\/y|Producer.*y\/y/i,actual:'-0.7%',previous:'-2.1%',forecast:'—',importance:'MED',source:'FinancialJuice',event:'Swiss PPI y/y · Aug'},
  {date:'2026-09-14',time:'14:30',currency:'CAD',match:/^CPI m\/m/i,actual:'-0.1%',previous:'0.5%',forecast:'-0.1%',importance:'HIGH',source:'Statistics Canada',event:'CPI m/m · Aug'},
  {date:'2026-09-14',time:'14:30',currency:'CAD',match:/Median CPI/i,actual:'2.0%',previous:'2.0%',forecast:'2.0%',importance:'EXTREME',source:'Statistics Canada',event:'Median CPI y/y · Aug'},
  {date:'2026-09-14',time:'14:30',currency:'CAD',match:/Trimmed CPI/i,actual:'1.9%',previous:'1.9%',forecast:'1.9%',importance:'HIGH',source:'Statistics Canada',event:'Trimmed CPI y/y · Aug'},
  {date:'2026-09-14',time:'14:30',currency:'CAD',match:/Common CPI/i,actual:'2.7%',previous:'2.7%',forecast:'2.7%',importance:'MED',source:'Bank of Canada',event:'Common CPI y/y · Aug'},
  {date:'2026-09-14',time:'14:30',currency:'CAD',match:/Core CPI m\/m/i,actual:'0.2%',previous:'0.2%',forecast:'0.2%',importance:'EXTREME',source:'Statistics Canada',event:'Core CPI m/m · Aug'},
  {date:'2026-09-14',time:'14:30',currency:'CAD',match:/Manufacturing Sales/i,actual:'-0.4%',previous:'0.1%',forecast:'-0.2%',importance:'HIGH',source:'Statistics Canada',event:'Manufacturing Sales m/m · Jul'},
  {date:'2026-09-15',time:'08:00',currency:'GBP',match:/Claimant Count Change/i,actual:'27.8K',previous:'-11.8K',forecast:'8.3K',importance:'HIGH',source:'ONS',event:'Claimant Count Change · Aug'},
  {date:'2026-09-15',time:'08:00',currency:'GBP',match:/Average Earnings.*3m\/y|Average Earnings.*Bonus/i,actual:'3.9%',previous:'4.2%',forecast:'3.9%',importance:'HIGH',source:'ONS',event:'Average Earnings Index 3m/y · Jul'},
  {date:'2026-09-15',time:'08:00',currency:'GBP',match:/Unemployment Rate/i,actual:'4.9%',previous:'4.9%',forecast:'5.0%',importance:'HIGH',source:'ONS',event:'Unemployment Rate · Jul'},
  {date:'2026-09-15',time:'11:00',currency:'EUR',match:/German.*ZEW|ZEW.*Sentiment/i,actual:'Germany 34.7 · EA 25.8',previous:'Germany 34.2 · EA 31.4',forecast:'Germany 39.8 · EA 39.2',importance:'HIGH',source:'ZEW',event:'German + Euro Area ZEW Sentiment · Sep'},
  {date:'2026-09-15',time:'14:15',currency:'USD',match:/ADP Weekly Employment Change/i,actual:'16.3K',previous:'12.3K',forecast:'—',importance:'MED',source:'ADP',event:'ADP Weekly Employment Change'},
  {date:'2026-09-15',time:'14:30',currency:'CAD',match:/Wholesale Sales/i,actual:'0.3%',previous:'2.8%',forecast:'-0.5%',importance:'MED',source:'Statistics Canada',event:'Wholesale Sales m/m · Jul'},
  {date:'2026-09-15',time:'14:30',currency:'USD',match:/Empire State Manufacturing/i,actual:'7.6',previous:'20.6',forecast:'14.8',importance:'MED',source:'Federal Reserve Bank of New York',event:'Empire State Manufacturing Index · Sep'},

  // 16 Sep: verified releases available by 14:44 Europe/Skopje.
  {date:'2026-09-16',time:'01:50',currency:'JPY',match:/Core Machinery Orders.*m\/m/i,actual:'-3.7%',previous:'9.7%',forecast:'-1.2%',importance:'HIGH',source:'Cabinet Office / Investing',event:'Core Machinery Orders m/m · Jul'},
  {date:'2026-09-16',time:'01:50',currency:'JPY',match:/Trade Balance/i,actual:'-1.106T',previous:'-0.69T',forecast:'—',importance:'HIGH',source:'Japan MOF / Reuters',event:'Trade Balance · Aug'},
  {date:'2026-09-16',time:'08:00',currency:'GBP',match:/^CPI y\/y|Inflation Rate y\/y/i,actual:'3.1%',previous:'2.9%',forecast:'3.1%',importance:'HIGH',source:'ONS',event:'CPI y/y · Aug'},
  {date:'2026-09-16',time:'08:00',currency:'GBP',match:/^CPI m\/m|Inflation Rate m\/m/i,actual:'0.5%',previous:'0.3%',forecast:'0.5%',importance:'MED',source:'ONS',event:'CPI m/m · Aug'},
  {date:'2026-09-16',time:'08:00',currency:'GBP',match:/Core CPI.*y\/y|Core Inflation Rate.*y\/y/i,actual:'2.6%',previous:'2.6%',forecast:'2.6%',importance:'HIGH',source:'ONS',event:'Core CPI y/y · Aug'},
  {date:'2026-09-16',time:'14:30',currency:'USD',match:/^Retail Sales m\/m|Retail Sales.*Aug/i,actual:'1.2%',previous:'-0.5% rev.',forecast:'0.8%',importance:'HIGH',source:'U.S. Census Bureau / Barron’s',event:'Retail Sales m/m · Aug'},
  {date:'2026-09-16',time:'14:30',currency:'USD',match:/Control Group/i,actual:'1.4%',previous:'—',forecast:'0.5%',importance:'HIGH',source:'U.S. Census Bureau / Reuters',event:'Retail Sales Control Group m/m · Aug'},
  {date:'2026-09-16',time:'20:00',currency:'USD',match:/FOMC|Federal Funds|Rate Decision/i,actual:'3.75–4.00% · +25bp',previous:'3.50–3.75%',forecast:'3.75–4.00%',importance:'HIGH',source:'Federal Reserve',event:'FOMC Rate Decision + Economic Projections'},
  {date:'2026-09-16',time:'20:30',currency:'USD',match:/Fed Chair|Warsh|Press Conference/i,actual:'Hawkish · price stability focus',previous:'—',forecast:'Hawkish / data-dependent',importance:'HIGH',source:'Federal Reserve',event:'Fed Chair Warsh Press Conference'},
  {date:'2026-09-16',time:'19:30',currency:'CAD',match:/Summary of Deliberations|BoC/i,actual:'Inflation risks increased',previous:'Hold 2.25%',forecast:'Neutral-hawkish',importance:'HIGH',source:'Bank of Canada',event:'BoC Summary of Deliberations'}
  ,{date:'2026-09-21',time:'01:01',currency:'GBP',match:/Rightmove HPI m\/m/i,actual:'0.7%',previous:'-2.0%',forecast:'—',importance:'LOW',source:'ForexFactory',event:'Rightmove HPI m/m'}
  ,{date:'2026-09-21',time:'05:00',currency:'NZD',match:/Credit Card Spending y\/y/i,actual:'3.5%',previous:'5.3%',forecast:'—',importance:'LOW',source:'ForexFactory',event:'Credit Card Spending y/y'}
  ,{date:'2026-09-22',time:'08:00',currency:'GBP',match:/Public Sector Net Borrowing/i,actual:'18.3B',previous:'1.8B',forecast:'15.2B',importance:'LOW',source:'ONS / Reuters',event:'Public Sector Net Borrowing · Aug'}
  ,{date:'2026-09-22',time:'12:00',currency:'GBP',match:/CBI Industrial Order Expectations/i,actual:'-9',previous:'-25',forecast:'-33',importance:'LOW',source:'CBI / Reuters',event:'CBI Industrial Order Expectations · Sep'}
  ,{date:'2026-09-22',time:'16:00',currency:'EUR',match:/^Consumer Confidence$/i,actual:'-16.5',previous:'-15.5',forecast:'-16',importance:'LOW',source:'European Commission DG ECFIN',event:'Euro Area Consumer Confidence · Sep'}
  ,{date:'2026-10-01',time:'16:00',currency:'USD',match:/ISM Manufacturing PMI/i,actual:'54.5',previous:'54.6',forecast:'55.0',importance:'HIGH',source:'ISM / Reuters',event:'ISM Manufacturing PMI · Sep',label:'Miss',impact:'Weakens'}
  ,{date:'2026-10-02',time:'01:30',currency:'JPY',match:/Tokyo Core CPI/i,actual:'2.7%',previous:'1.8%',forecast:'2.4%',importance:'HIGH',source:'Statistics Bureau of Japan / Reuters',event:'Tokyo Core CPI y/y · Sep',label:'Beat',impact:'Strengthens'}
  ,{date:'2026-10-02',time:'11:00',currency:'EUR',match:/Core CPI Flash Estimate|Core.*HICP/i,actual:'2.5%',previous:'2.4%',forecast:'2.5%',importance:'HIGH',source:'Eurostat / Reuters',event:'Core CPI Flash Estimate y/y · Sep',label:'Neutral',impact:'Neutral'}
  ,{date:'2026-10-02',time:'11:00',currency:'EUR',match:/CPI Flash Estimate|HICP/i,actual:'3.8%',previous:'3.2%',forecast:'3.6%',importance:'HIGH',source:'Eurostat / Reuters',event:'CPI Flash Estimate y/y · Sep',label:'Beat',impact:'Strengthens'}
  ,{date:'2026-10-02',time:'14:30',currency:'USD',match:/Non-Farm Employment Change|Nonfarm Payroll/i,actual:'29K',previous:'133K rev.',forecast:'90K',importance:'HIGH',source:'U.S. BLS / Reuters',event:'Non-Farm Employment Change · Sep',label:'Miss',impact:'Weakens'}
  ,{date:'2026-10-02',time:'14:30',currency:'USD',match:/^Unemployment Rate$/i,actual:'4.2%',previous:'4.1%',forecast:'4.1%',importance:'HIGH',source:'U.S. BLS / Reuters',event:'Unemployment Rate · Sep',label:'Miss',impact:'Weakens'}
  ,{date:'2026-10-02',time:'14:30',currency:'USD',match:/Average Hourly Earnings/i,actual:'0.1%',previous:'0.3%',forecast:'0.3%',importance:'HIGH',source:'U.S. BLS / Reuters',event:'Average Hourly Earnings m/m · Sep',label:'Miss',impact:'Weakens'}
];

function importance(v){
  const s=String(v||'').trim().toUpperCase();
  if(s==='HIGH'||s==='3')return'HIGH';
  if(s==='MEDIUM'||s==='MED'||s==='2')return'MED';
  if(s==='LOW'||s==='1')return'LOW';
  return'';
}

function num(v){
  if(v==null)return NaN;
  const raw=String(v).trim();
  if(!raw||raw==='—'||raw==='-'||/^n\/?a$/i.test(raw))return NaN;
  const cleaned=raw.replace(/,/g,'').replace(/[^0-9+-.]/g,'');
  if(!cleaned||cleaned==='-'||cleaned==='+'||cleaned==='.')return NaN;
  return Number(cleaned);
}

function infer(ev,a0,f0){
  const a=num(a0),f=num(f0);
  if(!Number.isFinite(a)||!Number.isFinite(f))return{label:'Update',impact:'Neutral'};
  if(Math.abs(a-f)<1e-12)return{label:'Neutral',impact:'Neutral'};
  const lower=/unemployment|jobless|claims|deficit|borrowing/i.test(ev||'');
  const positive=lower?a<f:a>f;
  return{label:positive?'Beat':'Miss',impact:positive?'Strengthens':'Weakens'};
}

function toPrilepIso(value){
  const d=new Date(value);
  if(!Number.isFinite(d.getTime()))return String(value||'');
  const parts=new Intl.DateTimeFormat('en-CA',{
    timeZone:TARGET_TZ,
    year:'numeric',month:'2-digit',day:'2-digit',
    hour:'2-digit',minute:'2-digit',second:'2-digit',
    hourCycle:'h23',timeZoneName:'longOffset'
  }).formatToParts(d);
  const p={};
  for(const part of parts)if(part.type!=='literal')p[part.type]=part.value;
  let offset=String(p.timeZoneName||'GMT+00:00').replace(/^GMT/,'');
  if(!offset)offset='+00:00';
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}${offset}`;
}

function localDate(iso){
  const d=new Date(iso);
  if(!Number.isFinite(d.getTime()))return'';
  return new Intl.DateTimeFormat('en-CA',{timeZone:TARGET_TZ,year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
}
function inCurrentSkopjeWeek(value,now=Date.now()){
  const target=localDate(value),today=localDate(new Date(now));
  if(!target||!today)return false;
  const weekday=new Intl.DateTimeFormat('en-US',{timeZone:TARGET_TZ,weekday:'short'}).format(new Date(now));
  const offset=({Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6})[weekday]??0;
  const noon=Date.parse(today+'T12:00:00Z');
  const start=new Date(noon-offset*86400000).toISOString().slice(0,10);
  const end=new Date(noon+(6-offset)*86400000).toISOString().slice(0,10);
  return target>=start&&target<=end;
}
function skopjeOffsetForDate(date){
  const d=new Date(String(date)+'T12:00:00Z');
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:TARGET_TZ,timeZoneName:'longOffset'}).formatToParts(d);
  return String(parts.find(p=>p.type==='timeZoneName')?.value||'GMT+01:00').replace(/^GMT/,'');
}
function skopjeScheduledIso(date,time){return String(date)+'T'+String(time)+':00'+skopjeOffsetForDate(date)}

function cleanEventName(v){return String(v||'').toLowerCase().replace(/&/g,' and ').replace(/\blabor cash earnings\b/g,'average cash earnings').replace(/[^a-z0-9]+/g,' ').trim().replace(/\b(final|prelim|preliminary|flash|estimate|index|change|rate|price)\b/g,' ').replace(/\s+/g,' ').trim()}
function eventTokens(v){const stop=new Set(['m','y','q','the','of','and','index','change','rate','price','final','prelim','preliminary','flash','estimate']);return cleanEventName(v).split(' ').filter(x=>x.length>1&&!stop.has(x))}
function fuzzyEventMatch(a,b){const A=eventTokens(a),B=eventTokens(b);if(!A.length||!B.length)return false;const bs=new Set(B),hits=A.filter(x=>bs.has(x)).length,score=hits/Math.min(A.length,B.length);return score>=0.6||cleanEventName(a).includes(cleanEventName(b))||cleanEventName(b).includes(cleanEventName(a))}
function usableActual(v){const s=String(v??'').trim().toUpperCase();return !!s&&!['—','-','PENDING','N/A','NA','NULL','UNDEFINED'].includes(s)}
function minutesAfterScheduled(e,now=Date.now()){const t=new Date(e.date).getTime();return Number.isFinite(t)?(now-t)/60000:-Infinity}
function reconcileScheduledFallback(events){
 const out=[...events],now=Date.now();
 for(const s of TODAY_FALLBACK_EVENTS){
  // The hardcoded October fallback is historical archive data, not a live schedule.
  // Never inject it into a later week's live calendar.
  if(!inCurrentSkopjeWeek(s.date,now))continue;
  const elapsed=minutesAfterScheduled(s,now);
  if(elapsed<0)continue;
  let best=-1;
  for(let i=0;i<out.length;i++){
   const e=out[i];
   if(e.currency!==s.currency||localDate(e.date)!==localDate(s.date))continue;
   if(fuzzyEventMatch(e.event,s.event)){best=i;break}
   const dt=Math.abs(new Date(e.date).getTime()-new Date(s.date).getTime())/60000;
   if(dt<=20&&eventTokens(e.event).some(t=>eventTokens(s.event).includes(t))){best=i;break}
  }
  if(best>=0){
   const e=out[best];
   if(!usableActual(e.actual)&&usableActual(s.actual))out[best]={...e,actual:s.actual,previous:usableActual(e.previous)?e.previous:s.previous,forecast:usableActual(e.forecast)?e.forecast:s.forecast,lastUpdate:null,verificationStatus:'manual-archive',source:(e.source||'provider')+' + TradingLab timed fallback'};
  }else out.push({...s,lastUpdate:null,verificationStatus:'manual-archive',source:'TradingLab timed schedule fallback'});
 }
 return out;
}

function applyVerifiedOverrides(events){
  const out=[...events];
  const activeDates=new Set(out.map(e=>localDate(e.date)).filter(Boolean));
  const impRank={LOW:1,MED:2,HIGH:3,EXTREME:4,'VERY HIGH':4};
  const betterImportance=(a,b)=>{
    const A=String(a||'').toUpperCase(),B=String(b||'').toUpperCase();
    return (impRank[B]||0)>(impRank[A]||0)?B:(A||B);
  };
  for(const o of VERIFIED_OVERRIDES){
    let matched=false;
    for(let i=0;i<out.length;i++){
      const e=out[i];
      if(e.currency!==o.currency||localDate(e.date)!==o.date)continue;
      if(!o.match.test(String(e.event||'')))continue;
      if(/y\/y/i.test(o.event)&&!/y\/y|YoY|year/i.test(String(e.event||'')))continue;
      const resolvedForecast=usableActual(o.forecast)?o.forecast:(usableActual(e.forecast)?e.forecast:'—');
      const z=o.label?{label:o.label,impact:o.impact||'Neutral'}:infer(o.event,o.actual,resolvedForecast);
      out[i]={...e,event:o.event||e.event,actual:o.actual,previous:usableActual(o.previous)?o.previous:e.previous,forecast:resolvedForecast,importance:betterImportance(e.importance,o.importance),label:z.label,impact:z.impact,lastUpdate:null,verificationStatus:'manual-archive',source:o.source};
      matched=true;
      break;
    }
    if(!matched&&activeDates.has(o.date)){
      out.push({
        date:o.date+'T'+o.time+':00+02:00',sourceDate:o.date+'T'+o.time+':00+02:00',timeZone:TARGET_TZ,
        country:o.currency,currency:o.currency,event:o.event,previous:o.previous,forecast:o.forecast,actual:o.actual,
        importance:o.importance,label:o.label||'Released',impact:o.impact||'Neutral',lastUpdate:null,verificationStatus:'manual-archive',source:o.source
      });
    }
  }
  return out.sort((a,b)=>new Date(a.date)-new Date(b.date));
}
const PRIMARY_ACTUALS = [{"date":"2026-10-05","currency":"USD","event":"ISM Services PMI","actual":"54.9index","source":"ISM","sourceUrl":"https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/services/september/","verifiedAt":"2026-10-07T19:07:11.879211+00:00","stage":"final"},{"date":"2026-10-07","currency":"USD","event":"Crude Oil Inventories","actual":"-3.2M","source":"EIA · week ending 2 October","sourceUrl":"https://www.eia.gov/petroleum/supply/weekly/","verifiedAt":"2026-10-07T19:23:39.382412+00:00","stage":"published"},{"date":"2026-10-06","currency":"EUR","event":"Retail Sales m/m","actual":"0.1%","source":"Eurostat · calendar and seasonally adjusted","sourceUrl":"https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/4-06102026-ap","verifiedAt":"2026-10-07T19:07:11.879211+00:00","stage":"first estimate"},{"date":"2026-10-07","currency":"EUR","event":"German Industrial Production m/m","actual":"2%","source":"Destatis","sourceUrl":"https://www.destatis.de/EN/Press/press_node_2.html","verifiedAt":"2026-10-07T19:23:39.382412+00:00","stage":"provisional"},{"date":"2026-10-07","currency":"EUR","event":"French Trade Balance","actual":"-6.1B","source":"French Customs · FAB/FAB","sourceUrl":"https://lekiosque.finances.gouv.fr/","verifiedAt":"2026-10-07T19:23:39.382412+00:00","stage":"published"},{"date":"2026-10-07","currency":"JPY","event":"Average Cash Earnings y/y","actual":"3.8%","source":"MHLW","sourceUrl":"https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2608p/dl/pdf2608p.pdf","verifiedAt":"2026-10-07T19:08:52.859481+00:00","stage":"preliminary"},{"date":"2026-10-07","currency":"JPY","event":"Real Wage Growth y/y","actual":"1.5%","source":"MHLW · CPI excluding imputed rent","sourceUrl":"https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2608p/dl/pdf2608p.pdf","verifiedAt":"2026-10-07T19:08:52.859481+00:00","stage":"preliminary"},{"date":"2026-10-06","currency":"CHF","event":"Unemployment rate · SA","actual":"3.1%","source":"SECO","sourceUrl":"https://www.seco.admin.ch/fr/newnsb/Cdju9-o8WGML","verifiedAt":"2026-10-07T19:07:11.879211+00:00","stage":"final"},{"date":"2026-10-07","currency":"SEK","event":"CPI y/y","actual":"1.1%","source":"Statistics Sweden","sourceUrl":"https://www.scb.se/en/finding-statistics/statistics-by-subject-area/prices-and-economic-trends/price-statistics/consumer-price-index-cpi/pong/statistical-news/cpi-flash-estimate-september-2026/","verifiedAt":"2026-10-07T19:07:11.879211+00:00","stage":"flash"},{"date":"2026-10-07","currency":"SEK","event":"CPIF y/y","actual":"1.5%","source":"Statistics Sweden","sourceUrl":"https://www.scb.se/en/finding-statistics/statistics-by-subject-area/prices-and-economic-trends/price-statistics/consumer-price-index-cpi/pong/statistical-news/cpi-flash-estimate-september-2026/","verifiedAt":"2026-10-07T19:07:11.879211+00:00","stage":"flash"},{"date":"2026-10-07","currency":"SEK","event":"Core CPIF excluding energy y/y","actual":"0.5%","source":"Statistics Sweden","sourceUrl":"https://www.scb.se/en/finding-statistics/statistics-by-subject-area/prices-and-economic-trends/price-statistics/consumer-price-index-cpi/pong/statistical-news/cpi-flash-estimate-september-2026/","verifiedAt":"2026-10-07T19:07:11.879211+00:00","stage":"flash"},{"date":"2026-12-21","currency":"AUD","event":"Private Sector Credit m/m","actual":"0.6%","previous":"0.5%","source":"Reserve Bank of Australia · Financial Aggregates November 2026","sourceUrl":"https://www.rba.gov.au/statistics/frequency/fin-agg/2026/fin-agg-1126.html","verifiedAt":"2026-12-21T01:36:15.000Z","stage":"published"},{"date":"2026-12-21","currency":"NZD","event":"Credit Card Spending y/y","actual":"1.8%","previous":"4.9%","source":"Reserve Bank of New Zealand · Credit Card Spending (C13)","sourceUrl":"https://www.rbnz.govt.nz/en/statistics/series/lending-and-monetary/credit-card-spending","sourceUpdatedAt":"2026-12-21T00:00:00Z","verifiedAt":"2026-12-21T03:36:15Z","stage":"published"}];
function applyPrimaryActuals(events){
 const out=[...events];
 const schedule={
  'JPY|Average Cash Earnings y/y':'01:30',
  'EUR|German Industrial Production m/m':'08:00',
  'EUR|French Trade Balance':'08:45',
  'USD|Crude Oil Inventories':'16:30',
  'AUD|Private Sector Credit m/m':'01:30',
  'NZD|Credit Card Spending y/y':'03:00'
 };
 for(const o of PRIMARY_ACTUALS){
  const time=schedule[o.currency+'|'+o.event];
  if(!time||!inCurrentSkopjeWeek(o.date))continue;
  if(out.some(e=>e.currency===o.currency&&localDate(e.date)===o.date&&cleanEventName(e.event)===cleanEventName(o.event)))continue;
  out.push({date:skopjeScheduledIso(o.date,time),currency:o.currency,country:o.currency,event:o.event,actual:'—',forecast:'—',previous:'—',importance:'MED',scheduledTimeSource:'Observed ForexFactory schedule / official release date',releaseTimeVerified:false});
 }
 return out.map(e=>{
  const o=PRIMARY_ACTUALS.find(x=>x.currency===e.currency&&x.date===localDate(e.date)&&cleanEventName(x.event)===cleanEventName(e.event));
  if(!o)return e;
  return {...e,event:o.event,actual:o.actual,previous:o.previous??e.previous,forecast:o.forecast??e.forecast,source:o.source,sourceUrl:o.sourceUrl,verificationStatus:'verified-primary',actualVerifiedAt:o.verifiedAt,sourceUpdatedAt:o.sourceUpdatedAt||o.verifiedAt,lastUpdate:o.sourceUpdatedAt||o.verifiedAt,releaseTimeVerified:false,forecastVerificationStatus:'provider-unverified',label:'Verified actual',impact:'Neutral',stage:o.stage};
 });
}

const OFFICIAL_SCHEDULES_2026=[
// Times are Europe/Skopje local time; TBA is retained when the issuer does not publish a time.
 {date:'2026-12-22',time:'01:30',currency:'AUD',event:'RBA Meeting Minutes',importance:'HIGH',source:'Reserve Bank of Australia',sourceUrl:'https://www.rba.gov.au/coming-up/',timeVerified:true},
 {date:'2026-12-22',time:'08:00',currency:'GBP',event:'UK GDP quarterly national accounts Q3 2026',importance:'HIGH',source:'Office for National Statistics',sourceUrl:'https://www.ons.gov.uk/releases/gdpquarterlynationalaccountsukjulytoseptember2026',timeVerified:true},
 {date:'2026-12-23',time:'00:50',currency:'JPY',event:'BoJ Monetary Policy Meeting Minutes',importance:'HIGH',source:'Bank of Japan',sourceUrl:'https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm',timeVerified:true},
 {date:'2026-12-23',time:'14:30',currency:'USD',event:'US GDP Third Estimate q/q',importance:'HIGH',source:'U.S. Bureau of Economic Analysis',sourceUrl:'https://www.bea.gov/news/schedule/full',timeVerified:true},
 {date:'2026-12-23',time:'14:30',currency:'USD',event:'US Personal Income and Outlays',importance:'HIGH',source:'U.S. Bureau of Economic Analysis',sourceUrl:'https://www.bea.gov/news/schedule/full',timeVerified:true},
 {date:'2026-12-23',time:'14:30',currency:'USD',event:'US Core PCE Price Index m/m',importance:'HIGH',source:'U.S. Bureau of Economic Analysis',sourceUrl:'https://www.bea.gov/news/schedule/full',timeVerified:true},
 {date:'2026-12-23',time:'TBA',currency:'CAD',event:'Canada GDP by Industry m/m',importance:'HIGH',source:'Statistics Canada',sourceUrl:'https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130b-eng.htm',timeVerified:false},
 {date:'2026-12-23',time:'19:30',currency:'CAD',event:'BoC Summary of Deliberations',importance:'HIGH',source:'Bank of Canada',sourceUrl:'https://www.bankofcanada.ca/2026/12/release-bank-canada-summary-deliberations-2026-12-23/',timeVerified:true},
 {date:'2026-12-25',time:'00:30',currency:'JPY',event:'Tokyo Core CPI y/y',importance:'HIGH',source:'Statistics Bureau of Japan · e-Stat',sourceUrl:'https://www.e-stat.go.jp/release-calendar?endDay=31&endMonth=12&endYear=2028&startDay=1&startMonth=8&startYear=2026',timeVerified:true},
 {date:'2026-12-25',time:'00:30',currency:'JPY',event:'Japan Unemployment Rate',importance:'MED',source:'Statistics Bureau of Japan · e-Stat',sourceUrl:'https://www.e-stat.go.jp/release-calendar?endDay=31&endMonth=12&endYear=2028&startDay=1&startMonth=8&startYear=2026',timeVerified:true}
];
function applyOfficialScheduleOverrides(events){
 const out=[...events],verifiedAt='2026-12-21T07:36:17Z',now=Date.now();
 for(const item of OFFICIAL_SCHEDULES_2026){
  if(!inCurrentSkopjeWeek(item.date,now))continue;
  const isTba=item.time==='TBA';
  const scheduledDate=skopjeScheduledIso(item.date,isTba?'00:00':item.time);
  const idx=out.findIndex(e=>e.currency===item.currency&&localDate(e.date)===item.date&&fuzzyEventMatch(e.event,item.event));
  const patch={
   event:item.event,importance:item.importance,source:item.source,sourceUrl:item.sourceUrl,
   scheduleVerificationStatus:'verified-official-schedule',scheduleVerifiedAt:verifiedAt,
   releaseTimeVerified:item.timeVerified,scheduledTimeSource:'Official issuer release schedule',
   time:isTba?'TBA':item.time
  };
  if(idx>=0){
   const existing=out[idx];
   out[idx]={...existing,...patch,date:scheduledDate,sourceDate:scheduledDate,
    actual:existing.actual??'—',forecast:existing.forecast??'—',previous:existing.previous??'—'};
  }else{
   out.push({date:scheduledDate,sourceDate:scheduledDate,timeZone:TARGET_TZ,
    country:item.currency,currency:item.currency,event:item.event,previous:'—',forecast:'—',actual:'—',
    importance:item.importance,label:'Scheduled',impact:'Neutral',source:item.source,sourceUrl:item.sourceUrl,
    scheduleVerificationStatus:'verified-official-schedule',scheduleVerifiedAt:verifiedAt,
    releaseTimeVerified:item.timeVerified,scheduledTimeSource:'Official issuer release schedule'});
  }
 }
 return out.sort((a,b)=>new Date(a.date)-new Date(b.date));
}

function skopjeWeekday(){
  return new Intl.DateTimeFormat('en-US',{timeZone:TARGET_TZ,weekday:'short'}).format(new Date());
}

async function sleep(ms){return new Promise(resolve=>setTimeout(resolve,ms));}

async function fetchJsonWithRetry(url){
  let lastError=new Error('Calendar provider unavailable');
  for(let i=0;i<RETRY_DELAYS.length;i++){
    if(RETRY_DELAYS[i])await sleep(RETRY_DELAYS[i]);
    try{
      const r=await fetch(url,{
        headers:{Accept:'application/json','Cache-Control':'no-cache','User-Agent':'TradingLabMacroTerminal/5.2'},
        cache:'no-store',signal:AbortSignal.timeout(5000)
      });
      if(!r.ok)throw new Error(`ForexFactory ${r.status}`);
      const raw=await r.json();
      if(!Array.isArray(raw)||!raw.length)throw new Error('ForexFactory empty response');
      return raw;
    }catch(e){lastError=e;}
  }
  throw lastError;
}

async function fetchCalendarAny(urls){
  let lastError=new Error('Calendar provider unavailable');
  for(const url of urls){
    try{return await fetchCalendar(url);}
    catch(e){lastError=e;}
  }
  throw lastError;
}

function eventState(event,now=Date.now()){
  const ts=Date.parse(event.date||event.sourceDate||'');
  const hasActual=event.actual!=null&&!['','—','-','null','undefined'].includes(String(event.actual).trim());
  if(hasActual)return 'released';
  if(!Number.isFinite(ts))return 'scheduled';
  const diff=now-ts;
  if(diff<0)return 'scheduled';
  if(diff<=5*60*1000)return 'checking';
  // Speeches and press conferences do not publish a numeric Actual; keep them unconfirmed,
  // rather than falsely flagging an overdue economic release or claiming publication.
  if(event.time==='TBA'||event.releaseTimeVerified===false)return diff<0?'scheduled':'awaiting-confirmation';
  if(/\\b(?:speaks?|speech|remarks|press conference|testimony|hearing|meeting minutes|summary of deliberations|monetary policy accounts)\\b/i.test(String(event.event||'')))return 'awaiting-confirmation';
  return 'overdue';
}

function mergeProviderEvents(...groups){
  const map=new Map();
  for(const group of groups){
    for(const e of group||[]){
      const key=[String(e.date||'').slice(0,16),e.currency,String(e.event||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()].join('|');
      const prev=map.get(key);
      if(!prev||eventState(e)==='released'||eventState(prev)!=='released')map.set(key,e);
    }
  }
  return [...map.values()].map(e=>({...e,releaseState:eventState(e),checkedAt:new Date().toISOString()}))
    .sort((a,b)=>String(a.date).localeCompare(String(b.date)));
}

async function fetchCalendar(url){
  const raw=await fetchJsonWithRetry(url);
  const events=(Array.isArray(raw)?raw:[]).map(x=>{
    const currency=String(x.country||x.currency||'').toUpperCase();
    const imp=importance(x.impact||x.importance);
    if(!G10.has(currency)||!imp)return null;
    const actual=x.actual??'—';
    const forecast=x.forecast??'—';
    const eventName=x.title||x.event||'';
    const date=toPrilepIso(x.date||'');
    const uedaTimeTba=currency==='JPY'&&/BOJ Gov Ueda Speaks/i.test(eventName)&&localDate(date)==='2026-12-24';
    const z=infer(eventName,actual,forecast);
    return{
      date,sourceDate:x.date||'',timeZone:TARGET_TZ,
      time:uedaTimeTba?'TBA':undefined,releaseTimeVerified:uedaTimeTba?false:null,
      country:currency,currency,event:eventName,previous:x.previous||'—',
      forecast:forecast??'—',actual:actual??'—',importance:imp,label:z.label,impact:z.impact,
      lastUpdate:null,source:'ForexFactory'
    };
  }).filter(Boolean);
  return applyOfficialScheduleOverrides(applyPrimaryActuals(reconcileScheduledFallback(applyVerifiedOverrides(events))));
}

export default async function handler(req,res){
 const {COUNTRIES,fetchEconomicCalendar}=await import('../lib/economic-provider.mjs');
  res.setHeader('Cache-Control','no-store, max-age=0');
  const checkedAt=new Date().toISOString();
  try{
    if(process.env.TRADING_ECONOMICS_KEY){
      const from=new Date(Date.now()-7*86400000).toISOString().slice(0,10),to=new Date(Date.now()+14*86400000).toISOString().slice(0,10);
      try{
        const records=await fetchEconomicCalendar(Object.values(COUNTRIES),from,to,process.env.TRADING_ECONOMICS_KEY);
        const reverse=Object.fromEntries(Object.entries(COUNTRIES).map(([a,b])=>[b,a]));
        const events=records.map(x=>{const z=infer(x.event,x.rawActual,x.rawForecast);return {...x,date:x.releaseDate,currency:reverse[x.country],actual:x.rawActual??'—',forecast:x.rawForecast??'—',previous:x.rawPrevious??'—',lastUpdate:x.sourceUpdatedAt,importance:x.importance===3?'HIGH':x.importance===2?'MED':'LOW',...z,verificationStatus:'provider'};}).filter(x=>x.currency);
        return res.status(200).json({mode:'live',provider:'Trading Economics',events:mergeProviderEvents(events),checkedAt,updatedAt:checkedAt});
      }catch{}
    }
    const [thisWeek,nextWeek]=await Promise.allSettled([
      fetchCalendarAny(FF_THIS_WEEK),
      fetchCalendarAny(FF_NEXT_WEEK)
    ]);
    const groups=[];
    if(thisWeek.status==='fulfilled')groups.push(thisWeek.value);
    if(nextWeek.status==='fulfilled')groups.push(nextWeek.value);
    if(!groups.length)throw new Error('All calendar providers unavailable');
    const events=mergeProviderEvents(...groups);
    const overdue=events.filter(e=>e.releaseState==='overdue').length;
    const checking=events.filter(e=>e.releaseState==='checking').length;
    return res.status(200).json({
      mode:'live',
      provider:'ForexFactory this-week + next-week exports + verified source overrides',
      timeZone:TARGET_TZ,
      events,
      checkedAt,
      updatedAt:null,
      overdue,
      checking,
      refreshHintMs:15000,
      notice:'TradingLab checks both weekly feeds on every request. After scheduled time, missing Actual changes from SCHEDULED to CHECKING LIVE and then OVERDUE until the provider publishes or a verified override resolves it.'
    });
  }catch(e){
    const fallback=TODAY_FALLBACK_EVENTS.filter(s=>inCurrentSkopjeWeek(s.date));
    const events=mergeProviderEvents(applyPrimaryActuals(reconcileScheduledFallback(applyVerifiedOverrides(fallback))));
    return res.status(200).json({
      mode:'schedule-fallback',
      provider:'TradingLab schedule fallback + verified overrides',
      timeZone:TARGET_TZ,
      events,
      checkedAt,
      updatedAt:null,
      overdue:events.filter(e=>e.releaseState==='overdue').length,
      refreshHintMs:60000,
      notice:`Live provider unavailable: ${String(e?.message||e)}`
    });
  }
}
