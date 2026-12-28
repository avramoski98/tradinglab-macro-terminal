
// Source-confirmed releases, added without inventing market consensus.
const VERIFIED_AT='2026-12-28T14:36:00Z';
const VERIFIED=[

// 25 Dec 2026 · Japan Tokyo CPI and November labour releases.
// Official Statistics Bureau result pages are now published for Tokyo CPI and the
// November Labour Force Survey. Actuals below are primary-verified; survey forecasts
// remain separately secondary-verified where sourced from market polls.
{
 day:'2026-12-25',time:'00:30',dateOverride:'2026-12-25T00:30:00+01:00',ccy:'JPY',
 match:/^Tokyo Core CPI.*$/i,
 event:'Tokyo Core CPI y/y · Dec 2026',
 actual:'3.1%',previous:'2.8%',forecast:'3.2%',importance:'HIGH',
 label:'MISS · RELEASED · STATISTICS BUREAU PRIMARY · TOKYO CORE CPI 3.1% VS 3.2% REUTERS MEDIAN',
 source:'Statistics Bureau of Japan official December 2026 Tokyo-ku mid-month preliminary CPI PDF, published 25 Dec 2026 at 08:30 JST: core CPI excluding fresh food rose 3.1% y/y versus 2.8% in November; headline CPI was 3.1% and CPI excluding fresh food and energy was 2.6%. Actual is primary-verified. Reuters/FinancialJuice market median of 3.2% is retained as secondary-verified forecast evidence; Mace News separately reported a 3.1% median, so 3.2% is not treated as universal consensus.',
 url:'https://www.stat.go.jp/data/cpi/sokuhou/tsuki/pdf/kubu.pdf',
 timeSourceUrl:'https://www.stat.go.jp/data/cpi/sokuhou/tsuki/index-t.html',
 status:'verified-primary',numericActualVerified:true,
 forecastVerificationStatus:'verified-secondary',
 forecastSourceUrl:'https://www.reuters.com/markets/asia/core-inflation-japans-capital-accelerates-cements-case-more-boj-hikes-2026-12-24/',
 sourcePublishedAt:'2026-12-24T23:30:00Z',releaseTimeVerified:true,timeLabel:'08:30 JST',
 verifiedAt:'2026-12-25T00:05:47Z',force:true
},
{
 day:'2026-12-25',time:'00:30',dateOverride:'2026-12-25T00:30:00+01:00',ccy:'JPY',
 match:/^Japan Unemployment Rate(?: ·.*)?$/i,
 event:'Japan Unemployment Rate · Nov 2026',
 actual:'2.5%',previous:'2.4%',forecast:'2.4%',importance:'HIGH',
 label:'RELEASED · STATISTICS BUREAU PRIMARY · UNEMPLOYMENT 2.5%',
 source:'Statistics Bureau of Japan official Labour Force Survey, November 2026, published 25 Dec 2026 at 08:30 JST. Seasonally adjusted unemployment was 2.5%, up 0.1 percentage point from October 2.4%; employment was 68.78 million (+160K y/y) and unemployed persons 1.68 million (-30K y/y). Actual is primary-verified from the official result page and PDF. The 2.4% forecast remains secondary-verified from the Mace News pre-release poll.',
 url:'https://www.stat.go.jp/data/roudou/sokuhou/tsuki/index.html',
 timeSourceUrl:'https://www.e-stat.go.jp/release-calendar/detail/00200531/202612250830',
 status:'verified-primary',numericActualVerified:true,
 forecastVerificationStatus:'verified-secondary',
 forecastSourceUrl:'https://macenews.com/japan-data-preview-forecasters-see-another-steady-employment-reading/',
 sourcePublishedAt:'2026-12-24T23:30:00Z',releaseTimeVerified:true,timeLabel:'08:30 JST',
 verifiedAt:'2026-12-25T00:05:47Z',force:true
},
{
 day:'2026-12-25',time:'00:30',dateOverride:'2026-12-25T00:30:00+01:00',ccy:'JPY',
 match:/^(?:Japan )?Employment Change.*$/i,
 event:'Japan Employment Change y/y · Nov 2026',
 actual:'+160K y/y',previous:'+350K y/y',forecast:'—',importance:'MED',
 label:'RELEASED · STATISTICS BUREAU PRIMARY · EMPLOYMENT +160K Y/Y',
 source:'Statistics Bureau of Japan official November 2026 Labour Force Survey, published 25 Dec 2026 at 08:30 JST: employed persons totaled 68.78 million, 160,000 more than a year earlier; October employment had been 69.00 million and +350,000 y/y. The November actual is primary-verified; no market consensus is asserted.',
 url:'https://www.stat.go.jp/data/roudou/sokuhou/tsuki/pdf/gaiyou.pdf',
 timeSourceUrl:'https://www.stat.go.jp/data/roudou/sokuhou/tsuki/index.html',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-24T23:30:00Z',releaseTimeVerified:true,timeLabel:'08:30 JST',
 verifiedAt:'2026-12-25T00:05:47Z',force:true
},
{
 day:'2026-12-25',time:'00:30',dateOverride:'2026-12-25T00:30:00+01:00',ccy:'JPY',
 match:/^Japan Jobs\/Applicants Ratio(?: ·.*)?$/i,
 event:'Japan Jobs/Applicants Ratio · Nov 2026',
 actual:'1.20',previous:'1.19',forecast:'1.19',importance:'MED',
 label:'BEAT · RELEASED · MHLW PRIMARY · EFFECTIVE JOBS/APPLICANTS RATIO 1.20 VS 1.19 SECONDARY FORECAST',
 source:'Ministry of Health, Labour and Welfare official General Employment Referrals for November 2026, published 25 Dec 2026 at 08:30 JST. The seasonally adjusted active job openings-to-applicants ratio was 1.20, up 0.01 from October. The separate new job openings-to-applicants ratio was 2.16, up 0.07; it is not substituted for the active ratio. Actual is primary-verified from the official MHLW release. The 1.19 forecast remains secondary-verified from the FinancialJuice pre-release item.',
 url:'https://www.mhlw.go.jp/stf/newpage_78177.html',
 timeSourceUrl:'https://www.e-stat.go.jp/release-calendar/detail/00450222/202612250830',
 status:'verified-primary',numericActualVerified:true,
 forecastVerificationStatus:'verified-secondary',
 forecastSourceUrl:'https://www.financialjuice.com/News/9907741/Japanese-JobsApplicants-Ratio-Actual-12-Forecast-119-Previous-119.aspx?xy=rss',
 sourcePublishedAt:'2026-12-24T23:30:00Z',releaseTimeVerified:true,timeLabel:'08:30 JST',
 verifiedAt:'2026-12-25T00:36:16Z',force:true
},


{
 day:'2026-12-25',time:'06:00',dateOverride:'2026-12-25T06:00:00+01:00',ccy:'JPY',
 match:/^Housing Starts y\/y(?: ·.*)?$/i,
 event:'Housing Starts y/y · Nov 2026',
 actual:'4.9%',previous:'-10.0%',forecast:'—',importance:'LOW',
 label:'RELEASED · MLIT PRIMARY · JAPAN HOUSING STARTS +4.9% Y/Y',
 source:'Japan Ministry of Land, Infrastructure, Transport and Tourism (MLIT), Building Starts Statistics Report for November 2026, published 25 Dec 2026: new housing starts were 62,434 units, up 4.9% y/y; the seasonally adjusted annualized rate was 751K, up 5.1% m/m. October y/y was -10.0%. The numeric Actual is primary-verified from the official report; no market-consensus forecast is asserted.',
 url:'https://www.mlit.go.jp/report/press/content/kencha811.pdf',
 timeSourceUrl:'https://www.e-stat.go.jp/release-calendar',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-25T05:00:00Z',releaseTimeVerified:true,timeLabel:'14:00 JST',
 verifiedAt:'2026-12-25T06:36:15Z',force:true
},

{
 day:'2026-12-24',time:'00:00',dateOverride:'2026-12-24T00:00:00+01:00',ccy:'JPY',
 match:/^Speech by Governor UEDA at the Meeting of Councillors of Keidanren(?: ·.*)?$/i,
 event:'Speech by Governor UEDA at the Meeting of Councillors of Keidanren',
 actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
 label:'PUBLISHED · BANK OF JAPAN PRIMARY · UEDA SPEECH',
 source:'Bank of Japan official Japanese speech PDF, “AI and the Japanese Economy,” dated 24 Dec 2026, corresponding to the scheduled Keidanren address. The official PDF confirms publication on 24 Dec; the exact speech/publication time is not independently verified.',
 url:'https://www.boj.or.jp/about/press/koen_2026/data/ko261224a1.pdf',
 status:'verified-primary',sourcePublishedAt:'2026-12-24',releaseTimeVerified:false,
 timeLabel:'TBA · publication date verified',numericActualVerified:false,
 verifiedAt:'2026-12-24T04:48:00Z',force:true
},
// 24 Dec 2026 · ESRI October CI revision published at the official 14:00 JST slot.
{
 day:'2026-12-24',time:'06:00',dateOverride:'2026-12-24T06:00:00+01:00',ccy:'JPY',
 match:/^(?:Leading Indicators|Indexes of Business Conditions · Oct 2026 revision)$/i,
 event:'Indexes of Business Conditions · Oct 2026 revision',
 actual:'Leading 117.1 · Coincident 118.8 · Lagging 113.1',
 previous:'—',forecast:'—',importance:'LOW',
 label:'RELEASED · ESRI PRIMARY · OCTOBER CI REVISION',
 source:'Cabinet Office Economic and Social Research Institute, October 2026 Indexes of Business Conditions revision, published 24 Dec 2026 at 14:00 JST. Leading index 117.1 (preliminary 117.3), coincident 118.8 (119.2), lagging 113.1 (112.0); the official coincident-index trend assessment remains improving. Multi-metric publication; no single consensus is asserted.',
 url:'https://www.esri.cao.go.jp/jp/stat/di/202610rsummary.pdf',
 status:'verified-primary',numericActualVerified:false,
 sourcePublishedAt:'2026-12-24T05:00:00Z',releaseTimeVerified:true,timeLabel:'14:00 JST',
 verifiedAt:'2026-12-24T05:07:27Z',force:true
},
// 24 Dec 2026 · CBS second estimate for Q3 GDP, published at 06:30 CET.
{
 day:'2026-12-24',time:'06:30',dateOverride:'2026-12-24T06:30:00+01:00',ccy:'EUR',
 match:/^(?:Dutch GDP QoQ Final SA|Dutch GDP q\/q Final SA|Netherlands GDP Second Estimate q\/q · Q3 2026)$/i,
 event:'Dutch GDP Second Estimate q/q · Q3 2026',
 actual:'+0.7% q/q · +2.2% y/y · Jobs +21K',
 previous:'+0.6% q/q · +2.1% y/y · Jobs +14K (first estimate)',
 forecast:'—',importance:'MED',
 label:'RELEASED · CBS PRIMARY · Q3 GDP REVISED TO +0.7%',
 source:'Statistics Netherlands (CBS) second estimate, published 24 Dec 2026 at 06:30 CET: Q3 real GDP +0.7% q/q (up from first estimate +0.6%), +2.2% y/y (up from +2.1%); total jobs +21K q/q versus first estimate +14K. No consensus asserted.',
 url:'https://www.cbs.nl/en-gb/news/2026/52/the-netherlands-economy-grew-by-0-7-percent-in-q3-2026',
 status:'verified-primary',sourcePublishedAt:'2026-12-24T05:30:00Z',
 releaseTimeVerified:true,timeLabel:'06:30 CET',numericActualVerified:true,
 verifiedAt:'2026-12-24T05:34:00Z',force:true
},
// 23 Dec 2026: primary BEA/EIA releases and secondary UBS-CFA survey evidence.
// These reconcile provider rows that otherwise remain overdue/awaiting after publication.
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^Final GDP Price Index q.q(?: ·.*)?$/i,
 event:'Final GDP Price Index q/q · Q3 2026 (third estimate)',
 actual:'+2.1%',previous:'+1.9%',forecast:'—',importance:'HIGH',
 label:'RELEASED · BEA PRIMARY · GDP PRICE INDEX +2.1%',
 source:'U.S. BEA GDP Price Index page, current release 23 Dec 2026: Q3 2026 third estimate +2.1% q/q; the second estimate was +1.9%. Q2 2026 was +6.1%. No consensus asserted.',
 url:'https://www.bea.gov/data/prices-inflation/gdp-price-index',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',
 verifiedAt:'2026-12-24T02:43:00Z',force:true
},
{
 day:'2026-12-23',time:'16:30',dateOverride:'2026-12-23T16:30:00+01:00',ccy:'USD',
 match:/^(?:EIA )?Crude Oil Inventories(?: ·.*)?$/i,
 event:'Crude Oil Inventories · EIA week ending 18 Dec 2026',
 actual:'+0.827M',forecast:'—',importance:'HIGH',
 label:'RELEASED · EIA PRIMARY · CRUDE INVENTORIES +827K',
 source:'U.S. EIA Weekly Petroleum Status Report for the week ending 18 Dec 2026, released 23 Dec 2026 at 10:30 ET: commercial crude oil stock change +827 thousand barrels; stocks 423,309 thousand barrels versus 422,481 thousand prior week. The official change field is authoritative; no consensus asserted.',
 url:'https://ir.eia.gov/wpsr/psw00.csv',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T15:30:00Z',releaseTimeVerified:true,timeLabel:'16:30',
 verifiedAt:'2026-12-24T02:43:00Z',force:true
},
{
 day:'2026-12-23',time:'18:00',dateOverride:'2026-12-23T18:00:00+01:00',ccy:'USD',
 match:/^(?:EIA )?Natural Gas Storage(?: ·.*)?$/i,
 event:'Natural Gas Storage · EIA week ending 18 Dec 2026',
 actual:'-101B',previous:'-55B',forecast:'—',importance:'HIGH',
 label:'RELEASED · EIA PRIMARY · NATURAL GAS WITHDRAWAL -101 BCF',
 source:'U.S. EIA Weekly Natural Gas Storage Report for the week ending 18 Dec 2026, released 23 Dec 2026 at 12:00 ET after holiday rescheduling: working gas 3,655 Bcf versus 3,756 Bcf the prior week, a 101 Bcf withdrawal; 227 Bcf above the five-year average of 3,428 Bcf. No consensus asserted.',
 url:'https://ir.eia.gov/ngs/wngsr.json',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T17:00:00Z',releaseTimeVerified:true,timeLabel:'18:00',
 verifiedAt:'2026-12-24T02:43:00Z',force:true
},
{
 day:'2026-12-23',time:'10:00',dateOverride:'2026-12-23T10:00:00+01:00',ccy:'CHF',
 match:/^UBS Economic Expectations(?: ·.*)?$/i,
 event:'UBS Economic Expectations · Dec 2026 (UBS-CFA survey)',
 actual:'9.8',previous:'2.3',forecast:'—',importance:'MED',
 label:'RELEASED · UBS-CFA SURVEY · 9.8 · SECONDARY VERIFIED',
 source:'UBS-CFA Society Switzerland December 2026 survey: index 9.8 versus 2.3 in November. AWP/Cash.ch reported the result on 23 Dec and Keystone-SDA independently corroborated it. The issuer release time is not independently verified; no consensus asserted.',
 url:'https://www.cash.ch/news/konjunkturerwartungen-hellen-sich-auf-994673',
 status:'verified-secondary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T09:30:00Z',releaseTimeVerified:false,timeLabel:'10:00 · provider time',
 verifiedAt:'2026-12-24T02:43:00Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'CAD',
 match:/^(?:GDP by Industry m\/m|GDP m\/m)(?: ·.*)?$/i,event:'GDP by Industry m/m · Oct 2026',actual:'+0.2%',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · STATISTICS CANADA PRIMARY · GDP +0.2% M/M',
 source:'Statistics Canada The Daily, Gross domestic product by industry, October 2026, released 23 Dec 2026 at 08:30 ET: real GDP by industry increased 0.2% m/m. Goods-producing industries rose 1.2%; services-producing industries declined 0.2%.',
 url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261223/dq261223a-eng.htm',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T14:36:16Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'CAD',
 match:/^(?:Canada )?Payroll Employment(?:, Earnings and Hours)?(?: ·.*)?$|^Employment Change(?: ·.*)?$/i,event:'Canada Payroll Employment, Earnings and Hours · Oct 2026',actual:'+14.4K (+0.1%)',previous:'+22.0K (+0.1%)',forecast:'—',importance:'MED',
 label:'RELEASED · STATISTICS CANADA PRIMARY · PAYROLL +14.4K',
 source:'Statistics Canada The Daily, Payroll employment, earnings and hours, and job vacancies, October 2026, released 23 Dec 2026 at 08:30 ET: payroll employment increased 14,400 (+0.1%) after +22,000 (+0.1%) in September; average weekly earnings rose 3.8% y/y to $1,359.63; job vacancies were 515,300.',
 url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261223/dq261223b-eng.htm',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T14:36:16Z',force:true
},

{
 day:'2026-12-23',time:'16:00',dateOverride:'2026-12-23T16:00:00+01:00',ccy:'USD',
 match:/^(?:New Home Sales|New Residential Sales|New Single-Family Houses Sold)(?: ·.*)?$/i,
 event:'New Home Sales · Nov 2026',actual:'562K',previous:'632K',forecast:'—',importance:'HIGH',
 label:'RELEASED · CENSUS/HUD PRIMARY · 562K',
 source:'U.S. Census Bureau and HUD official release, 23 Dec 2026: November new-home sales were 562,000 SAAR, 11.1% below October 632,000; inventory 471,000, supply 10.1 months, median price $411,800. No consensus asserted.',
 url:'https://www.census.gov/construction/nrs/current/index.html',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T15:00:00Z',releaseTimeVerified:true,timeLabel:'16:00',verifiedAt:'2026-12-23T15:42:00Z',force:true
},

{
 day:'2026-12-23',time:'19:30',dateOverride:'2026-12-23T19:30:00+01:00',ccy:'CAD',
 match:/^(?:BOC )?Summary of Deliberations$/i,event:'Summary of Deliberations',actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
 label:'PUBLISHED · BANK OF CANADA PRIMARY · SUMMARY AVAILABLE',
 source:'Bank of Canada official Summary of Governing Council deliberations, published 23 Dec 2026. The document records the Governing Council discussion leading to the 9 Dec policy decision. The scheduled publication time was 13:30 ET; no numeric Actual is applicable.',
 url:'https://www.bankofcanada.ca/2026/12/summary-of-governing-council-deliberations-fixed-announcement-date-of-december-9-2026/',
 status:'verified-primary',numericActualVerified:false,
 sourcePublishedAt:'2026-12-23T18:30:00Z',releaseTimeVerified:true,timeLabel:'19:30',verifiedAt:'2026-12-23T18:36:15Z',force:true
},

// 22 DEC 2026 · US CONSUMER CONFIDENCE · CONFERENCE BOARD PRIMARY ACTUAL; REUTERS CONSENSUS SECONDARY.
{day:'2026-12-22',time:'16:00',dateOverride:'2026-12-22T16:00:00+01:00',ccy:'USD',
 match:/^(?:CB Consumer Confidence|Conference Board Consumer Confidence|US Consumer Confidence)(?: ·.*)?$/i,
 event:'Conference Board Consumer Confidence · Dec 2026',
 actual:'92.2',previous:'102.4 revised',forecast:'102.0',importance:'HIGH',
 label:'RELEASED · CONFERENCE BOARD PRIMARY · 92.2',
 source:"The Conference Board official December 2026 press release, updated 22 Dec, confirms the Consumer Confidence Index fell 10.2 points to 92.2 from 102.4 in November. Reuters separately reported the 102.0 economist consensus; consensus remains secondary verified.",
 url:"https://www.conference-board.org/topics/consumer-confidence/",
 status:'verified-primary',numericActualVerified:true,forecastVerificationStatus:'verified-secondary',forecastSourceUrl:"https://www.reuters.com/markets/wealth/us-consumer-confidence-falls-december-amid-stock-market-selloff-2026-12-22/",
 sourcePublishedAt:'2026-12-22',releaseTimeVerified:true,timeLabel:'16:00',
 verifiedAt:'2026-12-22T17:36:16Z',force:true},

// 22 DEC 2026 · RICHMOND FED DECEMBER MANUFACTURING SURVEY · OFFICIAL PRIMARY ACTUAL.
{day:'2026-12-22',time:'16:00',dateOverride:'2026-12-22T16:00:00+01:00',ccy:'USD',
 match:/^(?:Richmond Manufacturing Index|Richmond Fed Manufacturing(?: Index| Survey)?)(?: ·.*)?$/i,
 event:'Richmond Fed Manufacturing Index · Dec 2026',
 actual:'4',previous:'3',forecast:'4',importance:'MED',
 label:'RELEASED · RICHMOND FED PRIMARY · COMPOSITE 4 FROM 3',
 source:"Federal Reserve Bank of Richmond official Fifth District Manufacturing Survey, 22 Dec 2026: composite manufacturing index rose to 4 from 3 in November; shipments increased to 7 from 2 and employment to 10 from 6, while new orders fell to -3 from 2. The Federal Reserve Bank of New York's December economic calendar lists the survey at 10:00 ET; Myfxbook's economic calendar lists a consensus of 4. Consensus is secondary verified.",
 url:"https://www.richmondfed.org/-/media/RichmondFedOrg/region_communities/regional_data_analysis/regional_economy/surveys_of_business_conditions/manufacturing/2026/pdf/mfg_12_22_26.pdf",
 status:'verified-primary',numericActualVerified:true,forecastVerificationStatus:'verified-secondary',forecastSourceUrl:'https://www.myfxbook.com/forex-economic-calendar/united-states/richmond-fed-manufacturing-index',
 sourcePublishedAt:'2026-12-22',releaseTimeVerified:true,timeLabel:'16:00',
 verifiedAt:'2026-12-22T15:36:16Z',force:true},

// 22 DEC 2026 · ADP NER PULSE · OFFICIAL PRIMARY RELEASE.
{day:'2026-12-22',time:'14:15',dateOverride:'2026-12-22T14:15:00+01:00',ccy:'USD',
 match:/^ADP Weekly Employment Change(?: ·.*)?$/i,
 event:'ADP Weekly Employment Change · NER Pulse · week ending 5 Dec 2026',
 actual:'4.75K',previous:'2.75K',forecast:'—',importance:'LOW',
 label:'RELEASED · ADP NER PULSE PRIMARY · 4.75K',
 source:'ADP Research NER Pulse, released 22 Dec 2026 at 08:15 ET: four-week moving average of weekly private-employment change was +4,750 for the four weeks ending 5 Dec; the prior four-week average for 28 Nov was +2,750. This is a preliminary high-frequency estimate, not the monthly ADP payroll report.',
 url:'https://mediacenter.adp.com/2026-12-22-ADP-National-Employment-Report-Preliminary-Estimate-for-December-5,-2026',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-22T13:15:00Z',releaseTimeVerified:true,timeLabel:'14:15',
 verifiedAt:'2026-12-22T20:52:00Z',force:true},

// 22 DEC 2026 · CANADA NEW HOUSING PRICE INDEX · STATISTICS CANADA PRIMARY RELEASE.
{day:'2026-12-22',time:'14:30',dateOverride:'2026-12-22T14:30:00+01:00',ccy:'CAD',
 match:/^NHPI m\/m(?: ·.*)?$/i,
 event:'NHPI m/m · Nov 2026',
 actual:'-0.2%',previous:'-0.2%',forecast:'—',importance:'LOW',
 label:'RELEASED · STATISTICS CANADA PRIMARY · -0.2% M/M',
 source:'Statistics Canada New Housing Price Index, November 2026, released 22 Dec 2026 at 08:30 ET: the Canada index fell 0.2% m/m. The October 2026 release also reported -0.2% m/m. No consensus is promoted because the calendar forecast is not independently verified.',
 url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261222/dq261222d-eng.htm',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-22T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',
 verifiedAt:'2026-12-22T20:52:00Z',force:true},

// 22 DEC 2026 · CANADA MANUFACTURING ADVANCE INDICATOR · STATISTICS CANADA PRIMARY.
{day:'2026-12-22',time:'14:30',dateOverride:'2026-12-22T14:30:00+01:00',ccy:'CAD',
 match:/^Monthly Survey of Manufacturing: Advance indicator(?: ·.*)?$/i,
 event:'Monthly Survey of Manufacturing: Advance indicator · Nov 2026',
 actual:'0.3%',previous:'2.3%',forecast:'—',importance:'MED',
 label:'RELEASED · STATISTICS CANADA PRIMARY · +0.3% M/M',
 source:'Statistics Canada Monthly Survey of Manufacturing: Advance indicator, November 2026, released 22 Dec 2026 at 08:30 ET: total manufacturing sales increased 0.3% m/m; the October advance indicator was +2.3%. The November estimate is preliminary and subject to revision.',
 url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261222/dq261222e-eng.htm',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-22T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',
 verifiedAt:'2026-12-22T21:30:37.077Z',force:true},

// 22 DEC 2026 · US STEEL IMPORTS · CENSUS BUREAU PRIMARY RELEASE.
{day:'2026-12-22',time:'16:00',dateOverride:'2026-12-22T16:00:00+01:00',ccy:'USD',
 match:/^Preliminary U\.S\. Imports for Consumption of Steel Products(?: ·.*)?$/i,
 event:'Preliminary U.S. Imports for Consumption of Steel Products · Nov 2026',
 actual:'2,002,423 tonnes',previous:'2,038,015 tonnes',forecast:'—',importance:'LOW',
 label:'RELEASED · CENSUS BUREAU PRIMARY · 2.00M TONNES',
 source:'U.S. Census Bureau Preliminary U.S. Imports for Consumption of Steel Products (FT900A), November 2026, released 22 Dec 2026 at 10:00 ET: preliminary imports were 2,002,423 metric tons valued at $2.114bn, compared with October final 2,038,015 metric tons valued at $2.092bn. No consensus is asserted.',
 url:'https://www.census.gov/foreign-trade/Press-Release/steel/steelp_2611.pdf',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-22T15:00:00Z',releaseTimeVerified:true,timeLabel:'16:00',
 verifiedAt:'2026-12-22T21:30:37.077Z',force:true},

// 22 DEC 2026 · CANADA REFINED PETROLEUM PRODUCTS · STATISTICS CANADA PRIMARY RELEASE.
{day:'2026-12-22',time:'TBA',dateOverride:'2026-12-22T00:00:00+01:00',ccy:'CAD',
 match:/^Refined petroleum products(?: ·.*)?$/i,
 event:'Refined petroleum products · Nov 2026',
 actual:'Published',previous:'—',forecast:'—',importance:'LOW',
 label:'RELEASED · STATISTICS CANADA PRIMARY · DATA AVAILABLE UPON REQUEST',
 source:'Statistics Canada Refined petroleum products, November 2026, released 22 Dec 2026: November production and inventories data are available upon request; October 2026 data were revised. No single public numeric Actual is asserted.',
 url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261222/dq261222g-eng.htm',
 status:'verified-primary',numericActualVerified:false,
 releaseTimeVerified:false,timeLabel:'TBA',
 verifiedAt:'2026-12-22T21:30:37.077Z',force:true},

// 18 DEC 2026 · CBI INDUSTRIAL TRENDS · OFFICIAL CBI PRIMARY RELEASE.
// The public article gives the publication date but does not verify an exact time.
{day:'2026-12-18',time:'00:00',dateOverride:'2026-12-18T00:00:00+01:00',ccy:'GBP',
 match:/^(?:CBI Industrial Trends Orders|CBI Monthly Industrial Trends Survey)(?: · Dec 2026)?$/i,
 event:'CBI Total Order Books · Dec 2026',
 actual:'-15',previous:'-12',forecast:'—',importance:'MED',
 label:'RELEASED · CBI PRIMARY · PUBLICATION DATE ONLY',
 source:'CBI official Industrial Trends Survey article is dated 18 Dec 2026 and reports December total order books balance -15, close to its long-run average of -14. The article gives a publication date but does not publish an exact release time, so no time is inferred. The prior official CBI survey on 19 Nov reported November total order books at -12. Numeric Actual is primary-verified from CBI. No forecast is asserted. Previous-month source: https://www.cbi.org.uk/media-centre/articles/manufacturing-output-rises-for-the-first-time-in-two-and-a-half-years-cbi-industrial-trends-survey/.',
 url:'https://www.cbi.org.uk/media-centre/articles/manufacturing-output-stabilises-as-selling-price-pressures-strengthen-cbi-industrial-trends-survey/',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-18',releaseTimeVerified:false,timeLabel:'Date only · exact time not published',
 verifiedAt:'2026-12-26T04:36:00Z',force:true},
// 21 DEC 2026 · CBI DISTRIBUTIVE TRADES · OFFICIAL CBI PRIMARY RELEASE.
{day:'2026-12-21',time:'11:00',dateOverride:'2026-12-21T12:00:00+01:00',ccy:'GBP',
 match:/^(?:CBI Realized Sales|CBI Distributive Trades(?: Survey)?)(?: · Dec 2026)?$/i,
 event:'CBI Distributive Trades Survey · Dec 2026',
 actual:'-16',previous:'9',forecast:'—',importance:'MED',
 label:'RELEASED · CBI PRIMARY · DEC 2026',
 source:'CBI official Distributive Trades Survey published 21 Dec 2026; weighted balance -16% from +9% in November. CBI schedule lists publication at 11:00 GMT (12:00 CET).',
 url:'https://www.cbi.org.uk/media-centre/articles/retail-downturn-resumes-in-december-cbi-distributive-trades-survey/',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-21T11:00:00Z',releaseTimeVerified:true,timeLabel:'12:00',
 verifiedAt:'2026-12-21T23:36:16Z',force:true},
// 21 DEC 2026 · DEUTSCHE BUNDESBANK DECEMBER MONTHLY REPORT · PRIMARY PUBLICATION VERIFIED.
 // Official Bundesbank calendar and publication page confirm release at 12:00 CET.
 // This is a qualitative report; no single numeric Actual or market consensus is fabricated.
 {day:'2026-12-21',time:'12:00',dateOverride:'2026-12-21T12:00:00+01:00',ccy:'EUR',
  match:/^German Buba Monthly Report$/i,
  event:'German Buba Monthly Report · Dec 2026',
  actual:'—',previous:'—',forecast:'—',importance:'MED',
  label:'RELEASED · BUNDESBANK PRIMARY · DECEMBER MONTHLY REPORT',
  source:'Deutsche Bundesbank official publication calendar and December 2026 Monthly Report page confirm publication on 21 Dec 2026 at 12:00 CET. Qualitative publication; no single numeric Actual or consensus.',
  url:'https://publikationen.bundesbank.de/publikationen-en/reports-studies/monthly-reports/monthly-report-december-2026-1017854',
  status:'verified-primary-publication',numericActualVerified:false,
  sourcePublishedAt:'2026-12-21T11:00:00Z',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T12:40:00Z',force:true},

// 3 NOV NZDT · STATS NZ SEPTEMBER 2026 BUILDING CONSENTS · PUBLICATION VERIFIED.
// Official Stats NZ release is live. The full numeric statement was independently
// corroborated in the republication of the Stats NZ release by National Tribune:
// seasonally adjusted new-dwelling consents -7.9% m/m in Sep vs +5.3% Aug revised.
// This is the building-consents m/m measure, not the 18% y/y annual dwellings count.
// The original Stats NZ release page directly confirms the headline SA change
// and revised prior month. No market consensus is published or inferred.
{day:'2026-11-02',time:'22:45',dateOverride:'2026-11-02T22:45:00+01:00',ccy:'NZD',
 match:/^(?:Building Consents|Building Permits)(?: m\/m)?/i,
 event:'Building Consents m/m · Sep 2026',
 actual:'-7.9%',previous:'+5.3%',forecast:'—',importance:'LOW',
 label:'RELEASED · STATS NZ SEPTEMBER CONSENTS -7.9% M/M',
 source:'Stats NZ official release: September 2026 seasonally adjusted new dwellings consented fell 7.9% m/m after revised August +5.3%; original publication 3 Nov 2026 10:45 NZDT. No market consensus is published or inferred.',
 url:'https://www.stats.govt.nz/information-releases/building-consents-issued-September-2026/',status:'verified-primary',
 sourcePublishedAt:'2026-11-02T22:45:00+01:00',releaseTimeVerified:true,
 verifiedAt:'2026-11-03T00:30:00Z',force:true},


// 2 NOV 2026 · FED OCTOBER SLOOS · OFFICIAL PRIMARY PUBLICATION VERIFIED.
// The Federal Reserve's current October 2026 survey page was updated 2 Nov.
// This is a qualitative, multi-metric Q3 lending survey, not a single-number
// economic release. Mark RELEASED without fabricating an Actual or consensus.
{day:'2026-11-02',time:'20:00',dateOverride:'2026-11-02T20:00:00+01:00',ccy:'USD',
 match:/Loan Officer (?:Opinion )?Survey|SLOOS/i,
 event:'Fed Senior Loan Officer Opinion Survey (SLOOS) · Oct 2026',
 actual:'—',previous:'—',forecast:'—',importance:'MED',
 label:'RELEASED · FED PRIMARY · Q3 LENDING SURVEY PUBLISHED',
 source:'Federal Reserve Board official October 2026 SLOOS, published 2 Nov 2026: Q3 C&I standards unchanged for large/mid-sized firms but tighter for small firms; weaker C&I demand; tighter CRE standards and weaker CRE demand across categories; tighter standards on NDFI lending. Qualitative multi-metric survey with no single numeric Actual or market consensus.',
 url:'https://www.federalreserve.gov/data/sloos/sloos-202610.htm',
 status:'verified-primary-publication',numericActualVerified:false,
 sourcePublishedAt:'2026-11-02',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T20:34:00Z',force:true},


// 2 NOV 2026 · US SEPTEMBER CONSTRUCTION SPENDING · REUTERS SECONDARY VERIFIED.
// Census officially scheduled the release for 2 Nov 2026 10:00 EST. Reuters
// reported Census September actual -1.9% m/m vs August +2.0% revised,
// against its economist poll +0.3%. Original September Census numeric bulletin
// was not independently retrieved; do not mark as verified-primary.
{day:'2026-11-02',time:'16:00',dateOverride:'2026-11-02T16:00:00+01:00',ccy:'USD',
 match:/^Construction Spending(?: m\/m)?(?: ·.*)?$/i,
 event:'Construction Spending m/m · Sep 2026 (Reuters reporting Census)',
 actual:'-1.9%',previous:'+2.0% revised',forecast:'—',importance:'MED',
 label:'RELEASED · SEP -1.9% · REUTERS SECONDARY',
 source:'Reuters 2 Nov 2026 reporting U.S. Census September construction spending -1.9% m/m vs revised August +2.0% and Reuters economist poll +0.3%; private residential -5.5%. Census official release schedule confirms 2 Nov 10:00 EST. Numeric original September Census bulletin not independently retrieved; forecast not primary-verified.',
 url:'https://www.reuters.com/business/us-construction-spending-tumbles-september-2026-11-02/',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T15:35:00Z',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T16:45:00Z',force:true},

// 2 NOV 2026 · ISM PRICES PAID COMPONENT (PRIMARY VERIFIED).
{day:'2026-11-02',time:'16:00',dateOverride:'2026-11-02T16:00:00+01:00',ccy:'USD',
 match:/^ISM Manufacturing Prices(?: Paid)?(?: ·.*)?$/i,
 event:'ISM Manufacturing Prices Paid · Oct 2026 (official ISM)',
 actual:'75.2',previous:'77.9',forecast:'—',importance:'HIGH',
 label:'RELEASED · ISM PRIMARY · PRICES PAID 75.2 · SEP 77.9',
 source:'Institute for Supply Management official October 2026 Manufacturing PMI Report: Prices Index 75.2 vs September 77.9 (-2.7 points); remains in rising-price territory despite slower inflation in input costs. Not the 55.5 headline manufacturing PMI; no primary-verified market consensus.',
 url:'https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/pmi/october',
 status:'verified-primary',sourcePublishedAt:'2026-11-02T15:00:00Z',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T15:18:00Z',force:true},

// 2 NOV 2026 · S&P GLOBAL US OCTOBER FINAL MANUFACTURING PMI.
// Mace News contemporaneous release headline reports FINAL 54.9, September
// 55.9, versus October FLASH 56.0. Do not treat FLASH as FINAL or import
// this secondary result into the six-month primary-only S&P history.
{day:'2026-11-02',time:'15:45',dateOverride:'2026-11-02T15:45:00+01:00',ccy:'USD',
 match:/^(?:S&P Global )?(?:US )?Final Manufacturing PMI(?: ·.*)?$/i,
 event:'US S&P Global Final Manufacturing PMI · Oct 2026',
 actual:'54.9',previous:'55.9',forecast:'—',importance:'MED',
 label:'RELEASED · US OCT FINAL 54.9 · MACE NEWS SECONDARY',
 source:'Mace News contemporaneous 2 Nov 2026 headline: October FINAL S&P Global US Manufacturing PMI 54.9 vs September 55.9, below October flash 56.0. Original S&P Global final bulletin not independently retrieved. Flash estimate is not the final reading and is not treated as primary-verified market consensus. No licensed historical backfill.',
 url:'https://www.tradingview.com/news/macenews%3A8b24b63f1094b%3A0-october-final-s-p-global-us-manufacturing-pmi-54-9-vs-56-0-expected-and-55-9-in-september/',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T15:18:00Z',force:true},

// US ISM MANUFACTURING OCT 2026 · PRIMARY ISM PUBLISHED 2 NOV 10:00 EST.
// Reuters survey 54.5 is secondary consensus, not an official ISM statistic.
// Do not mechanically convert a headline beat into a USD/G10 ranking change.
{day:'2026-11-02',time:'16:00',dateOverride:'2026-11-02T16:00:00+01:00',ccy:'USD',
 match:/^(?:ISM Manufacturing PMI|Manufacturing PMI.*ISM)(?: ·.*)?$/i,
 event:'ISM Manufacturing PMI · Oct 2026 (ISM official)',
 actual:'55.5',previous:'54.5',forecast:'—',importance:'HIGH',
 label:'RELEASED · US ISM OCT 55.5 · PRIMARY VERIFIED · PRICES 75.2',
 source:'Institute for Supply Management official 2 Nov 2026 release: October manufacturing PMI 55.5 vs September 54.5; new orders 55.5 vs 55.3, production 59.0 vs 56.7, employment 52.4 vs 52.7, prices paid 75.2 vs 77.9, supplier deliveries 59.1 vs 59.0. Reuters survey consensus 54.5 is secondary and intentionally not entered as official forecast. Prices remain elevated despite easing; do not mechanically change structural USD bias.',
 url:'https://www.prnewswire.com/news-releases/manufacturing-pmi-at-55-5-october-2026-ism-manufacturing-pmi-report-302925617.html',
 status:'verified-primary',sourcePublishedAt:'2026-11-02T15:00:00Z',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T15:16:00Z',force:true},

// 2 NOV 2026 · CANADA OCTOBER MANUFACTURING PMI / S&P GLOBAL SECONDARY.
// FinancialJuice timestamped release 14:31:40 UTC reports October 49.6 vs
// September 51.5. Original S&P bulletin / licensed historical data not retrieved.
// Do not infer a market consensus or promote to primary G10 Growth history.
{day:'2026-11-02',time:'15:30',dateOverride:'2026-11-02T15:30:00+01:00',ccy:'CAD',
 match:/^(?:(?:Canadian|Canada|S&P Global) )?Manufacturing PMI(?: ·.*)?$/i,
 event:'Canada S&P Global Manufacturing PMI · Oct 2026',
 actual:'49.6',previous:'51.5',forecast:'—',importance:'MED',
 label:'RELEASED · CANADA OCT PMI 49.6 · SECONDARY VERIFIED',
 source:'FinancialJuice timestamped economic release 2 Nov 2026 14:31:40 UTC: Canada Manufacturing PMI October actual 49.6, previous 51.5; below 50 contraction. Original S&P Global report and licensed history not independently verified. No verified market consensus.',
 url:'https://www.financialjuice.com/News/9832738/Canadian-Manufacturing-PMI-Actual-496-Forecast---Previous-515.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T14:31:40Z',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T14:43:00Z',force:true},


// 2 NOV 2026 · SWEDEN MANUFACTURING PMI / SWEDBANK + SILF PRIMARY.
// October 60.5, September revised to 58.5 (original September print 58.1).
// Primary publisher's 08:30 CET bulletin. No primary-verified market consensus.
{day:'2026-11-02',time:'08:30',dateOverride:'2026-11-02T08:30:00+01:00',ccy:'SEK',
 match:/^(?:(?:Swedish|Sweden|Swedbank|Silf)[ -]*)?Manufacturing PMI(?: ·.*)?$/i,
 event:'Swedbank / Silf Manufacturing PMI · Oct 2026',
 actual:'60.5',previous:'58.5',forecast:'—',importance:'MED',
 label:'RELEASED · SWEDBANK PRIMARY · OCT 60.5 · SEP REVISED 58.5',
 source:'Swedbank / Silf official press release, 2 Nov 2026 08:30 CET: October Swedish manufacturing PMI 60.5 vs September revised 58.5 (original September 58.1); highest since January 2022. Input price index 82.6 vs 78.3. No independently verified market consensus.',
 url:'https://www.swedbank.com/sv/newsroom/press-releases.details.pmi-%C3%B6kade-till-60%2C5-i-oktober-%E2%80%93-h%C3%B6gtryck-i-industrin.5B1F3126CEA348D2.html',status:'verified-primary',
 sourcePublishedAt:'2026-11-02T07:30:00Z',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T13:50:00Z',force:true},


// 2 NOV 2026 · SPAIN / SWITZERLAND / UK MANUFACTURING PMI FINAL.
// Independent secondary reports confirm October results. These are NOT
// original S&P/procure.ch licensed historical series and do not fill G10
// primary-only historical coverage. Forecast left blank (not primary-verified).
{day:'2026-11-02',time:'09:15',dateOverride:'2026-11-02T09:15:00+01:00',ccy:'EUR',
 match:/^Spanish Manufacturing PMI(?: ·.*)?$/i,
 event:'Spanish Manufacturing PMI · Oct 2026 (S&P Global)',
 actual:'52.2',previous:'51.0',forecast:'—',importance:'LOW',
 label:'RELEASED · SPAIN OCT PMI 52.2 · SECONDARY VERIFIED',
 source:'Trading Economics 2 Nov 2026 08:27 UTC reports S&P Global Spain October Manufacturing PMI 52.2 vs September 51.0, above secondary market expectation 50.8. Production and orders improved; energy and transport costs increased. Original S&P Global report and licensed historical series not independently retrieved; do not treat 50.8 as primary consensus.',
 url:'https://tradingeconomics.com/spain/manufacturing-pmi/news/597201',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T08:27:00Z',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T10:45:00Z',force:true},
{day:'2026-11-02',time:'09:30',dateOverride:'2026-11-02T09:30:00+01:00',ccy:'CHF',
 match:/^(?:Swiss procure\.ch )?Manufacturing PMI(?: ·.*)?$/i,
 event:'Swiss procure.ch Manufacturing PMI · Oct 2026',
 actual:'56.7',previous:'55.3',forecast:'—',importance:'LOW',
 label:'RELEASED · SWISS OCT PMI 56.7 · SECONDARY VERIFIED',
 source:'Trading Economics 2 Nov 2026 09:19 UTC and Investing.com report procure.ch–UBS October Manufacturing PMI 56.7 vs September 55.3; secondary market forecast 55.3. Production 58.5, orders 57.4, input purchase prices 77.1. Original procure.ch/UBS primary bulletin not independently retrieved; do not promote to primary or invent official consensus.',
 url:'https://tradingeconomics.com/switzerland/manufacturing-pmi/news/597249',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T09:19:00Z',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T10:45:00Z',force:true},
{day:'2026-11-02',time:'10:30',dateOverride:'2026-11-02T10:30:00+01:00',ccy:'GBP',
 match:/^(?:(?:UK|British) )?(?:Final )?Manufacturing PMI(?: ·.*)?$/i,
 event:'UK Final Manufacturing PMI · Oct 2026 (S&P Global)',
 actual:'52.8',previous:'51.9',forecast:'—',importance:'LOW',
 label:'RELEASED · UK OCT FINAL PMI 52.8 · REUTERS SECONDARY',
 source:'Reuters 2 Nov 2026: S&P Global UK October FINAL Manufacturing PMI 52.8 vs September 51.9, matching October flash 52.8. Output index 53.6 vs 51.5, fastest output growth in over two years; rising input costs remain BoE-relevant. Reuters secondary confirmation; original S&P bulletin not independently retrieved. Flash is not official market consensus.',
 url:'https://www.reuters.com/world/uk/uk-october-manufacturing-pmi-shows-fastest-output-growth-two-years-2026-11-02/',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T09:36:00Z',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T10:45:00Z',force:true},


// 2 NOV 2026 EUROPE FINAL MANUFACTURING PMIs · REUTERS SECONDARY.
// Reuters confirms the 2 Nov FINAL readings, not the 23 Oct FLASH figures.
// Original S&P Global release documents and redistribution rights were not
// independently retrieved. Do not promote these observations to primary,
// invent consensus, or mistake flash estimates for the final actuals.
{day:'2026-11-02',time:'09:50',dateOverride:'2026-11-02T09:50:00+01:00',ccy:'EUR',
 match:/^(?:French|France)(?: Final)? Manufacturing PMI(?: ·.*)?$/i,
 event:'French Final Manufacturing PMI · Oct 2026 (S&P Global)',
 actual:'49.5',previous:'50.6',forecast:'—',importance:'LOW',
 label:'RELEASED · FRANCE OCT FINAL 49.5 · REUTERS SECONDARY',
 source:'Reuters 2 Nov 2026 08:58 UTC: S&P Global France October final Manufacturing PMI 49.5 vs September 50.6, revised up from 23 Oct flash 49.3. Below 50 signals renewed contraction; new orders and output fell, input cost pressure intensified. Original S&P bulletin and independent survey consensus not retrieved.',
 url:'https://www.reuters.com/world/europe/french-manufacturing-back-contraction-october-pmi-shows-2026-11-02/',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T08:58:00Z',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T09:24:00Z',force:true},
{day:'2026-11-02',time:'09:55',dateOverride:'2026-11-02T09:55:00+01:00',ccy:'EUR',
 match:/^(?:German|Germany)(?: Final)? Manufacturing PMI(?: ·.*)?$/i,
 event:'German Final Manufacturing PMI · Oct 2026 (S&P Global)',
 actual:'54.2',previous:'53.9',forecast:'—',importance:'LOW',
 label:'RELEASED · GERMANY OCT FINAL 54.2 · REUTERS SECONDARY',
 source:'Reuters 2 Nov 2026 08:59 UTC: S&P Global Germany October final Manufacturing PMI 54.2 vs September 53.9; output and orders grew, export demand strengthened, input-cost pressures increased. October flash was also 54.2, but final 2 Nov is independently wire-confirmed. No primary-verified survey consensus.',
 url:'https://www.reuters.com/business/german-factory-activity-expands-steadily-october-pmi-shows-2026-11-02/',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T08:59:00Z',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T09:24:00Z',force:true},
{day:'2026-11-02',time:'10:00',dateOverride:'2026-11-02T10:00:00+01:00',ccy:'EUR',
 match:/^(?:Euro(?:zone| Area) )?(?:Final )?Manufacturing PMI(?: ·.*)?$/i,
 event:'Euro Area Final Manufacturing PMI · Oct 2026 (S&P Global)',
 actual:'52.7',previous:'52.9',forecast:'—',importance:'MED',
 label:'RELEASED · EURO AREA OCT FINAL 52.7 · REUTERS SECONDARY',
 source:'Reuters 2 Nov 2026 09:10 UTC: S&P Global Euro Area October final Manufacturing PMI 52.7 vs September 52.9, above October flash 52.4; still expansion. Export orders firm, energy/input-cost inflation accelerated. October flash 52.4 is not the final Actual or a verified market consensus. S&P primary bulletin not independently retrieved.',
 url:'https://www.reuters.com/world/europe/euro-zone-factory-growth-eases-october-remains-solid-pmi-shows-2026-11-02/',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T09:10:00Z',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T09:24:00Z',force:true},


// 2 NOV 2026 ITALY OCTOBER MANUFACTURING PMI · REUTERS SECONDARY.
// Reuters report 08:53 UTC confirms final 49.4 vs September 50.4,
// below the Reuters analyst survey 50.2. S&P Global primary report
// not independently retrieved; do not promote to verified-primary.
{day:'2026-11-02',time:'09:45',dateOverride:'2026-11-02T09:45:00+01:00',ccy:'EUR',
 match:/^(?:Italian|Italy)(?: Final)? Manufacturing PMI(?: ·.*)?$/i,
 event:'Italian Manufacturing PMI · Oct 2026 (S&P Global, final)',
 actual:'49.4',previous:'50.4',forecast:'—',importance:'LOW',
 label:'RELEASED · ITALY OCT PMI 49.4 · REUTERS SECONDARY',
 source:'Reuters 2 Nov 2026 08:53 UTC: Italian S&P Global October Manufacturing PMI 49.4 vs September 50.4; Reuters survey forecast 50.2. Manufacturing output 47.3 vs 49.1, new orders 47.8 vs 49.4. Original S&P Global primary bulletin not independently retrieved; forecast in commentary is Reuters poll, not primary.',
 url:'https://www.reuters.com/business/italian-manufacturing-sector-unexpectedly-contracts-october-pmi-shows-2026-11-02/',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T08:53:00Z',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T09:13:00Z',force:true},


// 2 NOV 2026 GERMAN RETAIL SALES · SEPTEMBER (DESTATS PRIMARY).
// Destatis release No. 383 confirms calendar/seasonally adjusted real
// -2.0% m/m, August revised to +1.2% from +1.3%.
// Reuters poll +0.4% is secondary consensus, NOT a Destatis statistic.
// Real y/y -2.3%; nominal m/m -1.5%. Keep metrics distinct.
{day:'2026-11-02',time:'08:00',dateOverride:'2026-11-02T08:00:00+01:00',ccy:'EUR',
 match:/^German Retail Sales m\/m(?: ·.*)?$/i,
 event:'German Retail Sales m/m · Sep 2026 (real, SA)',
 actual:'-2.0%',previous:'+1.2%',forecast:'—',importance:'LOW',
 label:'RELEASED · DESTATIS PRIMARY · SEP -2.0% m/m · AUG REVISED +1.2%',
 source:'Destatis press release 383, 2 Nov 2026: September real retail sales -2.0% m/m, August revised +1.2% (initial +1.3%); September real -2.3% y/y and nominal -1.5% m/m are separate measures. Reuters survey expected +0.4%, not a primary-source official consensus. Destatis methodology notes a new sample backdated to Jan 2026, with possible revisions.',
 url:'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_383_45212.html',
 status:'verified-primary',sourcePublishedAt:'2026-11-02',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T07:38:00Z',force:true},

// 2 NOV 2026 SWISS SEPTEMBER RETAIL SALES y/y (WIRE SECONDARY).
// FinancialJuice timestamped 07:34:15 UTC: +1.6% y/y, prior +3.2%.
// FSO official publication calendar confirms 2 Nov 08:30 CET but its
// numeric bulletin was not independently retrievable at verification.
// Do not promote wire actual/previous to primary or invent consensus.
{day:'2026-11-02',time:'08:30',dateOverride:'2026-11-02T08:30:00+01:00',ccy:'CHF',
 match:/^Retail Sales y\/y(?: ·.*)?$/i,
 event:'Swiss Retail Sales y/y · Sep 2026 (wire-reported)',
 actual:'+1.6%',previous:'+3.2%',forecast:'—',importance:'LOW',
 label:'RELEASED · SWISS RETAIL +1.6% y/y · FINANCIALJUICE SECONDARY',
 source:'FinancialJuice 2 Nov 2026 07:34:15 UTC wire: Swiss Retail Sales y/y +1.6%, previous +3.2%; no independently verified consensus. Swiss FSO official publication schedule confirms 2 Nov 08:30 CET for September retail trade, but the current primary numeric table was not independently retrieved. Treat wire actual and prior as secondary pending FSO reconciliation.',
 url:'https://www.financialjuice.com/News/9832195/Swiss-Retail-Sales-YoY-Actual-16-Forecast---Previous-32.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T07:34:15Z',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T07:39:00Z',force:true},


// RBA OFFICIAL · OCT 2026 INDEX OF COMMODITY PRICES · RELEASED 2 NOV.
// The ForexFactory "Commodity Prices y/y" headline is the RBA SDR-terms
// year-on-year series, NOT the Australian-dollar series (+4.6% y/y).
// Official October bulletin: +12.5% y/y SDR vs September +15.5% y/y;
// -1.3% m/m SDR and -0.3% m/m AUD. No primary-verified survey consensus.
// Official bulletin verifies publication date but not precise intraday time.
{day:'2026-11-02',time:'06:30',dateOverride:'2026-11-02T06:30:00+01:00',ccy:'AUD',
 match:/^(?:(?:RBA )?Commodity Prices y\/y|RBA Commodity Index(?: y\/y)?|Index of Commodity Prices(?: y\/y)?)(?: ·.*)?$/i,
 event:'RBA Index of Commodity Prices y/y · Oct 2026 (SDR terms)',
 actual:'+12.5%',previous:'+15.5%',forecast:'—',importance:'LOW',
 label:'RELEASED · RBA PRIMARY · OCT +12.5% y/y SDR',
 source:'Reserve Bank of Australia, Index of Commodity Prices October 2026, released 2 Nov: +12.5% y/y in SDR terms (September +15.5%); +4.6% y/y in AUD terms; October -1.3% m/m SDR and -0.3% m/m AUD. Do not conflate currencies or infer a verified market consensus.',
 url:'https://www.rba.gov.au/statistics/frequency/commodity-prices/2026/icp-1026.html',
 status:'verified-primary',sourcePublishedAt:'2026-11-02',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T06:25:00Z',force:true},


// AUD BUILDING APPROVALS · SEP 2026 · 2 NOV PRIMARY.
// ABS official September release, published 2 Nov 11:30 AEDT = 01:30 CET.
// The 5.1% is seasonally adjusted total dwelling approvals m/m;
// previous August revised to -5.2%. Do not reuse the old -6.1% vintage.
// Market consensus has not been independently primary-verified.
{day:'2026-11-02',time:'01:30',dateOverride:'2026-11-02T01:30:00+01:00',ccy:'AUD',
 match:/^(?:Building Approvals(?: m\/m)?|Australia Building Approvals)(?: ·.*)?$/i,
 event:'Building Approvals m/m · Sep 2026 (total dwellings, SA)',
 actual:'+5.1%',previous:'-5.2%',forecast:'—',importance:'HIGH',
 label:'RELEASED · ABS PRIMARY · SEP APPROVALS +5.1% m/m',
 source:'Australian Bureau of Statistics, Building Approvals September 2026, released 2 Nov 2026 11:30 AEDT: seasonally adjusted total dwellings approved +5.1% m/m to 17,948; August revised to -5.2%. Private houses -5.3%, dwellings excluding houses +16.6%. No verified survey consensus.',
 url:'https://www.abs.gov.au/statistics/industry/building-and-construction/building-approvals-australia/sep-2026',
 status:'verified-primary',sourcePublishedAt:'2026-11-02T00:30:00Z',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T02:36:00Z',force:true},

// MI OCT 2026 m/m SECONDARY: Myfxbook calendar updated after release
// reports +0.5% m/m, prior +0.3%. Melbourne Institute free public
// bulletin confirms October y/y 4.9% but does not publish the m/m figure.
// Keep the monthly figure SECONDARY and do not label it primary or assume
// the displayed provider consensus is officially verified.
{day:'2026-11-02',time:'02:00',dateOverride:'2026-11-02T02:00:00+01:00',ccy:'AUD',
 match:/^(?:TD-)?MI Inflation Gauge m\/m(?: ·.*)?$/i,
 event:'MI Inflation Gauge m/m · Oct 2026',
 actual:'+0.5%',previous:'+0.3%',forecast:'—',importance:'LOW',
 label:'RELEASED · MI OCT +0.5% m/m · MYFXBOOK SECONDARY',
 source:'Myfxbook economic calendar (checked 2 Nov 2026) reports October MI Inflation Gauge +0.5% m/m vs September +0.3%. Melbourne Institute confirms the October release and 4.9% y/y but does not independently publish the exact m/m reading in its public bulletin. Provider forecast +0.3% not treated as primary-verified consensus.',
 url:'https://www.myfxbook.com/forex-economic-calendar/australia/td-mi-inflation-gauge-mom',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02',releaseTimeVerified:false,
 verifiedAt:'2026-11-02T02:42:00Z',force:true},

// Melbourne Institute official October 2026 Inflation Gauge release.
// The freely published primary bulletin verifies annual headline 4.9% y/y
// but does NOT disclose a numeric monthly m/m gauge; do not invent one.
{day:'2026-11-02',time:'02:00',dateOverride:'2026-11-02T02:00:00+01:00',ccy:'AUD',
 match:/^MI Inflation Gauge y\/y(?: ·.*)?$/i,
 event:'MI Inflation Gauge y/y · Oct 2026 (official publication)',
 actual:'4.9%',previous:'4.8%',forecast:'—',importance:'MED',
 label:'RELEASED · MELBOURNE INSTITUTE PRIMARY · OCT 4.9% y/y · m/m UNVERIFIED',
 source:'Melbourne Institute 2 Nov 2026 public Inflation Gauge release: October annual headline 4.9% y/y (September 4.8% y/y), fourth consecutive monthly rise. The original publisher does not disclose the exact October m/m numeric change in the public bulletin; do not treat this y/y as the m/m Actual.',
 url:'https://melbourneinstitute.unimelb.edu.au/news/news/macroeconomics/inflation-gauge',
 status:'verified-primary',sourcePublishedAt:'2026-11-02T01:00:00Z',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T02:36:00Z',force:true},

// S&P Global Japan October final Manufacturing PMI: Reuters contemporaneous
// report 2 Nov 00:37 UTC corroborates 53.3 vs September 54.1.
// S&P original final bulletin not independently retrieved: SECONDARY only.
{day:'2026-11-02',time:'01:30',dateOverride:'2026-11-02T01:30:00+01:00',ccy:'JPY',
 match:/^(?:Final )?(?:Manufacturing PMI|S&P Global Manufacturing PMI)(?: ·.*)?$/i,
 event:'Final Manufacturing PMI · Oct 2026 (S&P Global Japan)',
 actual:'53.3',previous:'54.1',forecast:'—',importance:'MED',
 label:'RELEASED · JAPAN FINAL PMI 53.3 · REUTERS SECONDARY',
 source:'Reuters 2 Nov 2026 00:37 UTC citing S&P Global: Japan October final Manufacturing PMI 53.3 vs September 54.1, slower but above 50. Final survey figure is reported by Reuters; original S&P primary release and independent consensus not retrieved.',
 url:'https://www.reuters.com/world/asia-pacific/japans-october-factory-growth-slows-costs-pick-up-pmi-shows-2026-11-02/',
 status:'verified-secondary',sourcePublishedAt:'2026-11-02T00:37:00Z',releaseTimeVerified:true,
 verifiedAt:'2026-11-02T02:36:00Z',force:true},

// 30 Oct 2026 09:45 EDT (14:45 CET) Chicago Business Barometer.
// MNI's own 30 Oct publication confirms October 55.3 versus September 58.8.
// Provider forecast 55.8 is NOT a primary-source MNI consensus.
// Do not interpret this moderate slowdown as a structural Fed or USD policy pivot.
{day:'2026-10-30',time:'14:45',dateOverride:'2026-10-30T14:45:00+01:00',ccy:'USD',
 match:/Chicago (?:PMI|Business Barometer)|Chicago Purchasing Managers/i,
 event:'Chicago PMI · Oct 2026 (MNI Business Barometer)',
 actual:'55.3',previous:'58.8',forecast:'55.8',importance:'MED',
 label:'RELEASED · CHICAGO PMI 55.3 · PRIMARY VERIFIED (MNI)',
 source:'MNI Chicago Business Barometer, 30 Oct 2026: October headline 55.3, down 3.5 points from September 58.8; remains above 50. Forecast 55.8 is an unverified provider consensus, not an MNI figure.',
 url:'https://www.mnimarkets.com/articles/chicago-business-barometertm-dipped-to-553-in-october-1793367900177',
 status:'verified-primary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T13:45:00Z',force:true},

// 30 Oct 2026 US Employment Cost Index, Q3 civilian compensation costs,
// seasonally adjusted q/q. Contemporaneous FinancialJuice timestamped wire;
// BLS official October numeric release was not independently retrievable at check.
{day:'2026-10-30',time:'13:30',dateOverride:'2026-10-30T13:30:00+01:00',ccy:'USD',
 match:/^Employment Cost Index(?: q\/q)?(?: ·.*)?$/i,
 event:'Employment Cost Index q/q · Q3 2026 (civilian compensation, SA)',
 actual:'+0.8%',previous:'+0.9%',forecast:'—',importance:'HIGH',
 label:'RELEASED · US ECI Q3 +0.8% · SECONDARY VERIFIED',
 source:'FinancialJuice 30 Oct 2026 12:30:03 UTC: US Employment Costs +0.8% q/q (prior +0.9%). Wire survey +0.8% not independently primary-verified as consensus; BLS original September-quarter numeric release not independently retrieved. Official BLS schedule confirms 30 Oct 08:30 EDT / 13:30 CET.',
 url:'https://www.financialjuice.com/News/9829463/US-Employment-Costs-Actual-08-Forecast-08-Previous-09.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T12:30:03Z',force:true},
// 30 Oct 2026 Canadian monthly real GDP by industry (August reference month).
// Secondary wire is NOT the official Statistics Canada numeric bulletin.
{day:'2026-10-30',time:'13:30',dateOverride:'2026-10-30T13:30:00+01:00',ccy:'CAD',
 match:/^(?:Canadian |Canada )?GDP m\/m(?: ·.*)?$/i,
 event:'Canada GDP m/m · Aug 2026 (real GDP by industry)',
 actual:'0.0%',previous:'0.0%',forecast:'—',importance:'HIGH',
 label:'RELEASED · CANADA AUG GDP 0.0% · SECONDARY VERIFIED',
 source:'FinancialJuice 30 Oct 2026 12:30:01 UTC: Canadian monthly GDP 0.0% m/m, previous 0.0%; wire poll +0.2% is not independently verified as official consensus. Statistics Canada August 2026 primary numeric publication not independently retrieved.',
 url:'https://www.financialjuice.com/News/9829462/Canadian-GDP-MoM-Actual-0-Forecast-02-Previous-00.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T12:30:01Z',force:true},

// 30 Oct 2026 ISTAT October provisional national CPI (NIC, incl tobacco).
// Distinguish NIC +0.9% m/m from HICP +1.2% m/m; the provider's
// Italian Prelim CPI m/m event is the national NIC series, not HICP.
// Publisher confirms release date, but not the feed's exact 11:00 CET minute.
{day:'2026-10-30',time:'11:00',dateOverride:'2026-10-30T11:00:00+01:00',ccy:'EUR',
 match:/^(?:Italian|Italy) (?:Prelim(?:inary)? |Flash )?CPI m\/m(?: ·.*)?$/i,
 event:'Italian Prelim CPI m/m · Oct 2026 (NIC, provisional)',
 actual:'+0.9%',previous:'+0.7%',forecast:'—',importance:'HIGH',
 label:'RELEASED · ISTAT PRIMARY · ITALY OCT NIC +0.9% m/m',
 source:'ISTAT 30 Oct 2026 preliminary October national NIC CPI including tobacco: +0.9% m/m, +5.4% y/y (September +0.7% m/m, +4.2% y/y). HICP is a distinct series (+1.2% m/m, +5.6% y/y); core inflation +2.0% y/y. Energy and unprocessed food led the acceleration. No independently verified survey consensus; preliminary, final release 17 Nov.',
 url:'https://www.istat.it/en/press-release/consumer-prices-provisional-data-october-2026/',
 status:'verified-primary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T12:28:00Z',force:true},

// 30 Oct 2026 Eurostat September unemployment: 6.5% SA, August revised to
// 6.5% from the 1 Oct vintage of 6.4%; July also revised to 6.5%.
// Do not carry the old 6.4% as the current previous or infer consensus.
{day:'2026-10-30',time:'11:00',dateOverride:'2026-10-30T11:00:00+01:00',ccy:'EUR',
 match:/^(?:Euro(?:zone| Area) Unemployment(?: Rate)?|Unemployment Rate · Euro Area|Unemployment Rate)(?: ·.*)?$/i,
 event:'Euro Area Unemployment Rate · Sep 2026 (SA)',
 actual:'6.5%',previous:'6.5%',forecast:'—',importance:'HIGH',
 label:'RELEASED · EUROSTAT PRIMARY · SEP 6.5% · AUG REVISED 6.5%',
 source:'Eurostat 30 Oct 2026 September unemployment: euro area 6.5%, stable vs revised August 6.5% (previously reported 6.4%); July also revised to 6.5%. EU 6.2%. Market consensus not independently verified.',
 url:'https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/3-30102026-bp',status:'verified-primary',sourcePublishedAt:'2026-10-30',
 releaseTimeVerified:false,verifiedAt:'2026-10-30T11:06:00Z',force:true},
// 30 Oct 2026 Eurostat Q3 flash GDP: original publisher's numeric table
// verifies euro area +0.4% q/q and Italy 0.0% q/q. These are preliminary,
// subject to revision on 13 Nov. No unverified market consensus is asserted.
{day:'2026-10-30',time:'11:00',dateOverride:'2026-10-30T11:00:00+01:00',ccy:'EUR',
 match:/^(?:(?:Euro Area|Eurozone) (?:Prelim(?:inary)? )?(?:Flash )?GDP(?: q\/q)?|Prelim(?:inary)? Flash GDP(?: q\/q)?|GDP Flash · Euro Area)(?: ·.*)?$/i,
 event:'Euro Area Preliminary Flash GDP q/q · Q3 2026',
 actual:'+0.4%',previous:'+0.6%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Euro Area Q3 GDP +0.4% q/q · EUROSTAT PRIMARY',
 source:'Eurostat 30 Oct 2026 preliminary flash GDP: euro area +0.4% q/q in Q3 vs +0.6% Q2, +1.3% y/y. Preliminary and subject to revision 13 Nov 2026. No primary-verified survey consensus.',
 url:'https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/2-30102026-ap',status:'verified-primary',sourcePublishedAt:'2026-10-30',
 releaseTimeVerified:false,verifiedAt:'2026-10-30T10:11:02.623Z',force:true},
{day:'2026-10-30',time:'10:00',dateOverride:'2026-10-30T10:00:00+01:00',ccy:'EUR',
 match:/^(?:Italian (?:Prelim(?:inary)? |Flash )?GDP(?: q\/q)?|Italy (?:Prelim(?:inary)? )?GDP(?: q\/q)?)(?: ·.*)?$/i,
 event:'Italian Prelim GDP q/q · Q3 2026 (SA)',
 actual:'0.0%',previous:'+0.2%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Italy Q3 GDP 0.0% q/q · EUROSTAT PRIMARY',
 source:'Eurostat 30 Oct 2026 Q3 preliminary flash GDP table: Italy 0.0% q/q vs Q2 +0.2%, +0.8% y/y. Release slot 10:00 CET from calendar is not independently issuer-time verified. No primary-verified consensus.',
 url:'https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/2-30102026-ap',status:'verified-primary',sourcePublishedAt:'2026-10-30',
 releaseTimeVerified:false,verifiedAt:'2026-10-30T10:11:02.623Z',force:true},

// 30 Oct 2026 Germany: newly published releases absent from the fallback
// calendar. The numbers below are SECONDARY verified, not original publisher
// numeric tables; do not imply official consensus or exact release timestamps.
{day:'2026-10-30',time:'10:00',dateOverride:'2026-10-30T10:00:00+01:00',ccy:'EUR',
 match:/^(?:German (?:Prelim |Flash )?GDP q\/q|Germany GDP q\/q|German Flash GDP)(?: ·.*)?$/i,
 event:'German Flash GDP q/q · Q3 2026 (SA)',
 actual:'+0.2%',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · Germany Q3 GDP +0.2% q/q · DESTATIS PRIMARY',
 source:'Destatis press release No. 381, 30 Oct 2026: Q3 2026 German real GDP +0.2% q/q price-, seasonally and calendar-adjusted; +1.3% y/y price-adjusted. Preliminary estimate. No independently verified market consensus.',
 url:'https://www.destatis.de/EN/Press/2026/10/PE26_381_811.html',
 status:'verified-primary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T13:14:00Z',force:true},
{day:'2026-10-30',time:'09:55',dateOverride:'2026-10-30T09:55:00+01:00',ccy:'EUR',
 match:/^German Unemployment Change(?: ·.*)?$/i,
 event:'German Unemployment Change · Oct 2026 (seasonally adjusted)',
 actual:'+4K',previous:'+12K',forecast:'—',importance:'HIGH',
 label:'RELEASED · German unemployment +4K SA · SECONDARY VERIFIED',
 source:'Reuters 30 Oct 2026 citing Federal Employment Agency: October seasonally adjusted unemployed +4,000 to 3.016 million; previous September +12,000 from agency series. Original October BA table not independently retrieved; unadjusted figures differ.',
 url:'https://www.reuters.com/business/german-unemployment-rises-slightly-less-than-expected-october-2026-10-30/',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T09:20:00Z',force:true},
{day:'2026-10-30',time:'09:55',dateOverride:'2026-10-30T09:55:00+01:00',ccy:'EUR',
 match:/^German Unemployment Rate(?: ·.*)?$/i,
 event:'German Unemployment Rate · Oct 2026 (seasonally adjusted)',
 actual:'6.4%',previous:'6.4%',forecast:'—',importance:'HIGH',
 label:'RELEASED · German unemployment rate 6.4% SA · SECONDARY VERIFIED',
 source:'Reuters 30 Oct 2026 citing Federal Employment Agency: October SA rate unchanged at 6.4%. Unadjusted national rate 6.3% is a different series.',
 url:'https://www.reuters.com/business/german-unemployment-rises-slightly-less-than-expected-october-2026-10-30/',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T09:20:00Z',force:true},

// 29 Oct central-bank appearances: issuer-published evidence, not numeric
// releases. SNB has published the speech text; BoC lists the lecture webcast.
// Do not infer rate guidance or a numerical policy surprise from either.
{day:'2026-10-29',time:'18:30',dateOverride:'2026-10-29T18:30:00+01:00',ccy:'CHF',
 match:/^Gov Board Member Tschudin Speaks(?: ·.*)?$/i,
 event:'SNB Tschudin / Moser · Collateral Policy Speech · 29 Oct',
 actual:'Speech text published',previous:'—',forecast:'—',importance:'MED',
 label:'RELEASED · SNB speech publication · VERIFIED PRIMARY',
 source:'Swiss National Bank official speech text dated 29 Oct 2026, Petra Tschudin and Thomas Moser, Liquidity against collateral: the SNB approach. This confirms publication, not a numeric policy-rate decision.',
 url:'https://www.snb.ch/en/publications/communication/speeches/2026/ref_20261029_gpetmo',
 status:'verified-primary-publication',numericActualVerified:false,sourcePublishedAt:'2026-10-29',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T08:45:00Z',force:true},
{day:'2026-10-29',time:'16:30',dateOverride:'2026-10-29T16:30:00+01:00',ccy:'CAD',
 match:/^Gov Council Member Vincent Speaks(?: ·.*)?$/i,
 event:'BoC Nicolas Vincent · John Kuszczak Memorial Lecture Introduction · 29 Oct',
 actual:'Webcast published · introductory remarks',previous:'—',forecast:'—',importance:'MED',
 label:'RELEASED · BoC webcast published · VERIFIED PRIMARY',
 source:'Bank of Canada official 29 Oct 2026 annual conference program and published John Kuszczak Memorial Lecture webcast identify Deputy Governor Nicolas Vincent as the introductory speaker at 11:30 ET / 16:30 CET. No separate numeric policy decision or speech transcript is asserted.',
 url:'https://www.bankofcanada.ca/press/speeches/webcasts/',
 status:'verified-primary-publication',numericActualVerified:false,sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T08:45:00Z',force:true},
// 30 Oct 2026 08:00-09:00 CET: release results cross-checked against
// timestamped FinancialJuice wires and Reuters. Original issuer numeric
// bulletins not yet independently fetched; do NOT upgrade to primary.
// Wire forecast figures are not imported as independently verified consensus.
{day:'2026-10-30',time:'08:00',dateOverride:'2026-10-30T08:00:00+01:00',ccy:'GBP',
 match:/^Nationwide HPI m\/m(?: ·.*)?$/i,
 event:'Nationwide HPI m/m · Oct 2026',
 actual:'0.0%',previous:'-0.3%',forecast:'—',importance:'MED',
 label:'RELEASED · Nationwide HPI flat m/m · SECONDARY VERIFIED',
 source:'Reuters 30 Oct 2026: Nationwide October house prices unchanged m/m (September revised -0.3%), annual growth +0.5% (September +0.8%). Original Nationwide October press release not independently retrieved; Reuters poll forecast is not primary verified.',
 url:'https://www.reuters.com/world/uk/uk-house-price-growth-slows-lowest-since-january-2024-2026-10-30/',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T08:35:00Z',force:true},
{day:'2026-10-30',time:'08:45',dateOverride:'2026-10-30T08:45:00+01:00',ccy:'EUR',
 match:/^French Prelim CPI m\/m(?: ·.*)?$/i,
 event:'French Prelim CPI m/m · Oct 2026 (NSA)',
 actual:'+0.4%',previous:'-0.3%',forecast:'—',importance:'HIGH',
 label:'RELEASED · France CPI +0.4% m/m / +3.4% y/y · SECONDARY VERIFIED',
 source:'FinancialJuice 30 Oct 07:45:03 UTC: French October preliminary CPI NSA +0.4% m/m (previous -0.3%); separate 07:45:05 UTC wire reports +3.4% y/y (previous +3.1%). INSEE confirms 08:45 CET release schedule; original numeric release not independently retrieved.',
 url:'https://www.financialjuice.com/News/9828954/French-CPI-MoM-NSA-Prelim-Actual-04-Forecast-02-Previous--03.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T07:45:03Z',force:true},
{day:'2026-10-30',time:'08:45',dateOverride:'2026-10-30T08:45:00+01:00',ccy:'EUR',
 match:/^French Prelim Private Payrolls q\/q(?: ·.*)?$/i,
 event:'French Prelim Private Payrolls q/q · Q3 2026',
 actual:'-0.1%',previous:'-0.1%',forecast:'—',importance:'MED',
 label:'RELEASED · France private payrolls -0.1% q/q · SECONDARY VERIFIED',
 source:'FinancialJuice 30 Oct 07:46:40 UTC: French Q3 preliminary non-farm private payrolls -0.1% q/q, previous -0.1%; INSEE confirms 08:45 CET release slot. Original Q3 numeric report not independently retrieved.',
 url:'https://www.financialjuice.com/News/9828953/French-Non-Farm-Payrolls-QoQ-Actual--01-Forecast---Previous--01.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T07:46:40Z',force:true},
{day:'2026-10-30',time:'09:00',dateOverride:'2026-10-30T09:00:00+01:00',ccy:'CHF',
 match:/^KOF Economic Barometer(?: ·.*)?$/i,
 event:'KOF Economic Barometer · Oct 2026',
 actual:'107.6',previous:'109.1',forecast:'—',importance:'MED',
 label:'RELEASED · KOF 107.6 · SECONDARY VERIFIED',
 source:'FinancialJuice 30 Oct 08:00 UTC: Swiss KOF October indicator 107.6 vs 109.1 prior; wire survey forecast 108.1 is secondary only. KOF original October bulletin not independently retrieved.',
 url:'https://www.financialjuice.com/News/9828978/Swiss-KOF-Indicator-Actual-1076-Forecast-1081-Previous-1091.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T08:00:00Z',force:true},
{day:'2026-10-30',time:'09:00',dateOverride:'2026-10-30T09:00:00+01:00',ccy:'EUR',
 match:/^Spanish Flash CPI y\/y(?: ·.*)?$/i,
 event:'Spanish Flash CPI y/y · Oct 2026',
 actual:'4.9%',previous:'4.9%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Spain flash CPI 4.9% y/y · SECONDARY VERIFIED',
 source:'FinancialJuice 30 Oct 08:00 UTC: Spain October preliminary national CPI +4.9% y/y, previous +4.9%; wire forecast +4.9% not independently verified. Distinguish national CPI from HICP.',
 url:'https://www.financialjuice.com/News/9828979/Spanish-CPI-YoY-Flash-Actual-49-Forecast-49-Previous-49.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T08:00:00Z',force:true},
{day:'2026-10-30',time:'09:00',dateOverride:'2026-10-30T09:00:00+01:00',ccy:'EUR',
 match:/^Spanish Flash GDP q\/q(?: ·.*)?$/i,
 event:'Spanish Flash GDP q/q · Q3 2026',
 actual:'+0.6%',previous:'+0.7%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Spain Q3 GDP +0.6% q/q · SECONDARY VERIFIED',
 source:'Reuters 30 Oct 2026 citing INE: Spain Q3 flash real GDP +0.6% q/q (previous +0.7%), +2.7% y/y; confirmed separately by FinancialJuice 08:01:39 UTC. Original INE numeric bulletin not independently retrieved.',
 url:'https://www.reuters.com/business/spains-economic-growth-edges-down-06-third-quarter-2026-10-30/',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T08:01:39Z',force:true},
// 30 Oct 2026 08:00 CET: German September import prices. Contemporaneous
// FinancialJuice wire at 07:00:03 UTC confirms the numeric Actual; the
// original Destatis numeric publication is not independently retrieved.
// Wire consensus +2.0% is NOT treated as a primary-verified forecast.
{day:'2026-10-30',time:'08:00',dateOverride:'2026-10-30T08:00:00+01:00',ccy:'EUR',
 match:/^German Imports? Prices? m\/m(?: ·.*)?$/i,
 event:'German Import Prices m/m · Sep 2026',
 actual:'2.1%',previous:'1.0%',forecast:'—',importance:'MED',
 label:'RELEASED · German import prices +2.1% m/m · SECONDARY VERIFIED',
 source:'FinancialJuice wire 30 Oct 2026 07:00:03 UTC: September German import prices +2.1% m/m (previous +1.0%; wire forecast +2.0% unverified as primary consensus). Original Destatis numeric release not independently retrieved.',
 url:'https://www.financialjuice.com/News/9828862/German-Imports-Prices-MoM-Actual-21-Forecast-2-Previous-10.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T07:00:03Z',force:true},
// 30 Oct 2026 07:30 CET: Ueda's scheduled press conference has started.
// FinancialJuice published live remarks at 06:35-06:41 UTC (15:35-15:41 JST).
// This confirms commencement, NOT completion. Do not invent a numerical Actual.
{day:'2026-10-30',time:'07:30',dateOverride:'2026-10-30T07:30:00+01:00',ccy:'JPY',
 match:/^(?:BoJ Governor Ueda Press Conference|BOJ Gov Ueda Press Conference)(?: ·.*| \(.*)?$/i,
 event:'BoJ Ueda Press Conference · 30 Oct 2026 (underway)',
 actual:'Started · remarks ongoing',previous:'—',forecast:'—',importance:'HIGH',
 label:'STARTED · Ueda remarks ongoing · SECONDARY VERIFIED',
 source:'BoJ official calendar sets 15:30 JST start. FinancialJuice published live Ueda remarks 30 Oct 2026 06:35–06:41 UTC: underlying inflation broadly consistent with 2% target; watch FX, AI and Middle East. This confirms event start, not press-conference completion.',
 url:'https://www.financialjuice.com/News/9828838/BoJs-Governor-Ueda-Underlying-CPI-inflation-at-level-generally-consistent-with-2-price-stability-target-expected-to-remain-at-around-that-level.aspx?xy=rss',
 status:'verified-secondary',numericActualVerified:false,sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T06:35:25Z',force:true},
// 30 Oct 2026 07:30 CET: France Q3 flash GDP and September goods spending.
// Numeric releases confirmed by timestamped FinancialJuice wires at 06:30-06:31 UTC.
// INSEE confirms the official 07:30 CET release slots, but the original
// 30 October numeric publications have not yet been independently retrieved.
// Therefore keep verified-secondary, with no primary-verified consensus.
{day:'2026-10-30',time:'07:30',dateOverride:'2026-10-30T07:30:00+01:00',ccy:'EUR',
 match:/^French Flash GDP q\/q(?: ·.*)?$/i,
 event:'French Flash GDP q/q · Q3 2026',
 actual:'-0.1%',previous:'0.0%',forecast:'—',importance:'HIGH',
 label:'RELEASED · France Q3 GDP -0.1% q/q · SECONDARY VERIFIED',
 source:'FinancialJuice wire 30 Oct 2026 06:30 UTC reports French preliminary Q3 GDP -0.1% q/q, previous 0.0%; wire forecast +0.1% not independently verified. INSEE confirms scheduled release 30 Oct 07:30 CET; original numerical publication not independently retrieved.',
 url:'https://www.financialjuice.com/News/9828825/French-GDP-QoQ-Prelim-Actual--01-Forecast-01-Previous-00.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T06:30:00Z',force:true},
{day:'2026-10-30',time:'07:30',dateOverride:'2026-10-30T07:30:00+01:00',ccy:'EUR',
 match:/^French Consumer Spending m\/m(?: ·.*)?$/i,
 event:'French Consumer Spending m/m · Sep 2026 (goods volume)',
 actual:'-0.5%',previous:'-0.5%',forecast:'—',importance:'MED',
 label:'RELEASED · French goods consumption -0.5% · SECONDARY VERIFIED',
 source:'FinancialJuice wire 30 Oct 2026 06:31:39 UTC reports September French household goods spending -0.5% m/m, previous -0.5%; wire forecast +0.1% not independently verified. INSEE confirms scheduled 30 Oct 07:30 CET release; original numeric publication not independently retrieved.',
 url:'https://www.financialjuice.com/News/9828827/French-Consumer-Spending-MoM-Actual--05-Forecast-01-Previous--05.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T06:31:39Z',force:true},
// 30 Oct 2026 06:00 CET (14:00 JST): Japan September housing starts.
// The 25 Dec MLIT November report supplies the latest official historical vintage
// and revises/confirms September at -2.7% y/y. Keep the original September release
// date while recording the 25 Dec primary source publication as LAST UPDATE.
{day:'2026-10-30',time:'06:00',dateOverride:'2026-10-30T06:00:00+01:00',ccy:'JPY',
 match:/^Housing Starts y\/y(?: ·.*)?$/i,
 event:'Housing Starts y/y · Sep 2026',
 actual:'-2.7%',previous:'6.1%',forecast:'—',importance:'MED',
 label:'RELEASED · MLIT REVISED PRIMARY · SEPTEMBER HOUSING STARTS -2.7% Y/Y',
 source:'Japan MLIT Building Starts Statistics Report for November 2026, published 25 Dec 2026: Table 2 reports September 2026 new housing starts at -2.7% y/y, following +6.1% in August. This is the latest official historical vintage; the original September release date remains 30 Oct 2026. The report was published 25 Dec at 14:00 JST. No market-consensus forecast is asserted.',
 url:'https://www.mlit.go.jp/report/press/content/kencha811.pdf',
 timeSourceUrl:'https://www.e-stat.go.jp/release-calendar',
 status:'verified-primary',sourcePublishedAt:'2026-12-25T05:00:00Z',releaseTimeVerified:true,timeLabel:'14:00 JST',
 verifiedAt:'2026-12-25T07:42:00Z',force:true},
// 30 Oct 2026: official BoJ Statement on Monetary Policy and October Outlook.
// The BOJ fixes the release DAY but not the decision's exact clock time.
// ForexFactory's 03:30 CET feed slot is indicative, NOT a verified publication time.
// Official policy statement and Bank's View are now published; Ueda Q&A is separate.
{day:'2026-10-30',time:'03:30',dateOverride:'2026-10-30T03:30:00+01:00',ccy:'JPY',
 match:/^BOJ Policy Rate(?: ·.*)?$/i,
 event:'BoJ Policy Rate · 30 Oct 2026 (HOLD 1.25%)',
 actual:'1.25%',previous:'1.25%',forecast:'—',importance:'EXTREME',
 label:'RELEASED · BoJ HOLD 1.25% · VERIFIED-PRIMARY',
 source:'Bank of Japan Statement on Monetary Policy, 30 Oct 2026: uncollateralized overnight call rate held around 1.25%, vote 8–1 (Takata preferred 1.50%). ETF sales pace increased from approximately JPY 330bn/year to JPY 860bn/year starting Jan 2027. Provider 03:30 CET slot is approximate, not independently verified as official release time. No verified survey consensus or market-implied odds.',
 url:'https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261030a.pdf',
 status:'verified-primary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T03:15:00Z',force:true},
{day:'2026-10-30',time:'03:30',dateOverride:'2026-10-30T03:30:00+01:00',ccy:'JPY',
 match:/^Monetary Policy Statement(?: ·.*)?$/i,
 event:'BoJ Monetary Policy Statement · 30 Oct 2026 (published)',
 actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · BoJ official statement published · VERIFIED-PRIMARY',
 source:'Bank of Japan published Statement on Monetary Policy 30 Oct 2026, documenting the 1.25% hold, 8–1 vote and ETF-sale acceleration. Qualitative publication, not a separate numeric rate observation. Provider 03:30 CET slot is approximate.',
 url:'https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261030a.pdf',
 status:'verified-primary-publication',numericActualVerified:false,
 sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T03:15:00Z',force:true},
{day:'2026-10-30',time:'03:31',dateOverride:'2026-10-30T03:31:00+01:00',ccy:'JPY',
 match:/^BOJ Outlook Report(?: ·.*)?$/i,
 event:"BoJ Outlook Report · Oct 2026 (The Bank's View published)",
 actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · BoJ October Outlook published · VERIFIED-PRIMARY',
 source:'Bank of Japan October 2026 Outlook (The Bank\'s View) published 30 Oct: FY2027 core CPI (excluding fresh food) forecast 2.6% y/y, revised up 0.2pp from July; FY2026 2.5%, FY2028 2.0%. Price risks skewed to upside, economic risks broadly balanced. Qualitative report publication; forecast figures are BoJ projections, not a market consensus. Provider 03:31 CET slot is indicative only.',
 url:'https://www.boj.or.jp/en/mopo/outlook/gor2610a.pdf',
 status:'verified-primary-publication',numericActualVerified:false,
 sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
 verifiedAt:'2026-10-30T03:15:00Z',force:true},

// 30 Oct 2026: four contemporaneous releases independently read from the
// terminal's live FinancialJuice wire (29 Oct 23:50 UTC / 30 Oct 00:30 UTC).
// These are SECONDARY verified actuals, not primary publisher publications.
// Keep provider survey forecasts out of primary-verified consensus fields.
{day:'2026-10-30',time:'00:50',dateOverride:'2026-10-30T00:50:00+01:00',ccy:'JPY',
 match:/^(?:Prelim Industrial Production m\/m|Japanese Industrial Output Prelim)(?: ·.*)?$/i,
 event:'Prelim Industrial Production m/m · Sep 2026 (seasonally adjusted)',
 actual:'2.2%',previous:'-2.4%',forecast:'—',importance:'HIGH',
 label:'RELEASED · JPY industrial output +2.2% · SECONDARY VERIFIED',
 source:'FinancialJuice 29 Oct 2026 23:50:03 UTC: Japanese preliminary September industrial production +2.2% m/m SA, previous -2.4%; wire forecast +1.2% is not independently primary verified. METI original numeric release not yet independently retrieved.',
 url:'https://www.financialjuice.com/News/9828317/Japanese-Industrial-Output-Prelim-MoM-SA-Actual-22-Forecast-12-Previous--24.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T23:50:03Z',force:true},
{day:'2026-10-30',time:'00:50',dateOverride:'2026-10-30T00:50:00+01:00',ccy:'JPY',
 match:/^Retail Sales y\/y(?: ·.*)?$/i,
 event:'Retail Sales y/y · Sep 2026',
 actual:'2.3%',previous:'2.7%',forecast:'—',importance:'HIGH',
 label:'RELEASED · JPY retail sales +2.3% · SECONDARY VERIFIED',
 source:'FinancialJuice 29 Oct 2026 23:51:40 UTC: Japan September retail sales +2.3% y/y, previous +2.7%; reported poll +3.3% is secondary only. METI primary publication not independently retrieved.',
 url:'https://www.financialjuice.com/News/9828318/Japanese-Retail-Sales-YoY-Actual-23-Forecast-33-Previous-27.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T23:51:40Z',force:true},
{day:'2026-10-30',time:'01:30',dateOverride:'2026-10-30T01:30:00+01:00',ccy:'AUD',
 match:/^(?:PPI q\/q|Producer Price Indexes)(?: ·.*)?$/i,
 event:'PPI q/q · Q3 2026 (ABS Final Demand)',
 actual:'1.1%',previous:'1.3%',forecast:'—',importance:'HIGH',
 label:'RELEASED · AUD PPI +1.1% q/q · SECONDARY VERIFIED',
 source:'FinancialJuice 30 Oct 2026 00:30:01 UTC: Australia September-quarter producer price index +1.1% q/q, previous +1.3%. ABS confirms official 30 Oct 11:30 AEDT schedule, but September numeric release not independently retrievable when checked.',
 url:'https://www.financialjuice.com/News/9828356/Australian-PPI-QoQ-Actual-11-Forecast---Previous-13.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T00:30:01Z',force:true},
{day:'2026-10-30',time:'01:30',dateOverride:'2026-10-30T01:30:00+01:00',ccy:'AUD',
 match:/^Private Sector Credit m\/m(?: ·.*)?$/i,
 event:'Private Sector Credit m/m · Sep 2026',
 actual:'0.6%',previous:'0.6%',forecast:'—',importance:'MED',
 label:'RELEASED · AUD private credit +0.6% · SECONDARY VERIFIED',
 source:'FinancialJuice 30 Oct 2026 00:30:14 UTC: Australia September seasonally adjusted private-sector credit +0.6% m/m, previous +0.6%; reported poll +0.5% is secondary only. RBA original release not independently retrieved.',
 url:'https://www.financialjuice.com/News/9828358/Australian-Private-Sector-Credit-Actual-06-Forecast-05-Previous-06.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-30T00:30:14Z',force:true},
// 30 Oct 2026 00:30 CET (29 Oct 23:30 UTC): Japan releases appeared in
// FinancialJuice contemporaneous wire; official Japan statistical PDF had
// not yet updated when checked. Preserve SECONDARY verification, not primary.
// Forecasts are not independently validated and are not used as policy odds.
{day:'2026-10-30',time:'00:30',dateOverride:'2026-10-30T00:30:00+01:00',ccy:'JPY',
 match:/^Tokyo Core CPI y\/y(?: ·.*)?$/i,
 event:'Tokyo Core CPI y/y · Oct 2026 (ex fresh food)',
 actual:'2.6%',previous:'2.7%',forecast:'—',importance:'HIGH',
 label:'RELEASED · SECONDARY VERIFIED · PRIMARY SOURCE UNVERIFIED',
 source:'FinancialJuice 29 Oct 2026 23:30 UTC contemporaneous release: Tokyo core CPI October +2.6% y/y, matching reported poll 2.6%; previous +2.7%. Official Statistics Bureau publication not independently verified at entry time.',
 url:'https://www.financialjuice.com/News/9828288/Tokyo-Core-CPI-YoY-Actual-26-Forecast-26-Previous-27.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T23:30:03Z',force:true},
{day:'2026-10-30',time:'00:30',dateOverride:'2026-10-30T00:30:00+01:00',ccy:'JPY',
 match:/^Unemployment Rate(?: ·.*)?$/i,
 event:'Japan Unemployment Rate · Sep 2026 (seasonally adjusted)',
 actual:'2.4%',previous:'2.5%',forecast:'—',importance:'HIGH',
 label:'RELEASED · SECONDARY VERIFIED · PRIMARY SOURCE UNVERIFIED',
 source:'FinancialJuice 29 Oct 2026 23:30 UTC contemporaneous release: September seasonally adjusted unemployment 2.4%, poll 2.5%, previous 2.5%. Official Statistics Bureau publication not independently verified at entry time.',
 url:'https://www.financialjuice.com/News/9828289/Japanese-Unemployment-Rate-Actual-24-Forecast-25-Previous-25.aspx?xy=rss',
 status:'verified-secondary',sourcePublishedAt:'2026-10-30',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T23:30:04Z',force:true},
// ECB OCTOBER HOLD / 29 OCT 2026. Original ECB monetary policy decision now directly verified.
// Press conference is separate and remains LIVE / not final until Q&A reviewed.
{day:'2026-10-29',time:'14:15',dateOverride:'2026-10-29T14:15:00+01:00',ccy:'EUR',
 match:/^(?:ECB Rate Decision|Main Refinancing Rate|Deposit Facility Rate|ECB Deposit Rate)(?: ·.*)?$/i,
 event:'ECB Rate Decision · 29 Oct 2026 (hold)',
 actual:'Deposit 2.50% · MRO 2.65% · Marginal 2.90%',previous:'Deposit 2.50% · MRO 2.65%',forecast:'—',importance:'EXTREME',
 label:'RELEASED · ECB HOLD 2.50% · VERIFIED-PRIMARY',
 source:'European Central Bank official Monetary policy decisions, 29 Oct 2026: deposit facility 2.50%, main refinancing operations 2.65%, marginal lending facility 2.90%, all unchanged. Energy shock raises inflation risks and lowers growth outlook; no predetermined policy path. No independently verified consensus.',
 url:'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261029~9a493adf17.en.html',
 status:'verified-primary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T15:02:00Z',force:true},
{day:'2026-10-29',time:'15:00',dateOverride:'2026-10-29T15:00:00+01:00',ccy:'EUR',
 match:/^Monetary Policy Statement(?: ·.*)?$/i,
 event:'ECB Monetary Policy Statement · 29 Oct 2026 (published)',
 actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · ECB PRIMARY PUBLICATION · qualitative statement',
 source:'ECB official Monetary policy statement by Lagarde and Vujcic, 29 Oct 2026. Confirms policy hold, energy inflation upside risks, growth downside risks and data-dependent policy. This is a qualitative publication, not a numeric Actual.',
 url:'https://www.ecb.europa.eu/press/press_conference/monetary-policy-statement/2026/html/ecb.is261029~5c5ffe99e5.en.html',
 status:'verified-primary-publication',numericActualVerified:false,sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T15:02:00Z',force:true},

// ECB press conference began at the official 14:45 CET slot. The ECB published
// Lagarde/Vujcic's monetary policy statement from that press conference.
// This confirms the event/publication, NOT a reviewed full Q&A transcript.
{day:'2026-10-29',time:'14:45',dateOverride:'2026-10-29T14:45:00+01:00',ccy:'EUR',
 match:/^ECB Press Conference(?: ·.*)?$/i,
 event:'ECB Press Conference · 29 Oct 2026 (statement published)',
 actual:'Statement published · Q&A not independently reviewed',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · ECB PRIMARY STATEMENT · Q&A UNREVIEWED',
 source:'European Central Bank published Lagarde and Vujcic monetary policy statement for the 29 October 2026 14:45 CET press conference. Publication is confirmed; no claim of a fully reviewed Q&A or numeric Actual.',
 url:'https://www.ecb.europa.eu/press/press_conference/monetary-policy-statement/2026/html/ecb.is261029~5c5ffe99e5.en.html',
 status:'verified-primary-publication',numericActualVerified:false,sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T15:02:00Z',force:true},

// 29 Oct 2026 08:30 EDT / 13:30 CET: BEA GDP advance and September PCE.
// GDP +3.4% SAAR and final sales +4.9% directly verified in the BEA advance release.
// September PCE and personal income/outlays ARE directly verified from the
// BEA 29 Oct release. August comparison values follow BEA's revised table.
// No unverified market consensus or mechanical FX directional conclusion.
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^(?:Advance GDP q\/q|GDP.*Advance|Gross Domestic Product.*Advance|GDP q\/q)(?: ·.*)?$/i,
 event:'Advance GDP q/q · Q3 2026 (annualized, BEA primary)',
 actual:'3.4%',previous:'2.2%',forecast:'—',importance:'EXTREME',
 label:'RELEASED · GDP Q3 +3.4% annualized · VERIFIED-PRIMARY',
 source:'U.S. BEA GDP (Advance Estimate), 3rd Quarter 2026, released 29 Oct 08:30 EDT: real GDP +3.4% SAAR, Q2 +2.2%; real final sales to private domestic purchasers +4.9%. No unverified market consensus or automatic USD bias.',
 url:'https://www.bea.gov/news/2026/gdp-advance-estimate-3rd-quarter-2026',
 status:'verified-primary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T15:02:00Z',force:true},
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^Advance GDP Price Index q\/q(?: ·.*)?$/i,
 event:'Advance GDP Price Index q/q · Q3 2026 (publication verified; exact deflator unverified)',
 actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · BEA PRIMARY PUBLICATION · GDP deflator numeric unverified',
 source:'BEA GDP advance estimate was released 29 Oct 2026. It reports gross domestic purchases price index +3.0% SAAR, which is NOT the same measure as the GDP price index/implicit deflator. Exact matching GDP price index value is not verified and is intentionally omitted.',
 url:'https://www.bea.gov/news/2026/gdp-advance-estimate-3rd-quarter-2026',
 status:'verified-primary-publication',numericActualVerified:false,sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T15:02:00Z',force:true},
{day:'2026-10-29',time:'15:30',dateOverride:'2026-10-29T15:30:00+01:00',ccy:'USD',
 match:/^Natural Gas Storage(?: ·.*)?$/i,
 event:'Natural Gas Storage · week ending 23 Oct 2026 (EIA)',
 actual:'+80B',previous:'+77B',forecast:'—',importance:'HIGH',
 label:'RELEASED · EIA PRIMARY · +80 Bcf injection',
 source:'U.S. EIA Weekly Natural Gas Storage Report released 29 Oct 2026 10:30 EDT: Lower 48 stocks 3,724 Bcf as of 23 Oct, up 80 Bcf from 3,644 Bcf a week earlier; 38 Bcf above five-year average and 147 Bcf below year-ago. Forecast omitted because no primary-verified market consensus.',
 url:'https://ir.eia.gov/ngs/ngs.html',status:'verified-primary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T15:02:00Z',force:true},
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^(?:Core PCE Price Index m\/m|Core PCE m\/m|PCE Price Index excluding food and energy m\/m)(?: ·.*)?$/i,
 event:'Core PCE Price Index m/m · Sep 2026',
 actual:'0.3%',previous:'0.3%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Core PCE m/m +0.3% · VERIFIED-PRIMARY',
 source:'U.S. BEA Personal Income and Outlays, September 2026, published 29 Oct 08:30 EDT: core PCE +0.3% m/m in September; August revised +0.3% m/m in BEA comparison table. No verified consensus.',
 url:'https://www.bea.gov/news/2026/personal-income-and-outlays-september-2026',status:'verified-primary',sourcePublishedAt:'2026-10-29',
 releaseTimeVerified:true,verifiedAt:'2026-10-29T13:20:00Z',force:true},
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^(?:Core PCE Price Index y\/y|Core PCE y\/y|PCE Price Index excluding food and energy y\/y)(?: ·.*)?$/i,
 event:'Core PCE Price Index y/y · Sep 2026',
 actual:'3.1%',previous:'3.0%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Core PCE y/y +3.1% · VERIFIED-PRIMARY',
 source:'U.S. BEA Personal Income and Outlays, September 2026, published 29 Oct 08:30 EDT: core PCE +3.1% y/y; previous August +3.0% y/y corroborated by contemporaneous reports. No verified consensus.',
 url:'https://www.bea.gov/news/2026/personal-income-and-outlays-september-2026',status:'verified-primary',sourcePublishedAt:'2026-10-29',
 releaseTimeVerified:true,verifiedAt:'2026-10-29T13:20:00Z',force:true},
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^(?:PCE Price Index m\/m|Headline PCE m\/m|PCE m\/m)(?: ·.*)?$/i,
 event:'Headline PCE Price Index m/m · Sep 2026',
 actual:'0.5%',previous:'0.3%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Headline PCE m/m +0.5% · VERIFIED-PRIMARY',
 source:'U.S. BEA Personal Income and Outlays, September 2026, published 29 Oct 08:30 EDT: headline PCE +0.5% m/m in September; August +0.3% m/m in revised comparison table. No verified consensus.',
 url:'https://www.bea.gov/news/2026/personal-income-and-outlays-september-2026',status:'verified-primary',sourcePublishedAt:'2026-10-29',
 releaseTimeVerified:true,verifiedAt:'2026-10-29T13:20:00Z',force:true},
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^(?:PCE Price Index y\/y|Headline PCE y\/y|PCE y\/y)(?: ·.*)?$/i,
 event:'Headline PCE Price Index y/y · Sep 2026',
 actual:'3.6%',previous:'3.4%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Headline PCE y/y +3.6% · VERIFIED-PRIMARY',
 source:'U.S. BEA Personal Income and Outlays, September 2026, published 29 Oct 08:30 EDT: headline PCE +3.6% y/y; August +3.4% y/y corroborated by contemporaneous reports. No verified consensus.',
 url:'https://www.bea.gov/news/2026/personal-income-and-outlays-september-2026',status:'verified-primary',sourcePublishedAt:'2026-10-29',
 releaseTimeVerified:true,verifiedAt:'2026-10-29T13:20:00Z',force:true},
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^(?:Personal Income(?: m\/m)?|Personal Income Change)(?: ·.*)?$/i,
 event:'Personal Income m/m · Sep 2026',
 actual:'0.2%',previous:'0.3%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Personal Income +0.2% m/m · VERIFIED-PRIMARY',
 source:'U.S. BEA Personal Income and Outlays, September 2026, 29 Oct 08:30 EDT: personal income +$54.5bn (+0.2% m/m); August revised +0.3% in comparison table. No verified consensus.',
 url:'https://www.bea.gov/news/2026/personal-income-and-outlays-september-2026',status:'verified-primary',sourcePublishedAt:'2026-10-29',
 releaseTimeVerified:true,verifiedAt:'2026-10-29T13:20:00Z',force:true},
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^(?:Personal Spending(?: m\/m)?|Personal Consumption Expenditures(?: m\/m)?|Consumer Spending(?: m\/m)?)(?: ·.*)?$/i,
 event:'Personal Spending (current-dollar PCE) m/m · Sep 2026',
 actual:'0.5%',previous:'0.9%',forecast:'—',importance:'HIGH',
 label:'RELEASED · Personal Spending +0.5% m/m · VERIFIED-PRIMARY',
 source:'U.S. BEA Personal Income and Outlays, September 2026, 29 Oct 08:30 EDT: current-dollar personal consumption expenditures +$113.1bn (+0.5% m/m); August +0.9% in revised comparison table. Not the same as real PCE (+0.0% m/m). No verified consensus.',
 url:'https://www.bea.gov/news/2026/personal-income-and-outlays-september-2026',status:'verified-primary',sourcePublishedAt:'2026-10-29',
 releaseTimeVerified:true,verifiedAt:'2026-10-29T13:20:00Z',force:true},

// 29 Oct 2026 U.S. Department of Labor unemployment-insurance weekly claims.
// DOL release at 08:30 EDT: 194,000 initial claims for week ended 24 Oct,
// prior week revised to 195,000. The provider 198K forecast is not official.
{day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
 match:/^Unemployment Claims(?: ·.*)?$|^Initial Jobless Claims(?: ·.*)?$/i,
 event:'Initial Jobless Claims · week ending 24 Oct 2026',
 actual:'194K',previous:'195K',forecast:'—',importance:'MED',
 label:'RELEASED · DOL PRIMARY · 194K initial claims',
 source:'U.S. Department of Labor weekly unemployment insurance claims, 29 Oct 2026 08:30 EDT: seasonally adjusted initial claims 194,000 for week ended 24 Oct, down 1,000 from prior week revised 195,000 (previously reported 194,000); 4-week average 196,750. Provider forecast not independently verified.',
 url:'https://www.dol.gov/ui/data.pdf',
 status:'verified-primary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
 verifiedAt:'2026-10-29T12:32:00Z',force:true},
// 29 Oct 2026 Italy BTP 10-year auction: issuer PDF not directly retrievable yet.
// Two secondary publications identify 4.49% gross auction yield, 4.58% prior.
// Soldionline reports MEF fifth tranche ISIN IT0005729931, EUR 3.5bn allocated,
// EUR 5.45bn bids, 1.56 bid-to-cover, award price 96.48.
// Investing.com JP economic calendar separately lists 29 Oct actual 4.49%.
// Do not label this issuer-primary, and do not import a market consensus.
{day:'2026-10-29',time:'11:08',dateOverride:'2026-10-29T11:08:00+01:00',ccy:'EUR',
 match:/^Italian 10-y Bond Auction(?: ·.*)?$|^Italy 10-Year (?:BTP|Bond) Auction(?: ·.*)?$/i,
 event:'Italian 10-y BTP Auction · 29 Oct 2026 (IT0005729931)',
 actual:'4.49%',previous:'4.58%',forecast:'—',importance:'LOW',
 label:'RELEASED · BTP 10Y 4.49% · VERIFIED-SECONDARY',
 source:'Soldionline 29 Oct 2026 11:47 CET reporting MEF auction: fifth tranche IT0005729931, 10Y BTP 4.49% gross yield (prior 4.58%), EUR 3.5bn allocated, bid-cover 1.56; independently corroborated by Investing.com JP calendar. Original issuer auction result PDF not directly retrieved; provider 11:08 CET release slot unverified.',
 url:'https://www.soldionline.it/notizie/obbligazioni-italia/asta-btp-ottobre-2036-it0005729931-quinta-tranche',
 status:'verified-secondary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:false,
 verifiedAt:'2026-10-29T10:47:00Z',force:true},
// 29 Oct 2026 ISTAT September labour release. ISTAT's website explicitly warns that
// its page header/attachments still refer to August due to a publishing error;
// the corrected September text and series state unemployment was 6.3%, unchanged.
{day:'2026-10-29',time:'10:00',dateOverride:'2026-10-29T10:00:00+01:00',ccy:'EUR',
 match:/^Italian Monthly Unemployment Rate(?: ·.*)?$/i,
 event:'Italian Monthly Unemployment Rate · Sep 2026',
 actual:'6.3%',previous:'6.3%',forecast:'—',importance:'MED',
 label:'RELEASED · ISTAT PRIMARY · Sep unemployment 6.3% unchanged',
 source:'ISTAT Employment and unemployment, September 2026 (29 Oct): unemployment rate unchanged at 6.3%, youth rate 19.9%, employment rate 63.0%. Official page warns the header and old attachments still show August due to a technical issue; September figures are in the corrected release text. Provider previous 6.2% and consensus 6.2% not independently verified and not carried forward.',
 url:'https://www.istat.it/comunicato-stampa/occupati-e-disoccupati-dati-provvisori-settembre-2026/',
 status:'verified-primary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:false,
 verifiedAt:'2026-10-29T11:03:00Z',force:true},
  // 28 Oct 2026 FOMC: official Federal Reserve statement released 14:00 EDT / 19:00 CET.
  // The target range was HELD at 3.75–4.00% by 10–2; Cook and Hammack preferred +25bp.
  // Market consensus is not independently primary-verified. No fabricated live rate odds.
  {day:'2026-10-28',time:'19:00',dateOverride:'2026-10-28T19:00:00+01:00',ccy:'USD',
   match:/^(?:FOMC Rate Decision|Federal Funds Rate|Fed Rate Decision)(?: ·.*)?$/i,
   event:'FOMC Rate Decision · 28 Oct 2026 (10–2 hold)',
   actual:'3.75–4.00% HOLD',previous:'3.75–4.00%',forecast:'—',importance:'EXTREME',
   label:'RELEASED · FED PRIMARY · 10–2 HOLD at 3.75–4.00%',
   source:'Federal Reserve FOMC statement 28 Oct 2026 14:00 EDT: held target range at 3.75–4.00%, vote 10–2; Lisa D. Cook and Beth M. Hammack dissented in favour of a 25bp hike. Activity described as strong and inflation elevated. No independently verified market consensus.',
   url:'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm',
   status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
   verifiedAt:'2026-10-28T18:00:00Z',force:true},

  // Warsh's 28 Oct 14:30 ET press conference is confirmed as held by contemporaneous
  // time-stamped live reporting. The Federal Reserve webcast was announced, but
  // an official archived transcript/video was not independently retrieved here.
  // Treat as secondary confirmation of an event, never a numerical Actual.
  {day:'2026-10-28',time:'19:30',dateOverride:'2026-10-28T19:30:00+01:00',ccy:'USD',
   match:/^(?:FOMC Chair Press Conference|FOMC Press Conference|Fed Chair (?:Warsh )?Press Conference)(?: ·.*)?$/i,
   event:'FOMC Chair Press Conference · 28 Oct 2026 (Warsh)',
   actual:'Held',previous:'—',forecast:'—',importance:'HIGH',
   label:'RELEASED · WARSH PRESS CONFERENCE · secondary live coverage',
   source:'Kiplinger live FOMC coverage, 28 Oct 2026: time-stamped reporting of Chair Kevin Warsh answering press questions after the 14:30 ET conference began, including comments on the 2% inflation target, gradual disinflation and interest-rate sensitivity of AI investment. Secondary event confirmation; no numerical Actual, market consensus or live rate odds.',
   url:'https://www.kiplinger.com/investing/live/fed-meeting-updates-and-commentary-october-2026',
   status:'verified-secondary-publication',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
   numericActualVerified:false,verifiedAt:'2026-10-28T19:02:10Z',force:true},

  // The separate ForexFactory FOMC Statement publication row must not remain OVERDUE
  // after the Federal Reserve published the official policy statement at 14:00 EDT.
  {day:'2026-10-28',time:'19:00',dateOverride:'2026-10-28T19:00:00+01:00',ccy:'USD',
   match:/^FOMC Statement(?: ·.*)?$/i,event:'FOMC Statement · 28 Oct 2026',
   actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
   label:'RELEASED · FED PRIMARY · official FOMC statement published',
   source:'Federal Reserve 28 Oct 2026 official FOMC statement published 14:00 EDT: target range held at 3.75–4.00%, 10–2 vote. Qualitative statement publication, not a separate numerical Actual.',
   url:'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm',
   status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
   numericActualVerified:false,verifiedAt:'2026-10-28T18:00:00Z',force:true},
 // 28 Oct 2026 Bank of Canada official policy release, MPR projections and opening statement.
 // Numerical policy rate is primary verified; statement/report/conference are publication events, not scalar Actuals.
 {day:'2026-10-28',time:'14:45',dateOverride:'2026-10-28T14:45:00+01:00',ccy:'CAD',
  match:/^(?:Overnight Rate|Bank of Canada Rate Decision(?: & Monetary Policy Report)?)(?: ·.*)?$/i,
  event:'Bank of Canada Overnight Rate · 28 Oct 2026 (+25bp)',
  actual:'2.50%',previous:'2.25%',forecast:'—',importance:'EXTREME',
  label:'RELEASED · BoC HIKE +25bp to 2.50% · OFFICIAL PRIMARY',
  source:'Bank of Canada 28 Oct 2026 official policy statement: target overnight rate raised 25bp to 2.50% (Bank Rate 2.75%; deposit rate 2.45%). Previous target 2.25%. Market consensus not independently verified.',
  url:'https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-10-28T15:38:00Z',force:true},
 {day:'2026-10-28',time:'14:45',dateOverride:'2026-10-28T14:45:00+01:00',ccy:'CAD',
  match:/^BOC Rate Statement(?: ·.*)?$/i,
  event:'BOC Rate Statement · 28 Oct 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · BoC policy statement · OFFICIAL PRIMARY',
  source:'Bank of Canada official policy announcement, 28 Oct 2026: 25bp hike to 2.50%; policy discussion warns of persistence of energy-led inflation. This is a qualitative publication, not a single numerical statement Actual.',
  url:'https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',
  releaseTimeVerified:true,numericActualVerified:false,
  verifiedAt:'2026-10-28T15:38:00Z',force:true},
 {day:'2026-10-28',time:'14:45',dateOverride:'2026-10-28T14:45:00+01:00',ccy:'CAD',
  match:/^BOC Monetary Policy Report(?: ·.*)?$/i,
  event:'BOC Monetary Policy Report · Oct 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · BoC October MPR · OFFICIAL PRIMARY',
  source:'Bank of Canada October 2026 MPR projections Table 2: annual GDP 2026 1.0% (July 0.7%), CPI 2027 3.1% (July 2.0%), 2027/28 GDP 2.0%. Report publication is qualitative; forecast figures are separate metrics.',
  url:'https://www.bankofcanada.ca/publications/mpr/mpr-2026-10-28/projections/',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',
  releaseTimeVerified:true,numericActualVerified:false,
  verifiedAt:'2026-10-28T15:38:00Z',force:true},
 {day:'2026-10-28',time:'15:30',dateOverride:'2026-10-28T15:30:00+01:00',ccy:'CAD',
  match:/^BOC Press Conference(?: ·.*)?$|^Bank of Canada Press Conference(?: ·.*)?$/i,
  event:'BOC Press Conference · Oct 28 (Macklem / Rogers)',
  actual:'Opening statement published',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · BoC press conference opening statement · OFFICIAL PRIMARY',
  source:'Bank of Canada official opening statement dated 28 Oct 2026 and webcast listing for 10:30 ET (15:30 CET). Macklem says further tightening may be required, but future decisions will be meeting by meeting. No numeric conference Actual or independently verified exact start time.',
  url:'https://www.bankofcanada.ca/2026/10/opening-statement-2026-10-28/',
  status:'verified-primary-publication',sourcePublishedAt:'2026-10-28',
  releaseTimeVerified:false,numericActualVerified:false,
  verifiedAt:'2026-10-28T15:38:00Z',force:true},
 // 28 Oct 2026 EIA weekly commercial crude excluding SPR. Official JSON
 // 23 Oct 410,625 thousand bbl minus 16 Oct 412,517 thousand = -1,892 thousand bbl.
 // This is the primary Actual; no independently verified survey consensus.
 {day:'2026-10-28',time:'15:30',dateOverride:'2026-10-28T15:30:00+01:00',ccy:'USD',
  match:/^(?:EIA · )?Crude Oil Inventories(?: ·.*)?$/i,
  event:'Crude Oil Inventories · EIA week ending 23 Oct',
  actual:'-1.892M',previous:'-3.060M',forecast:'—',importance:'HIGH',
  label:'RELEASED · EIA PRIMARY · crude draw 1.892M barrels',
  source:'U.S. EIA Weekly Petroleum Status Report JSON, released 28 Oct 2026 10:30 ET: commercial crude stocks excluding SPR 410.625M barrels for week ended 23 Oct versus 412.517M for 16 Oct, a 1.892M draw. Prior weekly draw 3.060M. Secondary survey estimate +0.1M not promoted to verified consensus.',
  url:'https://ir.eia.gov/wpsr/psw00.json',status:'verified-primary',sourcePublishedAt:'2026-10-28',
  releaseTimeVerified:true,verifiedAt:'2026-10-28T15:38:00Z',force:true},
 // 28 Oct 2026 UK Budget: contemporary Press Association reporting at 13:17 UTC
 // confirms the Chancellor's statement and publication of the OBR forecasts.
 // The original OBR tables were not independently retrieved. This is a
 // qualitative RELEASED marker, NOT a verified numerical Actual or consensus.
 // Parliament's 13:30 CET slot is approximate, not an issuer-confirmed time.
 {day:'2026-10-28',time:'13:30',dateOverride:'2026-10-28T13:30:00+01:00',ccy:'GBP',
  match:/^(?:Annual Budget Release|Budget Statement|Autumn Budget|UK Budget)(?:.*)$/i,
  event:'UK Budget Statement & OBR Forecast · 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'EXTREME',
  label:'RELEASED · UK Budget and OBR forecast · secondary publication',
  source:'Press Association / Irish News, 28 Oct 2026 13:17 GMT, reports Chancellor John Healey delivered the Budget and OBR published the 2026 forecast; Reuters independently reports the Chancellor\'s £15bn fiscal headroom statement. Primary OBR tables not independently retrieved; numeric Actual intentionally omitted.',
  url:'https://www.irishnews.com/news/uk/uk-growth-forecast-slashed-to-1-for-next-year-amid-iran-war-impact-ICBUG53KTFMZBIR7C3USD35V7E/',
  status:'verified-secondary-publication',sourcePublishedAt:'2026-10-28',
  releaseTimeVerified:false,numericActualVerified:false,
  verifiedAt:'2026-10-28T13:17:00Z',force:true},
 // 28 Oct 2026 08:30 EDT: official advance September wholesale inventories.
 // Census CB26-177: +0.6% m/m, August +0.5% unrevised; do not carry FF +0.7% previous.
 {day:'2026-10-28',time:'13:30',dateOverride:'2026-10-28T13:30:00+01:00',ccy:'USD',
  match:/^Prelim(?:inary)? Wholesale Inventories(?: m\/m)?(?: ·.*)?$|^Advance Wholesale Inventories/i,
  event:'Prelim Wholesale Inventories m/m · Sep (Census)',actual:'+0.6%',previous:'+0.5% (unrevised)',forecast:'—',importance:'LOW',
  label:'RELEASED · Census CB26-177 PRIMARY · wholesale +0.6% m/m',
  source:'U.S. Census Bureau Advance Economic Indicators September 2026, CB26-177, 28 Oct 2026: September advance wholesale inventories $1,011.5bn, +0.6% m/m (+7.4% y/y); August monthly increase unrevised at +0.5%. Provider previous +0.7% superseded; market consensus not independently verified.',
  url:'https://www.census.gov/econ/indicators/current/index.html',status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-10-28T12:30:00Z',force:true},

 // 28 Oct 2026 08:30 EDT / 13:30 CET: Census advance September trade and inventories.
 // Official CB26-177 reports a $134.9bn goods deficit versus $132.1bn revised in August.
 // Provider prior -132.6B was superseded by the publisher's revised August figure.
 // No independently verified market consensus; never invent forecast or rate repricing.
 {day:'2026-10-28',time:'13:30',dateOverride:'2026-10-28T13:30:00+01:00',ccy:'USD',
  match:/^(?:Advance )?(?:Goods )?Trade Balance(?: ·.*)?$|^Advance Economic Indicators/i,
  event:'Advance Goods Trade Balance · Sep',actual:'-134.9B',previous:'-132.1B revised',forecast:'—',importance:'HIGH',
  label:'RELEASED · Census CB26-177 PRIMARY · -134.9B goods deficit',
  source:'U.S. Census Bureau Advance Economic Indicators September 2026, CB26-177, 28 Oct 2026: goods deficit $134.9bn, up $2.8bn from August revised $132.1bn; exports $209.2bn (+$5.3bn), imports $344.1bn (+$8.1bn). Pre-release provider previous $132.6bn superseded by Census revision. Market consensus not independently verified.',
  url:'https://www.census.gov/econ/indicators/current/index.html',status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-10-28T12:30:00Z',force:true},

 // 28 Oct 2026 10-year Bund reopening DE000BU2Z072: Deutsche Finanzagentur
 // independently published the auction results: average yield 3.37%,
 // bid-to-cover 1.1; previous 30 Sep yield 3.58% and cover 1.2.
 // Calendar's exact result slot comes from ForexFactory, not the issuer.
 {day:'2026-10-28',time:'11:32',dateOverride:'2026-10-28T11:32:00+01:00',ccy:'EUR',
  match:/^German 10-y Bond Auction(?: ·.*)?$|^Germany 10-Year (?:Bund|Bond) Auction(?: ·.*)?$/i,
  event:'German 10-y Bond Auction · 28 Oct (DE000BU2Z072)',
  actual:'3.37%',previous:'3.58%',forecast:'—',importance:'LOW',
  label:'RELEASED · Bund 3.37% yield / 1.1 bid-cover · PRIMARY',
  source:'Deutsche Finanzagentur official auction results, 28 Oct 2026, ISIN DE000BU2Z072: average yield 3.37%, weighted average price 96.95, cover 1.1, allotment EUR 3,890m; prior 30 Sep yield 3.58%, cover 1.2. 11:32 CET calendar time is provider-reported, not issuer-verified.',
  url:'https://www.deutsche-finanzagentur.de/bundeswertpapiere/emissionen/emissionsergebnisse',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:false,
  verifiedAt:'2026-10-28T11:22:00Z',force:true},

 // 28 Oct 2026 UBS-CFA October survey: -15.3 vs +2.6 in September.
 // Swiss Keystone-SDA dispatch at 10:19 CET cites UBS; TradingEconomics
 // independently reports the same result. Original UBS October PDF has not
 // been retrieved, so classify as SECONDARY, not PRIMARY.
 // The exact 10:00 CET scheduled slot is calendar-sourced, not issuer verified.
 {day:'2026-10-28',time:'10:00',dateOverride:'2026-10-28T10:00:00+01:00',ccy:'CHF',
  match:/^(?:UBS Economic Expectations|ZEW Expectations|(?:Swiss )?Economic Sentiment Index)(?: ·.*)?$/i,
  event:'UBS Economic Expectations · Oct (UBS-CFA survey)',
  actual:'-15.3',previous:'2.6',forecast:'—',importance:'LOW',
  label:'RELEASED · UBS-CFA -15.3 · secondary verified',
  source:'Keystone-SDA / Nau.ch 28 Oct 2026 10:19 CET, citing UBS: October UBS-CFA expectations -15.3, September +2.6 (down 17.9 points); independently corroborated by TradingEconomics. Original UBS October bulletin not independently retrieved.',
  url:'https://www.nau.ch/news/wirtschaft/konjunkturerwartungen-von-analysten-und-okonomen-truben-sich-ein-67194322',
  status:'verified-secondary',sourcePublishedAt:'2026-10-28',
  releaseTimeVerified:false,verifiedAt:'2026-10-28T09:19:00Z',force:true},

 // 23 Dec 2026: AWP/Cash.ch and Keystone-SDA report the UBS-CFA December
 // indicator at 9.8 (November 2.3). The 10:00 CET calendar slot is provider-sourced;
 // the publication itself was reported at 10:30 CET.
 {day:'2026-12-23',time:'10:00',dateOverride:'2026-12-23T10:00:00+01:00',ccy:'CHF',
  match:/^(?:UBS Economic Expectations|ZEW Expectations|(?:Swiss )?Economic Sentiment Index)(?: ·.*)?$/i,
  event:'UBS Economic Expectations · Dec 2026 (UBS-CFA survey)',
  actual:'9.8',previous:'2.3',forecast:'—',importance:'LOW',
  label:'RELEASED · UBS-CFA 9.8 · secondary verified',
  source:'AWP/Cash.ch 23 Dec 2026 10:30 CET, citing UBS: UBS-CFA expectations rose to 9.8 from 2.3 in November; Keystone-SDA / Nau.ch independently corroborated the result. Survey ran 10–17 Dec with 51 analysts; no consensus asserted.',
  url:'https://www.cash.ch/news/konjunkturerwartungen-hellen-sich-auf-994673',
  status:'verified-secondary',sourcePublishedAt:'2026-12-23T09:30:00Z',
  releaseTimeVerified:false,verifiedAt:'2026-12-23T09:30:00Z',force:true},

 // 28 Oct 2026 08:00 CET: November German consumer climate was published.
 // FinancialJuice reported -30.8 vs -30.6 prior at 07:00 UTC.
 // NIM's official schedule confirms the release time, but the original NIM
 // numeric bulletin was not independently accessible at verification.
 // Do not upgrade this to primary or carry the wire forecast as verified consensus.
 {day:'2026-10-28',time:'08:00',dateOverride:'2026-10-28T08:00:00+01:00',ccy:'EUR',
  match:/^German GfK Consumer (?:Climate|Sentiment)(?: ·.*)?$/i,
  event:'German GfK Consumer Climate · Nov 2026 (NIM/GfK)',
  actual:'-30.8',previous:'-30.6',forecast:'—',importance:'MED',
  label:'RELEASED · GfK -30.8 · FinancialJuice secondary',
  source:'FinancialJuice 28 Oct 2026 07:00 UTC reported German GfK Consumer Sentiment -30.8, previous -30.6. NIM confirms 28 Oct 08:00 CET scheduled publication; NIM numeric bulletin not independently verified.',
  url:'https://www.financialjuice.com/News/9824507/German-GfK-Consumer-Sentiment-Actual--308-Forecast--303-Previous--306.aspx?xy=rss',
  status:'verified-secondary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-10-28T07:00:00Z',force:true},

 // 28 Oct 2026 14:00 NZDT / 02:00 CET: RBNZ official primary release.
 // The MPC unexpectedly held 2.75% by a 4–3 vote (3 voted for +25bp).
 // Market expectations of a hike to 3.00% are pre-release SECONDARY context,
 // not live rate probabilities or a verified uniform consensus.
 {day:'2026-10-28',time:'02:00',dateOverride:'2026-10-28T02:00:00+01:00',ccy:'NZD',
  match:/^(?:RBNZ (?:Official Cash Rate|OCR|Rate Decision)|Official Cash Rate|OCR Decision)(?:.*)$/i,
  event:'RBNZ OCR · 28 Oct 2026 (4–3 hold)',actual:'2.75% HOLD (4–3)',previous:'2.75%',forecast:'3.00% (pre-release market expectation)',
  importance:'EXTREME',label:'RELEASED · RBNZ PRIMARY · 4–3 hold; 3 favoured +25bp',
  source:'Reserve Bank of New Zealand Monetary Policy Review 28 Oct 2026: 4–3 hold at 2.75%; three favoured hike to 3.00%; next review 9 Dec 2026',
  url:'https://www.rbnz.govt.nz/news-and-events/news/2026/10/ocr-held-at-2-75-percent',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-10-28T01:00:00Z',force:true},

 // ForexFactory lists the separate qualitative RBNZ Rate Statement as its own
 // calendar event. The OCR result overlay above must NOT consume this row;
 // otherwise LIVE retains a false OVERDUE even after the official MPR is out.
 // The published statement is not a second numeric rate decision.
 {day:'2026-10-28',time:'02:00',dateOverride:'2026-10-28T02:00:00+01:00',ccy:'NZD',
  match:/^RBNZ Rate Statement(?:.*)?$/i,
  event:'RBNZ Rate Statement · Oct 28 (Monetary Policy Review)',actual:'Published',previous:'—',forecast:'—',
  importance:'EXTREME',label:'RELEASED · official RBNZ Monetary Policy Review publication',
  source:'Reserve Bank of New Zealand · Monetary Policy Review and MPC Record of Meeting, 28 Oct 2026; OCR held at 2.75% by 4–3',
  url:'https://www.rbnz.govt.nz/news-and-events/news/2026/10/ocr-held-at-2-75-percent',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  numericActualVerified:false,verifiedAt:'2026-10-28T01:00:00Z',force:true},

 // 28 Oct 2026 15:00 NZDT / 03:00 CET: RBNZ's separately scheduled
 // press conference was held. Contemporary reports quote Governor Breman
 // speaking at the conference. This is SECONDARY confirmation of the event,
 // not a primary video/transcript or a second numerical policy decision.
 {day:'2026-10-28',time:'03:00',dateOverride:'2026-10-28T03:00:00+01:00',ccy:'NZD',
  match:/^RBNZ Press Conference(?:.*)?$/i,
  event:'RBNZ Press Conference · 28 Oct (Breman remarks)',
  actual:'Held · remarks reported',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · media conference held · secondary reporting',
  source:'RBNZ official 28 Oct MPR schedule confirms 3pm NZDT press conference; contemporaneous 28 Oct InvestingLive report quotes Governor Breman at the conference. Primary transcript/recording not independently verified.',
  url:'https://investinglive.com/central-banks/rbnz-s-breman-more-hikes-likely-at-coming-meetings-possibly-into-restrictive-territory/',
  status:'verified-secondary-publication',sourcePublishedAt:'2026-10-28',
  releaseTimeVerified:true,numericActualVerified:false,
  verifiedAt:'2026-10-28T02:42:09Z',force:true},

 // 28 Oct 2026 RBA Governor Bullock scheduled remarks: FinancialJuice
 // carried contemporaneous remarks from 00:17-00:20 UTC. This verifies
 // publication of comments, NOT an RBA decision or primary transcript.
 {day:'2026-10-28',time:'01:15',dateOverride:'2026-10-28T01:15:00+01:00',ccy:'AUD',
  match:/^RBA Gov(?:ernor)? Bullock Speaks(?: ·.*)?$/i,
  event:'RBA Gov Bullock Speaks · Oct 28 (wire comments)',
  actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · Bullock inflation outlook remarks · secondary publication',
  source:'FinancialJuice 28 Oct 2026 00:19 UTC reporting Governor Bullock: inflation will likely exceed August base case; no primary RBA transcript independently retrieved',
  url:'https://www.financialjuice.com/News/9823986/RBA-governor-Bullock-Inflation-will-likely-exceed-August-base-case.aspx?xy=rss',
  status:'verified-secondary-publication',sourcePublishedAt:'2026-10-28',releaseTimeVerified:false,
  numericActualVerified:false,verifiedAt:'2026-10-28T00:19:17Z',force:true},

 // ABS September 2026 monthly all-groups CPI +0.8% m/m, released
 // 28 Oct 00:30 UTC. ABS September 2026 official release is now independently verified.
 {day:'2026-10-28',time:'01:30',dateOverride:'2026-10-28T01:30:00+01:00',ccy:'AUD',
  match:/^CPI m\/m(?: ·.*)?$/i,
  event:'CPI m/m · Sep (ABS Australia)',actual:'+0.8%',previous:'—',forecast:'—',
  importance:'HIGH',label:'RELEASED · monthly CPI +0.8% · ABS primary verified',
  source:'Australian Bureau of Statistics · September 2026 CPI · original all-groups monthly change +0.8% (not seasonally adjusted)',
  url:'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia/latest-release',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-10-28T00:30:04Z',force:true},

 // September MONTHLY trimmed mean CPI +0.3% m/m; do not confuse with
 // Q3 trimmed mean +1.0% q/q or 3.7% y/y (different frequencies).
 {day:'2026-10-28',time:'01:30',dateOverride:'2026-10-28T01:30:00+01:00',ccy:'AUD',
  match:/^Trimmed Mean CPI m\/m(?: ·.*)?$/i,
  event:'Trimmed Mean CPI m/m · Sep (ABS Australia)',actual:'+0.3%',previous:'+0.2%',forecast:'—',
  importance:'HIGH',label:'RELEASED · trimmed mean +0.3% m/m · ABS primary verified',
  source:'Australian Bureau of Statistics · September 2026 CPI · trimmed mean +0.3% m/m seasonally adjusted',
  url:'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia/latest-release',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-10-28T00:30:05Z',force:true},

 // 28 Oct 2026 11:30 AEDT ABS September CPI publication. The ABS September primary release is independently available and confirms MONTHLY headline NSA
 // CPI +4.3% y/y (August +4.0%). Do NOT confuse with Q3 CPI +3.9% y/y
 // (separate quarterly/seasonally adjusted headline in newswire).
 // Trimmed mean monthly 3.6% y/y; Q3 trimmed mean 3.7% y/y.
 // All three numeric readings now have ABS PRIMARY provenance.
 {day:'2026-10-28',time:'01:30',dateOverride:'2026-10-28T01:30:00+01:00',ccy:'AUD',
  match:/^(?:CPI y\/y|Monthly CPI|Consumer Price Index|Australia CPI)(?: ·.*)?$/i,
  event:'CPI y/y · Sep (ABS Australia, monthly headline NSA)',actual:'4.3%',previous:'4.0%',forecast:'—',
  importance:'HIGH',label:'RELEASED · monthly headline 4.3% · ABS primary verified',
  source:'Australian Bureau of Statistics · September 2026 CPI · monthly headline NSA +4.3% y/y (Aug +4.0%); distinct from quarterly figures',
  url:'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia/latest-release',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-10-28T00:30:04Z',force:true},

 // 27 Oct 2026 API WSB: a 20:46:32 UTC FinancialJuice wire reports
 // the API crude-stock component at -2.031M (prior -4.930M).
 // This is SECONDARY evidence of publication, not primary access to the
 // subscription-only multi-metric WSB. Do not imply all product stocks are
 // verified or substitute the crude component for the whole report.
 {day:'2026-10-27',time:'21:30',dateOverride:'2026-10-27T21:30:00+01:00',ccy:'USD',
  match:/^API Weekly Statistical Bulletin(?: ·.*)?$/i,
  event:'API Weekly Statistical Bulletin · Oct 27 (crude highlight secondary)',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · crude stocks -2.031M (FinancialJuice secondary)',
  source:'FinancialJuice 27 Oct 2026 20:46:32 UTC: API crude stock change -2.031M vs previous -4.930M; full WSB subscription-only, other products not verified',
  url:'https://www.financialjuice.com/News/9823764/US-API-Crude-Stock-Change-Actual--2031M-Forecast-08M-Previous--493M.aspx?xy=rss',
  status:'verified-secondary-publication',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  numericActualVerified:false,verifiedAt:'2026-10-27T20:46:32Z',force:true},

 // 22 Dec 2026 API WSB: the public Investing.com crude-stock component now shows an Actual
 // of +2.484M for the 22 Dec release. This confirms publication of the component only;
 // the full multi-metric WSB remains subscription-only, so do not expose +2.484M as
 // the Actual for the whole bulletin.
 {day:'2026-12-22',time:'22:30',dateOverride:'2026-12-22T22:30:00+01:00',ccy:'USD',
  match:/^API Weekly Statistical Bulletin(?: ·.*)?$/i,
  event:'API Weekly Statistical Bulletin · Dec 22 (crude highlight secondary)',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · crude stocks +2.484M (Investing.com secondary)',
  source:'Investing.com 22 Dec 2026 21:30 UTC: API Weekly Crude Oil Stock Actual +2.484M vs previous -1.432M. API full WSB remains subscription-only; only publication of the crude-stock component is confirmed, not the full-report contents.',
  url:'https://uk.investing.com/economic-calendar/api-weekly-crude-oil-stock-656',
  status:'verified-secondary-publication',sourcePublishedAt:'2026-12-22T21:30:00Z',releaseTimeVerified:true,
  numericActualVerified:false,verifiedAt:'2026-12-22T21:30:00Z',force:true},

 // S&P Dow Jones Indices primary release, 27 Oct 2026 09:00 EDT / 14:00 CET.
 // August 20-city NSA annual change +2.7% vs July +2.5%.
 // This is NOT the national Case-Shiller (+2.1%) or FHFA (+2.4%) index.
 // Consensus is not independently verified; leave forecast blank.
 {day:'2026-10-27',time:'14:00',dateOverride:'2026-10-27T14:00:00+01:00',ccy:'USD',
  match:/S&P\/CS Composite-20 HPI|Case-Shiller.*(?:20|Composite)/i,
  event:'S&P/CS Composite-20 HPI y/y · Aug',actual:'2.7%',previous:'2.5%',forecast:'—',
  importance:'MED',label:'Released · S&P DJI verified primary · 20-city NSA y/y',
  source:'S&P Dow Jones Indices · S&P Cotality Case-Shiller August 2026 report, 27 Oct 09:00 EDT',
  url:'https://www.spglobal.com/spdji/en/index-announcements/article/sp-cotality-case-shiller-index-reports-annual-gain-in-august-2026/',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T15:27:00Z',force:true},

 // Census September 2026 durable goods: official 27 Oct 08:30 EDT / 13:30 CET.
 // Headline 1.8% includes a 28.4% rise in civilian aircraft orders;
 // business equipment proxy excluding aircraft eased to 0.5% from 1.6%.
 // No independently verified uniform market consensus: keep forecast blank.
 {day:'2026-10-27',time:'13:30',dateOverride:'2026-10-27T13:30:00+01:00',ccy:'USD',
  match:/^(?:(?:US|U\.S\.)\s+)?Durable Goods(?: Orders)?(?: m\/m)?(?: \u00b7.*)?$/i,
  event:'Durable Goods Orders m/m · Sep',actual:'+1.8%',previous:'+0.1% rev.',forecast:'—',
  importance:'HIGH',label:'Released · Census verified primary · aircraft-led; no structural repricing',
  source:'U.S. Census Bureau · September 2026 advance durable goods orders, 27 Oct 2026 08:30 EDT',
  url:'https://www.census.gov/manufacturing/m3/adv/pdf/durgd.pdf',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T13:07:00Z',force:true},
 {day:'2026-10-27',time:'13:30',dateOverride:'2026-10-27T13:30:00+01:00',ccy:'USD',
  match:/^(?:Core Durable Goods(?: Orders)?|Durable Goods (?:Ex|Excluding) Transportation)(?: m\/m)?(?: \u00b7.*)?$/i,
  event:'Core Durable Goods ex Transportation m/m · Sep',actual:'+0.5%',previous:'+0.3%',forecast:'—',
  importance:'HIGH',label:'Released · Census verified primary · modest ex-transport growth',
  source:'U.S. Census Bureau · September 2026 advance durable goods orders, 27 Oct 2026',
  url:'https://www.census.gov/manufacturing/m3/adv/pdf/durgd.pdf',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T13:07:00Z',force:true},
 {day:'2026-10-27',time:'13:30',dateOverride:'2026-10-27T13:30:00+01:00',ccy:'USD',
  match:/^(?:Core Capital Goods(?: Orders)?|Nondefense Capital Goods(?: Orders)? Excluding Aircraft)(?: m\/m)?(?: \u00b7.*)?$/i,
  event:'Core Capital Goods Orders ex Aircraft m/m · Sep',actual:'+0.5%',previous:'+1.6%',forecast:'—',
  importance:'HIGH',label:'Released · Census verified primary · capex proxy decelerated',
  source:'U.S. Census Bureau · September 2026 nondefense capital goods excluding aircraft, 27 Oct',
  url:'https://www.census.gov/manufacturing/m3/adv/pdf/durgd.pdf',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T13:07:00Z',force:true},
 // Census/HUD September 2026 new residential sales, 27 Oct 10:00 EDT.
 // 676K SAAR vs revised August 680K; -0.6% m/m is NOT statistically
 // significant (90% CI ±13.8 percentage points). September 2025 714K.
 {day:'2026-10-27',time:'15:00',dateOverride:'2026-10-27T15:00:00+01:00',ccy:'USD',
  match:/^(?:New Home Sales|New Residential Sales)(?: ·.*)?$/i,
  event:'New Home Sales · Sep (Census/HUD, SAAR)',actual:'676K',previous:'680K revised',forecast:'—',
  importance:'HIGH',label:'Released · Census verified primary · -0.6% m/m statistically insignificant',
  source:'U.S. Census Bureau and HUD · New Residential Sales September 2026, 27 Oct, CB26-174',
  url:'https://www.census.gov/construction/nrs/current/index.html',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T14:00:00Z',force:true},
 // 27 Oct 10:00 EDT / 15:00 CET: October US consumer confidence.
 // The Conference Board original report revises September to 84.2;
 // the ForexFactory pre-release prior of 81.9 is not the current vintage.
 {day:'2026-10-27',time:'15:00',dateOverride:'2026-10-27T15:00:00+01:00',ccy:'USD',
  match:/^(?:CB Consumer Confidence|Conference Board.*Consumer Confidence)(?: ·.*)?$/i,
  event:'Conference Board Consumer Confidence · Oct',actual:'91.7',previous:'84.2 revised',forecast:'—',
  importance:'HIGH',label:'Released · Conference Board verified primary · +7.5 points',
  source:'The Conference Board · U.S. Consumer Confidence October 2026, released 27 Oct 10:00 EDT',
  url:'https://www.conference-board.org/topics/consumer-confidence/',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T14:00:00Z',force:true},
 // Richmond Fed October manufacturing survey: composite -2 unchanged.
 // New orders -8 (Sep -6), employment 3 (Sep 7), shipments 0 (Sep -5).
 {day:'2026-10-27',time:'15:00',dateOverride:'2026-10-27T15:00:00+01:00',ccy:'USD',
  match:/^(?:Richmond Manufacturing Index|Richmond Fed Manufacturing(?: Index)?)(?: ·.*)?$/i,
  event:'Richmond Fed Manufacturing Index · Oct',actual:'-2',previous:'-2',forecast:'—',
  importance:'MED',label:'Released · Richmond Fed verified primary · unchanged',
  source:'Federal Reserve Bank of Richmond · October 2026 Fifth District Manufacturing Survey, 27 Oct',
  url:'https://www.richmondfed.org/region_communities/regional_data_analysis/business_surveys/manufacturing',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T14:00:00Z',force:true},
 // 27 Oct ADP NER Pulse: company-issued release, 08:15 EDT / 13:15 CET.
 // 16,750 is the four-week moving average of estimated weekly private job gains
 // for the four weeks ending 10 Oct, NOT the change in one isolated week.
 // The current release revises the 3 Oct comparison row to 17,500.
 {day:'2026-10-27',time:'13:15',dateOverride:'2026-10-27T13:15:00+01:00',ccy:'USD',
  match:/^ADP Weekly Employment Change(?: ·.*)?$/i,
  event:'ADP NER Pulse · 4-week avg weekly private job gains (through 10 Oct)',actual:'+16.75K/week',previous:'+17.50K/week (revised)',forecast:'—',
  importance:'MED',label:'Released · ADP verified primary · preliminary 4-week moving average',
  source:'ADP Inc. · NER Pulse preliminary estimate issued 27 Oct 2026 08:15 EDT',
  url:'https://www.prnewswire.com/news-releases/adp-national-employment-report-preliminary-estimate-for-october-10-2026-302920098.html',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T12:15:00Z',force:true},
 // FHFA August 2026 purchase-only seasonally adjusted HPI, 27 Oct 09:00 EDT.
 // Monthly +0.3%, prior July revised from +0.3% to +0.2%; 12-month +2.4%.
 {day:'2026-10-27',time:'14:00',dateOverride:'2026-10-27T14:00:00+01:00',ccy:'USD',
  match:/^(?:HPI m\/m|FHFA.*(?:House Price|HPI)|House Price Index m\/m)(?: ·.*)?$/i,
  event:'FHFA House Price Index m/m · Aug (SA purchase-only)',actual:'+0.3%',previous:'+0.2% revised',forecast:'—',
  importance:'MED',label:'Released · FHFA verified primary · +2.4% y/y',
  source:'Federal Housing Finance Agency · August 2026 Monthly HPI, released 27 Oct 2026',
  url:'https://www.fhfa.gov/document/d/hpi/fhfa-hpi-monthly-october-2026',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T13:00:00Z',force:true},
 // ECB September 2026 monetary developments: official primary release, 27 Oct.
 // IMPORTANT: ForexFactory 'Private Loans y/y' tracks the household-lending
 // headline (3.1%); do not confuse it with adjusted loans to ALL private
 // sector borrowers (4.3%). The ECB publishes both measures.
 // Market consensus is not independently verified; leave forecast blank.
 {day:'2026-10-27',time:'10:00',dateOverride:'2026-10-27T10:00:00+01:00',ccy:'EUR',
  match:/^(?:M3 Money Supply|Money Supply M3|Euro Area M3)(?:.*)?$/i,
  event:'M3 Money Supply y/y · Sep',actual:'3.5%',previous:'3.5%',forecast:'—',
  importance:'MED',label:'Released · ECB verified primary · unchanged m/m in annual rate',
  source:'European Central Bank · Monetary developments in the euro area: September 2026, 27 Oct',
  url:'https://www.ecb.europa.eu/press/stats/md/html/ecb.md2609~dd1bf1b2e4.it.html',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T12:12:00Z',force:true},
 {day:'2026-10-27',time:'10:00',dateOverride:'2026-10-27T10:00:00+01:00',ccy:'EUR',
  match:/^(?:Private Loans|Loans to Private Sector|EZ Private Loans)(?:.*)?$/i,
  event:'Private Loans y/y · Sep (ECB household loans)',actual:'3.1%',previous:'3.1%',forecast:'—',
  importance:'MED',label:'Released · ECB verified primary · household loans; all-private-sector adjusted 4.3%',
  source:'European Central Bank · September 2026 adjusted loans to households 3.1% y/y; adjusted loans to all private-sector borrowers 4.3% y/y (distinct series)',
  url:'https://www.ecb.europa.eu/press/stats/md/html/ecb.md2609~dd1bf1b2e4.it.html',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T12:12:00Z',force:true},
 // ECB Q3 2026 BLS published 27 Oct 10:00 CET. Reuters reported 09:04 UTC.
 // Net -27% banks seeing lower mortgage demand vs -15% Q2 and -12% expected;
 // these are net response balances, NOT mortgage loan volume declines.
 // Multi-metric survey: do not invent a single numeric headline actual or forecast.
 // ECB Q3 primary full table has not been independently retrieved.
 {day:'2026-10-27',time:'10:00',dateOverride:'2026-10-27T10:00:00+01:00',ccy:'EUR',
  match:/ECB.*Bank Lending Survey|Euro Area Bank Lending Survey|Bank Lending Survey/i,
  event:'ECB Bank Lending Survey · Q3 2026 (released)',actual:'Published',previous:'—',forecast:'—',
  importance:'HIGH',label:'RELEASED · multi-metric survey; Reuters-verified secondary',
  source:'Reuters 27 Oct 2026 09:04 UTC reporting ECB Q3 Bank Lending Survey; net mortgage-demand balance -27% vs -15% Q2; Q3 ECB primary table pending',
  url:'https://www.reuters.com/business/finance/euro-zone-mortgage-demand-falls-rates-rise-ecb-survey-shows-2026-10-27/',
  status:'verified-secondary-publication',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  numericActualVerified:false,verifiedAt:'2026-10-27T09:04:11Z',force:true},
 // 27 Oct Q3 2026 Spain EPA unemployment rate: 10.18% vs 9.87% Q2.
 // Two independent reports citing Spain's INE confirm the published figure.
 // The INE Q3 primary table is not yet directly retrievable: SECONDARY only.
 // Keep provider market forecast blank and avoid calling the 09:00 CET time primary-verified.
 {day:'2026-10-27',time:'09:00',dateOverride:'2026-10-27T09:00:00+01:00',ccy:'EUR',
  match:/^(?:Spanish|Spain) Unemployment Rate/i,
  event:'Spanish Unemployment Rate · Q3 2026 (INE EPA)',actual:'10.18%',previous:'9.87%',forecast:'—',
  importance:'MED',label:'Released · numeric secondary-verified',
  source:'El País and HuffPost España reporting INE Q3 2026 Labour Force Survey, 27 Oct',
  url:'https://elpais.com/economia/2026-10-27/el-paro-repunta-en-el-tercer-trimestre-hasta-el-1018.html',
  status:'verified-secondary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:false,
  verifiedAt:'2026-10-27T08:23:00Z',force:true},
 // 27 Oct France household confidence: INSEE October publication reported by WSJ/AFP.
 // September previous is disputed (85 revised in WSJ vs 86 in September INSEE page);
 // do not carry an unverified previous into the calendar.
 {day:'2026-10-27',time:'08:45',dateOverride:'2026-10-27T08:45:00+01:00',ccy:'EUR',
  match:/^(?:French|France) Consumer Confidence/i,
  event:'French Consumer Confidence · Oct 2026 (INSEE)',actual:'80',previous:'—',forecast:'—',
  importance:'MED',label:'Released · numeric secondary-verified; prior revised value unresolved',
  source:'WSJ and AFP reporting INSEE October 2026 household confidence, 27 Oct; previous value revision unresolved',
  url:'https://www.wsj.com/economy/central-banking/french-consumer-confidence-sinks-to-13-year-low-amid-protests-bond-selloff-d7002c30',
  status:'verified-secondary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:false,
  verifiedAt:'2026-10-27T08:23:00Z',force:true},
 // 27 Oct 2026, 14:00 JST = 06:00 CET: BOJ published its core CPI indicators.
 // ForexFactory records the BOJ-specific core CPI actual at 2.4% y/y versus 1.8% previous.
 // The BOJ publication date/time is primary-confirmed, but the exact numeric figure
 // is SECONDARY-verified until the BOJ underlying-indicators workbook is checked.
 // Do not conflate this with national CPI ex fresh food (2.1%).
 {day:'2026-10-27',time:'06:00',dateOverride:'2026-10-27T06:00:00+01:00',ccy:'JPY',
  match:/^BOJ Core CPI y\/y(?: ·.*)?$/i,
  event:'BOJ Core CPI y/y · Sep (underlying, institutional-factor adjusted)',actual:'2.4%',previous:'1.8%',forecast:'—',
  importance:'MED',label:'Released · numeric secondary-verified',
  source:'ForexFactory reporting Bank of Japan October 27 underlying CPI release; BOJ official publication confirms release',
  url:'https://www.forexfactory.com/calendar/631-jn-boj-core-cpi-yy',
  status:'verified-secondary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-10-27T05:51:00Z',force:true},
 // 27 Oct: Reuters confirms September Japan services producer prices +3.7% y/y;
 // August revised to +3.5%. BOJ official September report not yet retrieved,
 // so provenance is SECONDARY, never label this as primary-verified.
 {day:'2026-10-27',time:'00:50',dateOverride:'2026-10-27T00:50:00+01:00',ccy:'JPY',
  match:/SPPI|Services Producer Price Index|Corporate Services Price Index/i,
  event:'SPPI y/y · Sep (Japan services producer prices)',actual:'3.7%',previous:'3.5%',forecast:'—',
  importance:'MED',label:'Released · Reuters-verified secondary',
  source:'Reuters reporting Bank of Japan September 2026 Services Producer Price Index, 27 Oct 00:23 UTC',
  url:'https://www.reuters.com/world/asia-pacific/japans-september-corporate-services-prices-rise-37-yryr-2026-10-27/',
  status:'verified-secondary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:false,
  verifiedAt:'2026-10-27T00:23:00Z',force:true},
 // 27 Oct: Reuters confirms BRC October shop prices +2.1% y/y vs +1.4%
 // in September. Forecast is provider-unverified; do not present it as fact.
 {day:'2026-10-27',time:'01:01',dateOverride:'2026-10-27T01:01:00+01:00',ccy:'GBP',
  match:/BRC Shop Price (?:Index|Inflation)|Shop Price Index/i,
  event:'BRC Shop Price Index y/y · Oct',actual:'2.1%',previous:'1.4%',forecast:'—',
  importance:'MED',label:'Released · Reuters-verified secondary',
  source:'Reuters reporting British Retail Consortium October 2026 Shop Price Index, 27 Oct 00:02 UTC',
  url:'https://www.reuters.com/world/uk/uk-retail-body-warns-dam-is-starting-break-price-rises-2026-10-27/',
  status:'verified-secondary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:false,
  verifiedAt:'2026-10-27T00:02:00Z',force:true},

 // 26 Oct 2026 Dallas Fed October Texas Manufacturing Outlook Survey: primary publication.
 // The Dallas Fed specifies 9:30 CT as the start of publication, not a guaranteed
 // exact online timestamp; calendar time is indicative, and releaseTimeVerified is false.
 {day:'2026-10-26',time:'15:30',dateOverride:'2026-10-26T15:30:00+01:00',ccy:'USD',
  match:/Dallas Fed.*(?:Manufactur|Mfg)|Texas Manufacturing Outlook Survey/i,
  event:'Dallas Fed Manufacturing Business Activity · Oct',actual:'13.4',previous:'9.8',forecast:'—',
  label:'Official release · verified primary',importance:'MED',
  source:'Federal Reserve Bank of Dallas · Texas Manufacturing Outlook Survey, 26 Oct 2026',
  url:'https://www.dallasfed.org/research/surveys/tmos/2026/2610',
  status:'verified-primary',sourcePublishedAt:'2026-10-26',releaseTimeVerified:false,
  verifiedAt:'2026-10-26T16:34:00Z',force:true},
 // 28 Dec 2026 Dallas Fed December Texas Manufacturing Outlook Survey: primary publication.
 // General business activity was -1.9 versus 6.8 in November; production accelerated to 20.2
 // and new orders returned to positive territory at 5.1. The Dallas Fed says publication
 // begins at 9:30 CT but does not guarantee the exact online minute; no market consensus is asserted.
 {day:'2026-12-28',time:'16:30',dateOverride:'2026-12-28T16:30:00+01:00',ccy:'USD',
  match:/Dallas Fed.*(?:Manufactur|Mfg)|Texas Manufacturing Outlook Survey/i,
  event:'Dallas Fed Manufacturing Business Activity · Dec',actual:'-1.9',previous:'6.8',forecast:'—',
  label:'Released · Dallas Fed primary',importance:'MED',
  source:'Federal Reserve Bank of Dallas · Texas Manufacturing Outlook Survey, 28 Dec 2026: general business activity index -1.9 versus 6.8 in November; production 20.2 and new orders 5.1. Publication begins at 9:30 CT, but exact online timing is not guaranteed. No market consensus is asserted.',
  url:'https://www.dallasfed.org/research/surveys/tmos/2026/2612',
  status:'verified-primary',sourcePublishedAt:'2026-12-28',releaseTimeVerified:false,
  verifiedAt:'2026-12-28T15:40:00Z',force:true},
 // 26 Oct 08:10 AEDT = 25 Oct 21:10 UTC = 25 Oct 22:10 CET.
 // RBA primary speech transcript and audio confirm the event happened; this is
 // qualitative panel participation, NOT a numeric macro release or policy decision.
 {day:'2026-10-25',time:'22:10',dateOverride:'2026-10-25T22:10:00+01:00',ccy:'AUD',
  match:/^RBA (?:Assist(?:ant)? Gov(?:ernor)? )?(?:Brad )?Jones Speaks(?: ·.*)?$/i,
  event:'RBA Assistant Governor Brad Jones · AFR Super and Wealth Summit',
  actual:'Published',previous:'—',forecast:'—',label:'Official publication · qualitative remarks',
  importance:'MED',source:'Reserve Bank of Australia · Brad Jones panel transcript and audio, 26 Oct 2026 08:10 AEDT',
  url:'https://www.rba.gov.au/speeches/2026/sp-ag-2026-10-26.html',
  status:'verified-primary',sourcePublishedAt:'2026-10-26',releaseTimeVerified:true,
  numericActualVerified:false,verifiedAt:'2026-10-26T13:54:00Z',force:true},
 // 26 Oct: Reuters confirms publication of the CBI October distributive-trades survey at 11:02 UTC.
 // IMPORTANT: Reuters says November *expectations* are -10; it also uses ambiguous month
 // wording for the headline balance. Do NOT treat -10 as the October numeric actual.
 // Preserve RELEASED status, but leave the numeric Actual missing until CBI confirms it.
 {day:'2026-10-26',time:'12:00',dateOverride:'2026-10-26T12:00:00+01:00',ccy:'GBP',
  match:/^(?:CBI Realized Sales|CBI Distributive Trades(?: Survey)?|CBI Retail Sales)(?:.*)?$/i,
  event:'CBI Distributive Trades · Oct (numeric actual unverified)',actual:'—',previous:'-55',forecast:'—',
  label:'RELEASED · actual unverified',importance:'MED',
  source:'Reuters reporting CBI October 2026 Distributive Trades Survey (publication verified; numeric headline ambiguous)',
  url:'https://www.reuters.com/markets/us/strong-cbi-retail-sales-buck-downbeat-uk-consumer-trend-2026-10-26/',
  status:'verified-secondary-publication',sourcePublishedAt:'2026-10-26',releaseTimeVerified:false,
  numericActualVerified:false,verifiedAt:'2026-10-26T11:20:00Z',force:true},
 // 26 Oct: actual is independently reported by Reuters and corroborated by FinancialJuice.
 // Official ifo calendar lists 10:30 CET; the FJ wire timestamp is 09:00 UTC.
 // Source-time discrepancy remains explicit (releaseTimeVerified:false). Do not invent consensus.
 {day:'2026-10-26',time:'10:30',dateOverride:'2026-10-26T10:30:00+01:00',ccy:'EUR',
  match:/^(?:German\s+)?(?:GE\s+)?ifo Business Climate(?:\s*·.*)?$/i,
  event:'German Ifo Business Climate · Oct',actual:'90.2',previous:'89.9',forecast:'—',
  importance:'HIGH',source:'Reuters reporting ifo Institute October 2026 release (secondary); ifo official schedule 10:30 CET',
  url:'https://www.reuters.com/business/german-business-sentiment-grows-october-ifo-survey-finds-2026-10-26/',
  status:'verified-secondary',sourcePublishedAt:'2026-10-26',releaseTimeVerified:false,verifiedAt:'2026-10-26T09:37:00Z',force:true},
 // Remaining 5 Oct overdue events: official ANZ release and independently corroborated secondary releases.
 // Keep primary/secondary provenance distinct. No invented consensus figures.
 {day:'2026-10-05',time:'01:00',ccy:'NZD',match:/^ANZ Commodity Prices m\/m(?: ·.*)?$/i,event:'ANZ World Commodity Price Index m/m · Sep',actual:'+0.6%',previous:'-0.4%',forecast:'—',importance:'MED',source:'ANZ New Zealand · Commodity Price Index October 2026 (September reference)',url:'https://www.anz.co.nz/about-us/economic-markets-research/commodity-price-index/',status:'verified-primary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:false,verifiedAt:'2026-10-25T06:05:00Z',force:true},
 // Melbourne Institute confirms publication; numeric monthly change corroborated by economic archives.
 {day:'2026-10-05',time:'01:00',ccy:'AUD',match:/^MI Inflation Gauge m\/m(?: ·.*)?$/i,event:'MI Inflation Gauge m/m · Sep',actual:'+0.3%',previous:'+0.5%',forecast:'—',importance:'MED',source:'TradingEconomics reporting Melbourne Institute Sep 2026 Inflation Gauge; original institute confirms 5 Oct release',url:'https://tradingeconomics.com/australia/mi-inflation-gauge-mom',status:'verified-secondary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:false,verifiedAt:'2026-10-25T06:05:00Z',force:true},
 {day:'2026-10-05',time:'08:15',ccy:'EUR',match:/^Spanish Services PMI(?: ·.*)?$/i,event:'Spain Services PMI · Sep (S&P Global)',actual:'58.3',previous:'57.8',forecast:'—',importance:'MED',source:'Reuters reporting S&P Global Spain Services PMI, 5 Oct 2026',url:'https://www.investing.com/news/economic-indicators/spain-services-growth-accelerates-despite-cost-surge-pmi-shows-4931146',status:'verified-secondary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:false,verifiedAt:'2026-10-25T06:05:00Z',force:true},
 // UK previous is August final 52.5; September flash 51.7 is not the previous monthly reading.
 {day:'2026-10-05',time:'09:30',ccy:'GBP',match:/^Final Services PMI(?: ·.*)?$/i,event:'Final Services PMI · Sep (S&P Global UK)',actual:'52.1',previous:'52.5',forecast:'—',importance:'MED',source:'CME Econoday / S&P Global final UK Services PMI, 5 Oct 2026',url:'https://www.cmegroup.com/education/events/econoday/674638',status:'verified-secondary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:false,verifiedAt:'2026-10-25T06:05:00Z',force:true},
 // US previous is August final 56.5; September flash estimate 58.7 is not the previous monthly reading.
 {day:'2026-10-05',time:'15:45',ccy:'USD',match:/^Final Services PMI(?: ·.*)?$/i,event:'Final Services PMI · Sep (S&P Global US)',actual:'58.8',previous:'56.5',forecast:'—',importance:'MED',source:'S&P Global final September 2026 US Services PMI reported by TheStreet and TradingEconomics',url:'https://tradingeconomics.com/united-states/services-pmi/news/589603',status:'verified-secondary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:false,verifiedAt:'2026-10-25T06:05:00Z',force:true},

 // Official qualitative speech: no numeric actual; publication independently verified.
 {day:'2026-10-05',time:'08:45',ccy:'EUR',match:/^German Buba President Nagel Speaks(?: ·.*)?$/i,event:'Bundesbank President Nagel · Global Precious Metals Conference',actual:'Published',previous:'—',forecast:'—',label:'Official publication',importance:'HIGH',source:'Deutsche Bundesbank · Joachim Nagel keynote, Sorrento, 5 Oct 2026',url:'https://www.bundesbank.de/en/press/speeches/shifting-ground-how-geopolitics-is-reshaping-growth-monetary-policy-and-the-role-of-gold-as-a-reserve-asset-1010452',status:'verified-primary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:false,verifiedAt:'2026-10-25T05:50:00Z',force:true},

 // 25 Oct audit: independently verified 5–6 Oct releases previously left OVERDUE.
 // Sentix primary survey report confirms a 2.4-point fall from September's 5.1 to 2.7.
 // Consensus forecasts are not source-verified and are deliberately suppressed.
 {day:'2026-10-05',time:'09:30',ccy:'EUR',match:/^Sentix Investor Confidence(?: ·.*)?$/i,event:'Sentix Investor Confidence · Oct (Euro Area)',actual:'2.7',previous:'5.1',forecast:'—',importance:'MED',source:'sentix · October 2026 Economic News, 4 Oct 2026',url:'https://www.sentix.de/index.php/sentix-Economic-News/weltwirtschaft-trotzt-bislang-den-steigenden-zinsen.html',status:'verified-primary',sourcePublishedAt:'2026-10-04',releaseTimeVerified:false,verifiedAt:'2026-10-25T05:40:00Z',force:true},
 // Statistics Canada Daily: August 2026 merchandise trade, seasonally adjusted CAD.
 {day:'2026-10-06',time:'14:30',ccy:'CAD',match:/^Trade Balance(?: ·.*)?$/i,event:'Trade Balance · Aug (merchandise, SA)',actual:'C$4.2B',previous:'C$0.787B',forecast:'—',importance:'MED',source:'Statistics Canada · Canadian international merchandise trade, 6 Oct 2026',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261006/dq261006a-eng.pdf',status:'verified-primary',sourcePublishedAt:'2026-10-06',releaseTimeVerified:true,verifiedAt:'2026-10-25T05:40:00Z',force:true},
 // Ivey Business School September 2026 seasonally adjusted PMI, 6 Oct release.
 {day:'2026-10-06',time:'16:00',ccy:'CAD',match:/^Ivey PMI(?: ·.*)?$/i,event:'Ivey PMI · Sep (seasonally adjusted)',actual:'58.2',previous:'64.3',forecast:'—',importance:'MED',source:'Ivey Business School · Ivey PMI September 2026',url:'https://iveypmi.uwo.ca/historic-data/',status:'verified-primary',sourcePublishedAt:'2026-10-06',releaseTimeVerified:true,verifiedAt:'2026-10-25T05:40:00Z',force:true},
 // S&P Global UK Construction PMI: verified through Reuters report of S&P release.
 // Not tagged primary because the original 2026 S&P press release was not retrieved.
 {day:'2026-10-06',time:'10:30',ccy:'GBP',match:/^Construction PMI(?: ·.*)?$/i,event:'Construction PMI · Sep (S&P Global)',actual:'46.1',previous:'44.3',forecast:'—',importance:'MED',source:'Reuters reporting S&P Global UK Construction PMI, 6 Oct 2026',url:'https://www.reuters.com/world/uk/uk-construction-activity-falls-slowest-pace-since-january-2026-10-06/',status:'verified-secondary',sourcePublishedAt:'2026-10-06',releaseTimeVerified:false,verifiedAt:'2026-10-25T05:40:00Z',force:true},

 // September 2026 ISM Services report published 5 Oct 2026: primary-source values.
 // Clear provider-unverified forecasts rather than carrying forward stale consensus.
 {day:'2026-10-05',time:'16:00',ccy:'USD',match:/^ISM (?:Services|Non-Manufacturing)(?: PMI| Index)(?: ·.*)?$/i,event:'ISM Services PMI · Sep',actual:'54.9',previous:'55.4',forecast:'—',importance:'HIGH',source:'Institute for Supply Management · September 2026 Services PMI report, 5 Oct 2026',url:'https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/services/september/',status:'verified-primary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:true,verifiedAt:'2026-10-25T02:43:00Z',force:true},
 {day:'2026-10-05',time:'16:00',ccy:'USD',match:/^ISM (?:Services|Non-Manufacturing) (?:Prices Paid|Prices Index|Prices)(?: ·.*)?$/i,event:'ISM Services Prices Paid · Sep',actual:'74.0',previous:'72.6',forecast:'—',importance:'HIGH',source:'Institute for Supply Management · September 2026 Services PMI report, 5 Oct 2026',url:'https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/services/september/',status:'verified-primary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:true,verifiedAt:'2026-10-25T02:43:00Z',force:true},
 {day:'2026-10-05',time:'16:00',ccy:'USD',match:/^ISM (?:Services|Non-Manufacturing) Employment(?: Index)?(?: ·.*)?$/i,event:'ISM Services Employment Index · Sep',actual:'50.1',previous:'47.8',forecast:'—',importance:'MED',source:'Institute for Supply Management · September 2026 Services PMI report, 5 Oct 2026',url:'https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/services/september/',status:'verified-primary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:true,verifiedAt:'2026-10-25T02:43:00Z',force:true},
 // SNB foreign currency reserves for Sep 2026: CHF 770.476bn (Aug revised CHF 770.074bn).
 // Release on 7 Oct corroborated by ForexFactory, MetaTrader and TradingEconomics.
 // SNB publication calendar confirms an SDDS update on 7 Oct, but the exact figure
 // was not independently extracted from the SNB primary data cube: SECONDARY, not PRIMARY.
 // Keep the market consensus blank rather than reusing the stale fallback.
 {day:'2026-10-07',time:'09:00',ccy:'CHF',match:/^Foreign Currency Reserves(?: ·.*)?$/i,event:'Foreign Currency Reserves · Sep (CHF bn)',actual:'CHF 770.476B',previous:'CHF 770.074B',forecast:'—',importance:'MED',source:'MetaTrader / TradingEconomics reporting SNB Sep 2026 reserves',url:'https://www.metatrader.com/en/economic-calendar/switzerland/foreign-currency-reserves',status:'verified-secondary',sourcePublishedAt:'2026-10-07',releaseTimeVerified:false,verifiedAt:'2026-10-24T23:24:00Z',force:true},
 // October 6 NZIER QSBO: use the seasonally adjusted net balance consistently (40 vs 14), not the unadjusted 43 vs 8.
 // Official NZIER release was 10:00 NZDT on Oct 6 = 01:00 Europe/Skopje on Oct 6.
 {day:'2026-10-06',matchDays:['2026-10-05','2026-10-06'],time:'01:00',dateOverride:'2026-10-06T01:00:00+02:00',ccy:'NZD',match:/^NZIER Business Confidence(?: ·.*)?$/i,event:'NZIER Business Confidence · Q3 (seasonally adjusted)',actual:'+40%',previous:'+14%',forecast:'—',importance:'MED',source:'NZIER · Quarterly Survey of Business Opinion, 6 Oct 2026',url:'https://www.nzier.org.nz/news/nziers-qsbo-shows-a-further-lift-in-business-confidence-despite-soft-activity',status:'verified-primary',sourcePublishedAt:'2026-10-06',releaseTimeVerified:true,verifiedAt:'2026-10-24T21:15:00Z',force:true},
 // September RICS housing price balance: -32 net balance points, not a 32% house-price decline.
 {day:'2026-10-08',time:'01:00',ccy:'GBP',match:/^RICS Housing Price Balance(?: ·.*)?$/i,event:'RICS Housing Price Balance · Sep (net balance)',actual:'-32%',previous:'-28%',forecast:'—',importance:'MED',source:'RICS · UK Residential Market Survey September 2026',url:'https://www.rics.org/news-insights/uk-residential-survey-september-2026',status:'verified-primary',sourcePublishedAt:'2026-10-08',releaseTimeVerified:false,verifiedAt:'2026-10-24T21:15:00Z',force:true},
 // Official Japan releases previously left OVERDUE: publication confirmed by original authority.
 // BOJ speech is a qualitative publication, not a numerical economic result.
 {day:'2026-10-06',time:'08:35',ccy:'JPY',match:/^BOJ Gov Ueda Speaks$/i,event:'BOJ Governor Ueda Remarks · National Securities Convention',actual:'Published',previous:'—',forecast:'—',label:'Official publication',importance:'HIGH',source:'Bank of Japan · Governor Ueda address, 6 Oct 2026',url:'https://www.boj.or.jp/about/press/koen_2026/ko261006a.htm',status:'verified-primary',sourcePublishedAt:'2026-10-06',releaseTimeVerified:false,verifiedAt:'2026-10-24T23:00:00Z',force:true},
 // September Economy Watchers current DI, seasonally adjusted: 47.0, August 46.4.
 // Market forecast from the calendar was not independently verified and is intentionally cleared.
 {day:'2026-10-08',time:'07:00',ccy:'JPY',match:/^Eco Watchers Survey: Current$/i,event:'Economy Watchers Survey · Sep Current DI (seasonally adjusted)',actual:'47.0',previous:'46.4',forecast:'—',importance:'MED',source:'Japan Cabinet Office · Economy Watchers Survey, 8 Oct 2026',url:'https://www5.cao.go.jp/keizai3/2026/1008watcher/bassui.html',status:'verified-primary',sourcePublishedAt:'2026-10-08',releaseTimeVerified:false,verifiedAt:'2026-10-24T23:00:00Z',force:true},
 // Official Oct 5–6 releases previously left OVERDUE by the calendar feed. Forecasts are not independently verified.
 {day:'2026-10-05',time:'06:00',ccy:'JPY',match:/^Consumer Confidence(?: ·.*)?$/i,event:'Consumer Confidence · Sep (seasonally adjusted)',actual:'35.4',previous:'35.5',importance:'HIGH',source:'Cabinet Office of Japan · Consumer Confidence Survey, 5 Oct 2026',url:'https://www.esri.cao.go.jp/en/stat/shouhi/shouhi-e.html',status:'verified-primary',sourcePublishedAt:'2026-10-05',releaseTimeVerified:false,verifiedAt:'2026-10-24T18:15:00Z',force:true},
 {day:'2026-10-06',time:'10:00',ccy:'CHF',match:/^Unemployment Rate(?: ·.*)?$/i,event:'Unemployment Rate · Sep (seasonally adjusted)',actual:'3.1%',previous:'3.1%',importance:'MED',source:'Swiss SECO · Labour Market Situation, 6 Oct 2026',url:'https://www.skb.admin.ch/fr/newnsb/Cdju9-o8WGML',status:'verified-primary',sourcePublishedAt:'2026-10-06',releaseTimeVerified:false,verifiedAt:'2026-10-24T18:15:00Z',force:true},
 {day:'2026-10-06',time:'14:30',ccy:'USD',match:/^Trade Balance(?: ·.*)?$/i,event:'Trade Balance · Aug (goods and services, SA)',actual:'-$105.6B',previous:'-$92.8B',importance:'MED',source:'U.S. Census Bureau / BEA · International Trade, 6 Oct 2026',url:'https://www.census.gov/foreign-trade/Press-Release/ft900/ft900_2608.pdf',status:'verified-primary',sourcePublishedAt:'2026-10-06',releaseTimeVerified:false,verifiedAt:'2026-10-24T18:15:00Z',force:true},
 // October 6 and 8 overdue releases, verified against national statistical authorities.
 {day:'2026-10-06',time:'08:45',ccy:'EUR',match:/^France Industrial Output m\/m(?: ·.*)?$/i,event:'France Industrial Output m/m · Aug (total industry, SA)',actual:'-0.3%',previous:'-0.6%',importance:'MED',source:'INSEE · Industrial production index, 6 Oct 2026',url:'https://www.insee.fr/en/statistiques/9068858',status:'verified-primary',sourcePublishedAt:'2026-10-06',releaseTimeVerified:false,verifiedAt:'2026-10-24T20:05:00Z',force:true},
 {day:'2026-10-08',time:'01:50',ccy:'JPY',match:/^Current Account(?: ·.*)?$/i,event:'Current Account · Aug (unadjusted, preliminary)',actual:'¥4.062T',previous:'¥2.989T',forecast:'—',importance:'MED',source:'Japan Ministry of Finance · August 2026 Balance of Payments, 8 Oct 2026',url:'https://www.mof.go.jp/policy/international_policy/reference/balance_of_payments/preliminary/pg202608.htm',status:'verified-primary',sourcePublishedAt:'2026-10-08',releaseTimeVerified:false,verifiedAt:'2026-10-24T20:05:00Z',force:true},
 // Census Bureau final August wholesale inventories, released 8 Oct (not the 30 Sep advance estimate).
 {day:'2026-10-08',time:'16:00',ccy:'USD',match:/^Wholesale Inventories m\/m(?: ·.*)?$/i,event:'Wholesale Inventories · Aug (final, seasonally adjusted) m/m',actual:'+0.5%',previous:'+1.4%',forecast:'—',importance:'MED',source:'U.S. Census Bureau · Monthly Wholesale Trade, 8 Oct 2026',url:'https://www.census.gov/wholesale/current/index.html',status:'verified-primary',sourcePublishedAt:'2026-10-08',releaseTimeVerified:false,verifiedAt:'2026-10-24T20:42:00Z',force:true},
 // Qualitative publications: official release verified; not numeric economic actuals or consensus.
 {day:'2026-10-07',time:'20:00',ccy:'USD',match:/^FOMC Meeting Minutes$/i,event:'FOMC Meeting Minutes · Sep 15–16',actual:'Published',label:'Official publication',importance:'HIGH',source:'Federal Reserve Board · 7 Oct 2026',url:'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261007a.htm',status:'verified-primary',sourcePublishedAt:'2026-10-07T18:00:00Z',releaseTimeVerified:true,verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-08',time:'13:30',ccy:'EUR',match:/^ECB Monetary Policy Meeting Accounts$/i,event:'ECB Monetary Policy Accounts · Sep 9–10',actual:'Published',label:'Official publication',importance:'HIGH',source:'European Central Bank · 8 Oct 2026',url:'https://www.ecb.europa.eu/press/accounts/2026/html/ecb.mg261008~a10153d090.en.html',status:'verified-primary',sourcePublishedAt:'2026-10-08',releaseTimeVerified:false,verifiedAt:VERIFIED_AT,force:true},
 // October 23 flash PMI actuals: secondary-verified; consensus remains provider-unverified.
 {day:'2026-10-23',time:'15:45',ccy:'USD',match:/^Flash Manufacturing PMI(?: ·.*)?$/i,event:'Flash Manufacturing PMI · Oct (S&P Global)',actual:'56.0',previous:'55.9',importance:'HIGH',source:'Reuters / S&P Global flash US PMI, 23 Oct 2026',url:'https://www.reuters.com/business/us-business-activity-cools-october-strong-demand-fueling-price-pressures-2026-10-23/',status:'verified-secondary',verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-23',time:'15:45',ccy:'USD',match:/^Flash Services PMI(?: ·.*)?$/i,event:'Flash Services PMI · Oct (S&P Global)',actual:'57.9',previous:'58.8',importance:'HIGH',source:'Reuters / S&P Global flash US PMI, 23 Oct 2026',url:'https://www.reuters.com/business/us-business-activity-cools-october-strong-demand-fueling-price-pressures-2026-10-23/',status:'verified-secondary',verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-23',time:'10:00',ccy:'EUR',match:/^Flash Manufacturing PMI(?: ·.*)?$/i,event:'Flash Manufacturing PMI · Oct (S&P Global)',actual:'52.4',previous:'52.9',importance:'HIGH',source:'Reuters / S&P Global flash Eurozone PMI, 23 Oct 2026',url:'https://www.reuters.com/world/europe/euro-zone-growth-slows-4-month-low-amid-rising-costs-french-turmoil-pmi-shows-2026-10-23/',status:'verified-secondary',verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-23',time:'10:00',ccy:'EUR',match:/^Flash Services PMI(?: ·.*)?$/i,event:'Flash Services PMI · Oct (S&P Global)',actual:'51.7',previous:'53.0',importance:'HIGH',source:'Reuters / S&P Global flash Eurozone PMI, 23 Oct 2026',url:'https://www.reuters.com/world/europe/euro-zone-growth-slows-4-month-low-amid-rising-costs-french-turmoil-pmi-shows-2026-10-23/',status:'verified-secondary',verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-23',time:'10:30',ccy:'GBP',match:/^Flash Manufacturing PMI(?: ·.*)?$/i,event:'Flash Manufacturing PMI · Oct (S&P Global)',actual:'52.8',previous:'51.9',importance:'HIGH',source:'Reuters / S&P Global flash UK PMI, 23 Oct 2026',url:'https://www.reuters.com/world/uk/uk-businesses-report-strongest-month-since-february-pmi-shows-2026-10-23/',status:'verified-secondary',verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-23',time:'10:30',ccy:'GBP',match:/^Flash Services PMI(?: ·.*)?$/i,event:'Flash Services PMI · Oct (S&P Global)',actual:'53.1',previous:'52.1',importance:'HIGH',source:'Reuters / S&P Global flash UK PMI, 23 Oct 2026',url:'https://www.reuters.com/world/uk/uk-businesses-report-strongest-month-since-february-pmi-shows-2026-10-23/',status:'verified-secondary',verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-23',time:'09:30',ccy:'EUR',match:/^German Flash Manufacturing PMI(?: ·.*)?$/i,event:'German Flash Manufacturing PMI · Oct (S&P Global)',actual:'54.2',previous:'53.9',importance:'HIGH',source:'Reuters / S&P Global flash Germany PMI, 23 Oct 2026',url:'https://www.reuters.com/world/europe/german-business-activity-growth-softens-october-pmi-shows-2026-10-23/',status:'verified-secondary',verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-23',time:'09:30',ccy:'EUR',match:/^German Flash Services PMI(?: ·.*)?$/i,event:'German Flash Services PMI · Oct (S&P Global)',actual:'51.7',previous:'52.9',importance:'HIGH',source:'Reuters / S&P Global flash Germany PMI, 23 Oct 2026',url:'https://www.reuters.com/world/europe/german-business-activity-growth-softens-october-pmi-shows-2026-10-23/',status:'verified-secondary',verifiedAt:VERIFIED_AT,force:true},
 {day:'2026-10-23',time:'08:00',ccy:'GBP',match:/^Retail Sales m\/m(?: ·.*)?$/i,event:'Retail Sales m/m · Sep (volume SA incl fuel)',actual:'-0.4%',previous:'+0.7%',importance:'HIGH',source:'UK Office for National Statistics · Retail sales September 2026, 23 Oct',url:'https://www.ons.gov.uk/businessindustryandtrade/retailindustry/bulletins/retailsales/september2026',status:'verified-primary',verifiedAt:'2026-10-23T23:34:00Z',force:true},
 {day:'2026-10-22',time:'10:00',ccy:'NOK',match:/^Unemployment Rate.*Sep|^LFS Unemployment.*Sep/i,event:'LFS unemployment trend · Sep',actual:'4.6%',previous:'4.6%',importance:'HIGH',source:'Statistics Norway (SSB) · Labour Force Survey, 22 Oct 2026',url:'https://www.ssb.no/arbeid-og-lonn/sysselsetting/statistikk/arbeidskraftundersokelsen/artikler/arbeidsledigheten-pa-4-6-prosent-i-september',status:'verified-primary',verifiedAt:'2026-10-23T17:45:00Z',force:true},
 {day:'2026-10-23',time:'14:30',ccy:'CAD',match:/^Core Retail Sales m\/m$/i,event:'Core Retail Sales m/m · Aug (ex autos & gasoline)',actual:'1.1%',importance:'HIGH',source:'Statistics Canada · The Daily, Retail trade August 2026, 23 Oct',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261023/dq261023a-eng.htm',status:'verified-primary',verifiedAt:'2026-10-25T06:58:33.196Z',force:true},
 {day:'2026-10-23',time:'14:30',ccy:'CAD',match:/^Retail Sales m\/m$/i,event:'Retail Sales m/m · Aug',actual:'1.2%',importance:'HIGH',source:'Statistics Canada · The Daily, Retail trade August 2026, 23 Oct',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261023/dq261023a-eng.htm',status:'verified-primary',verifiedAt:'2026-10-25T06:58:33.196Z',force:true},
 {day:'2026-10-23',time:'16:00',ccy:'USD',match:/Revised UoM Consumer Sentiment|UoM Consumer Sentiment|Michigan Consumer Sentiment/i,event:'Revised UoM Consumer Sentiment · Oct',actual:'48.0',previous:'46.3',importance:'HIGH',source:'FinancialJuice reporting University of Michigan final survey',url:'https://www.financialjuice.com/News/9818952/University-Michigan-Sentiment-Final-Actual-48-Forecast-463-Previous-463.aspx?xy=rss',status:'verified-secondary',verifiedAt:'2026-10-23T14:00:01Z',force:true},
 {day:'2026-10-23',time:'16:00',ccy:'USD',match:/Revised UoM Inflation Expectations|UoM 1-Yr Inflation Expectations/i,event:'Revised UoM 1-Yr Inflation Expectations · Oct',actual:'4.7%',previous:'4.7%',importance:'MED',source:'FinancialJuice reporting University of Michigan final survey',url:'https://www.financialjuice.com/News/9818953/University-Michigan-1-Yr-Inflation-Final-Actual-47-Forecast-47-Previous-47.aspx?xy=rss',status:'verified-secondary',verifiedAt:'2026-10-23T14:00:01Z',force:true},
 {day:'2026-10-19',time:'14:30',ccy:'CAD',match:/^Median CPI y\/y|^CPI[- ]median/i,event:'Median CPI y/y · Sep',actual:'1.9%',previous:'2.0%',importance:'HIGH',source:'Statistics Canada',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.pdf',status:'verified-primary',verifiedAt:'2026-10-23T13:45:00Z',force:true},
 {day:'2026-10-19',time:'14:30',ccy:'CAD',match:/^Trimmed CPI y\/y|^CPI[- ]trim/i,event:'Trimmed CPI y/y · Sep',actual:'1.8%',previous:'1.9%',importance:'HIGH',source:'Statistics Canada',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.pdf',status:'verified-primary',verifiedAt:'2026-10-23T13:45:00Z',force:true},
 {day:'2026-10-23',time:'01:30',ccy:'JPY',match:/^National CPI y\/y|^Headline CPI y\/y|^CPI y\/y/i,event:'National CPI y/y · Sep (2025-base)',actual:'2.1%',previous:'1.9%',importance:'HIGH',source:'Statistics Bureau of Japan',url:'https://www.stat.go.jp/data/cpi/sokuhou/tsuki/pdf/zenkoku.pdf',status:'verified-primary',verifiedAt:'2026-10-23T08:30:00Z',force:true},
 {day:'2026-10-23',time:'01:30',ccy:'JPY',match:/^National Core CPI|^Core CPI excluding fresh food y\/y/i,event:'National Core CPI ex fresh food y/y · Sep',actual:'2.1%',previous:'1.7%',importance:'HIGH',source:'Statistics Bureau of Japan',url:'https://www.stat.go.jp/data/cpi/sokuhou/tsuki/pdf/zenkoku.pdf',status:'verified-primary',verifiedAt:'2026-10-23T08:30:00Z',force:true},
 {day:'2026-10-23',time:'01:30',ccy:'JPY',match:/^Core-Core CPI|^Core CPI excluding fresh food and energy y\/y/i,event:'National CPI ex fresh food & energy y/y · Sep',actual:'2.4%',previous:'1.9%',importance:'HIGH',source:'Statistics Bureau of Japan',url:'https://www.stat.go.jp/data/cpi/sokuhou/tsuki/pdf/zenkoku.pdf',status:'verified-primary',verifiedAt:'2026-10-23T08:30:00Z',force:true},
 {day:'2026-10-19',time:'14:30',ccy:'CAD',match:/^CPI m\/m/i,event:'CPI m/m · Sep (not seasonally adjusted)',actual:'+0.1%',importance:'HIGH',source:'Statistics Canada',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.htm',status:'verified-primary',verifiedAt:'2026-10-23T07:56:00Z',force:true},
 {day:'2026-10-19',time:'14:30',ccy:'CAD',match:/^CPI y\/y/i,event:'CPI y/y · Sep',actual:'3.1%',importance:'HIGH',source:'Statistics Canada',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261019/dq261019a-eng.htm',status:'verified-primary',verifiedAt:'2026-10-23T07:56:00Z',force:true},
 {day:'2026-10-20',time:'08:00',ccy:'GBP',match:/^Unemployment Rate|^LFS Unemployment/i,event:'Unemployment Rate (LFS 3M) · Jun–Aug',actual:'4.7%',importance:'HIGH',source:'UK ONS',url:'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/bulletins/uklabourmarket/october2026',status:'verified-primary',verifiedAt:'2026-10-23T07:56:00Z',force:true},
 {day:'2026-10-20',time:'08:00',ccy:'GBP',match:/^Average Weekly Earnings|^Regular Pay/i,event:'Average Weekly Earnings (regular) y/y · Jun–Aug',actual:'3.7%',importance:'HIGH',source:'UK ONS',url:'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/bulletins/uklabourmarket/october2026',status:'verified-primary',verifiedAt:'2026-10-23T07:56:00Z',force:true},
 {day:'2026-10-14',time:'14:30',ccy:'USD',match:/Consumer Price Index|^CPI/i,event:'Consumer Price Index · Sep (headline m/m)',actual:'+0.6%',importance:'HIGH',source:'U.S. BLS',url:'https://www.bls.gov/news.release/archives/cpi_10142026.htm',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-14',time:'14:30',ccy:'USD',match:/^Headline CPI y\/y/i,event:'Headline CPI y/y · Sep',actual:'3.7%',importance:'HIGH',source:'U.S. BLS',url:'https://www.bls.gov/news.release/archives/cpi_10142026.htm',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-15',time:'14:30',ccy:'USD',match:/Producer Price Index|^PPI/i,event:'Producer Price Index · Sep (final demand m/m)',actual:'+1.3%',importance:'HIGH',source:'U.S. BLS',url:'https://www.bls.gov/news.release/archives/ppi_10152026.htm',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-16',time:'14:30',ccy:'USD',match:/Import and Export Price Indexes|^Import Price/i,event:'Import Price Index m/m · Sep',actual:'+1.1%',importance:'MED',source:'U.S. BLS',url:'https://www.bls.gov/news.release/archives/ximpim_10162026.htm',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-16',time:'14:30',ccy:'USD',match:/^Export Price Index/i,event:'Export Price Index m/m · Sep',actual:'+2.2%',importance:'MED',source:'U.S. BLS',url:'https://www.bls.gov/news.release/archives/ximpim_10162026.htm',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-15',time:'02:30',ccy:'AUD',match:/Labour Force|Unemployment Rate/i,event:'Labour Force · Sep (unemployment rate)',actual:'4.7%',importance:'HIGH',source:'Australian Bureau of Statistics',url:'https://www.abs.gov.au/statistics/labour/employment-and-unemployment/labour-force-australia/sep-2026',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-21',time:'08:00',ccy:'GBP',match:/^CPI y\/y|Consumer Price Index/i,event:'CPI y/y · Sep',actual:'3.5%',importance:'HIGH',source:'UK ONS',url:'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/consumerpriceinflation/september2026',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-21',time:'08:00',ccy:'GBP',match:/^Core CPI y\/y/i,event:'Core CPI y/y · Sep',actual:'2.8%',importance:'HIGH',source:'UK ONS',url:'https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/consumerpriceinflation/september2026',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-21',time:'23:45',ccy:'NZD',match:/^CPI q\/q|^Quarterly CPI q\/q/i,event:'Quarterly CPI q/q · Q3',actual:'0.7%',importance:'HIGH',source:'Stats NZ',url:'https://www.stats.govt.nz/information-releases/consumers-price-index-september-2026-quarter/',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-21',time:'23:45',ccy:'NZD',match:/^CPI y\/y|^Quarterly CPI y\/y/i,event:'Quarterly CPI y/y · Q3',actual:'3.7%',importance:'HIGH',source:'Stats NZ',url:'https://www.stats.govt.nz/information-releases/consumers-price-index-september-2026-quarter/',status:'verified-primary',verifiedAt:'2026-10-23T07:46:00Z',force:true},
 {day:'2026-10-20',time:'08:00',ccy:'EUR',match:/German PPI m\/m/i,event:'German PPI m/m · Sep',actual:'+1.9%',importance:'HIGH',source:'Destatis',url:'https://www.destatis.de/EN/Press/2026/10/PE26_373_61241.html',status:'verified-primary',verifiedAt:'2026-10-20T14:10:00Z'},
 {day:'2026-10-20',time:'08:00',ccy:'GBP',match:/Average Earnings Index 3m\/y/i,event:'Average Earnings Index 3m/y · Jun–Aug',actual:'3.7%',importance:'HIGH',source:'ONS · total earnings incl. bonuses',url:'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/bulletins/uklabourmarket/october2026',status:'verified-primary',verifiedAt:'2026-10-20T14:10:00Z'},
 {day:'2026-10-20',time:'08:00',ccy:'GBP',match:/^Unemployment Rate$/i,event:'Unemployment Rate · Jun–Aug',actual:'4.7%',importance:'HIGH',source:'ONS',url:'https://www.ons.gov.uk/employmentandlabourmarket/peoplenotinwork/unemployment',status:'verified-primary',verifiedAt:'2026-10-20T14:10:00Z'},
 {day:'2026-10-20',time:'11:00',ccy:'EUR',match:/German ZEW Economic Sentiment/i,event:'German ZEW Economic Sentiment · Oct',actual:'28.1',previous:'34.7',importance:'HIGH',source:'ZEW',url:'https://www.zew.de/en/press/latest-press-releases/declining-economic-expectations',status:'verified-primary',verifiedAt:'2026-10-20T14:10:00Z'},
 {day:'2026-10-20',time:'11:00',ccy:'EUR',match:/^ZEW Economic Sentiment$/i,event:'Euro Area ZEW Economic Sentiment · Oct',actual:'18.5',previous:'25.8',importance:'MED',source:'ZEW',url:'https://www.zew.de/en/press/latest-press-releases/declining-economic-expectations',status:'verified-primary',verifiedAt:'2026-10-20T14:10:00Z'},
 {day:'2026-10-05',time:'10:00',ccy:'EUR',match:/PPI m\/m|Industrial Producer Prices m\/m/i,event:'Euro Area PPI m/m · Aug',actual:'1.9%',previous:'1.6%',importance:'HIGH',source:'Eurostat',url:'https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/4-05102026-ap',status:'verified-primary',force:true},
 {day:'2026-10-06',time:'08:00',ccy:'EUR',match:/German Factory Orders|New Orders in Manufacturing/i,event:'German Factory Orders m/m · Aug',actual:'-10.6%',previous:'3.2%',importance:'HIGH',source:'Destatis',url:'https://www.destatis.de/EN/Press/2026/10/PE26_354_421.html',status:'verified-primary',force:true},
 {day:'2026-10-08',time:'08:00',ccy:'EUR',match:/German Trade Balance/i,event:'German Trade Balance · Aug',actual:'19.5B',previous:'21.6B',importance:'MED',source:'Destatis / Reuters',url:'https://www.reuters.com/world/china/german-exports-unexpectedly-fall-august-2026-10-08/',status:'verified-secondary'},
 {day:'2026-10-08',time:'14:30',ccy:'USD',match:/Unemployment Claims|Initial Jobless Claims/i,event:'Initial Jobless Claims · week ending 3 Oct',actual:'197K',previous:'199K',importance:'HIGH',source:'U.S. Department of Labor / AP',url:'https://apnews.com/article/7d52b48a5f41e60630d96c7a1711774c',status:'verified-secondary'},
 {day:'2026-10-09',time:'01:30',ccy:'JPY',match:/Household Spending/i,event:'Household Spending y/y · Aug',actual:'-3.1%',previous:'-3.6%',importance:'MED',source:'Statistics Bureau of Japan',url:'https://www.stat.go.jp/data/kakei/sokuhou/tsuki/index.html',status:'verified-primary'},
 {day:'2026-10-09',time:'08:00',ccy:'NOK',match:/^(?:CPI y\/y|Inflation Rate y\/y)/i,event:'CPI y/y · Sep',actual:'3.4%',previous:'3.3%',importance:'HIGH',source:'Statistics Norway',url:'https://www.ssb.no/en/priser-og-prisindekser/konsumpriser/statistikk/konsumprisindeksen/artikler/cpi-up-3.4-per-cent-last-12-months-0926',status:'verified-primary'},
 {day:'2026-10-09',time:'08:00',ccy:'NOK',match:/CPI-ATE|Core CPI/i,event:'Core CPI-ATE y/y · Sep',actual:'3.0%',previous:'3.0%',importance:'HIGH',source:'Statistics Norway',url:'https://www.ssb.no/en/priser-og-prisindekser/konsumpriser/statistikk/konsumprisindeksen/artikler/cpi-up-3.4-per-cent-last-12-months-0926',status:'verified-primary'},
 {day:'2026-10-09',time:'10:00',ccy:'EUR',match:/Italian Industrial Production m\/m/i,event:'Italian Industrial Production m/m · Aug',actual:'-1.3%',importance:'MED',source:'Istat',url:'https://www.istat.it/comunicato-stampa/produzione-industriale-agosto-2026/',status:'verified-primary'},
 {day:'2026-10-09',time:'14:30',ccy:'CAD',match:/^Employment Change$/i,event:'Employment Change · Sep',actual:'-68.3K',previous:'-41.7K',importance:'HIGH',source:'Statistics Canada',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261009/dq261009a-eng.htm',status:'verified-primary'},
 {day:'2026-10-09',time:'14:30',ccy:'CAD',match:/^Unemployment Rate$/i,event:'Unemployment Rate · Sep',actual:'6.5%',previous:'6.4%',importance:'HIGH',source:'Statistics Canada',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261009/dq261009a-eng.htm',status:'verified-primary'},
 {day:'2026-10-09',time:'16:00',ccy:'USD',match:/Prelim UoM Consumer Sentiment/i,event:'Prelim UoM Consumer Sentiment · Oct',actual:'46.3',previous:'48.1',importance:'HIGH',source:'University of Michigan',url:'https://www.sca.isr.umich.edu/',status:'verified-primary'},
 {day:'2026-10-09',time:'16:00',ccy:'USD',match:/Prelim UoM (?:1-Yr )?Inflation Expectations/i,event:'Prelim UoM 1-Yr Inflation Expectations · Oct',actual:'4.7%',previous:'4.6%',importance:'MED',source:'University of Michigan',url:'https://www.sca.isr.umich.edu/',status:'verified-primary'},
 {day:'2026-10-09',time:'16:00',ccy:'USD',match:/UoM 5-Yr Inflation Expectations/i,event:'Prelim UoM 5-Yr Inflation Expectations · Oct',actual:'3.5%',previous:'3.4%',importance:'MED',source:'University of Michigan',url:'https://www.sca.isr.umich.edu/',status:'verified-primary'},
 // 29 Oct 2026 Japan Cabinet Office Consumer Confidence Survey, October reading.
 // Original publisher confirms SA index 35.0, -0.4pt vs September 35.4.
 // 06:00 CET is provider-scheduled; publisher confirms release date, not minute.
 // Market consensus is not primary-verified: leave forecast blank.
 {day:'2026-10-29',time:'06:00',dateOverride:'2026-10-29T06:00:00+01:00',ccy:'JPY',
  match:/^Consumer Confidence(?: ·.*)?$/i,
  event:'Consumer Confidence · Oct 2026 (seasonally adjusted)',
  actual:'35.0',previous:'35.4',forecast:'—',importance:'HIGH',
  label:'RELEASED · CABINET OFFICE PRIMARY · 35.0 (-0.4pt)',
  source:'Cabinet Office of Japan · Consumer Confidence Survey October 2026, published 29 Oct: seasonally adjusted index 35.0, down 0.4 point from September 35.4. No primary-verified market consensus.',
  url:'https://www.esri.cao.go.jp/en/stat/shouhi/shouhi-e.html',
  status:'verified-primary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:false,
  verifiedAt:'2026-10-29T05:59:00Z',force:true},
 // 29 Oct ANZ Business Outlook: exact headline 52.5 vs September 51.9 from ANZ's original 29 Oct PDF, table 1.
 // This is a net-balance index, not the percentage share of optimistic respondents. Consensus is not primary-verified.
 {day:'2026-10-29',time:'01:00',ccy:'NZD',match:/^ANZ Business Confidence(?: ·.*)?$/i,event:'ANZ Business Confidence · Oct 2026 (net balance)',dateOverride:'2026-10-29T01:00:00+01:00',actual:'52.5',previous:'51.9',forecast:'—',importance:'MED',source:'ANZ New Zealand · Business Outlook, 29 Oct 2026, Table 1',url:'https://www.anz.co.nz/content/dam/anzconz/documents/economics-and-market-research/2026/ANZ-BusinessOutlook-20261029.pdf',status:'verified-primary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:false,verifiedAt:'2026-10-29T00:42:50.859Z',force:true},
 // 29 Oct 2026 ABS International Trade Price Indexes, September quarter.
 // ABS original report (11:30 AEDT / 01:30 CET) confirms both
 // quarter-on-quarter actuals; no independently verified market consensus.
 {day:'2026-10-29',time:'01:30',ccy:'AUD',
  match:/^International Trade Price Indexes(?: ·.*)?$/i,
  event:'International Trade Price Indexes · Sep quarter (ABS Australia)',
  dateOverride:'2026-10-29T01:30:00+01:00',
  actual:'Import -1.1% q/q · Export +1.4% q/q',
  previous:'Import +5.7% · Export +1.1%',forecast:'—',importance:'MED',
  label:'RELEASED · ABS PRIMARY · Import -1.1% / Export +1.4%',
  source:'Australian Bureau of Statistics · International Trade Price Indexes, September quarter 2026 · published 29 Oct 2026 11:30 AEDT. Import Price Index -1.1% q/q (+5.5% y/y); Export Price Index +1.4% q/q (+6.3% y/y). Previous quarter +5.7% and +1.1%. No verified consensus.',
  url:'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/international-trade-price-indexes-australia/latest-release',
  status:'verified-primary',numericActualVerified:true,sourcePublishedAt:'2026-10-29',
  releaseTimeVerified:true,verifiedAt:'2026-10-29T02:33:50Z',force:true},

 // Bank of England Money and Credit, September 2026, published 29 October 09:30 GMT / 10:30 CET.
 // The Bank confirms 53,400 house-purchase mortgage approvals (August revised 54,800).
 // Its M4ex net FLOW was GBP 3.9bn; that is NOT the M4 Money Supply m/m percentage.
 // Net mortgage borrowing GBP 3.9bn and net consumer credit GBP 1.9bn are
 // separately rounded components; do not invent an exact aggregate net-lending Actual.
 {day:'2026-10-29',time:'10:30',dateOverride:'2026-10-29T10:30:00+01:00',ccy:'GBP',
  match:/^Mortgage Approvals(?: ·.*)?$/i,event:'Mortgage Approvals · Sep 2026 (BoE)',
  actual:'53.4K',previous:'54.8K',forecast:'—',importance:'MED',
  label:'RELEASED · BoE PRIMARY · 53.4K mortgage approvals',
  source:'Bank of England · Money and Credit September 2026, published 29 Oct 09:30 GMT: house-purchase mortgage approvals 53,400 vs revised August 54,800. No independently verified market consensus.',
  url:'https://www.bankofengland.co.uk/statistics/money-and-credit/2026/september-2026',
  status:'verified-primary',sourcePublishedAt:'2026-10-29',releaseTimeVerified:true,
  verifiedAt:'2026-10-29T09:44:00Z',force:true},
 {day:'2026-10-29',time:'10:30',dateOverride:'2026-10-29T10:30:00+01:00',ccy:'GBP',
  match:/^M4 Money Supply m\/m(?: ·.*)?$/i,event:'M4 Money Supply m/m · Sep 2026 (BoE)',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · BoE PRIMARY PUBLICATION · M4 m/m numeric unverified',
  source:'Bank of England · Money and Credit September 2026, published 29 Oct: M4ex net FLOW GBP 3.9bn vs GBP 16.9bn in August, M4ex annual growth 4.0%. Neither is the calendar M4 Money Supply m/m percentage. Exact matching m/m Actual remains unverified.',
  url:'https://www.bankofengland.co.uk/statistics/money-and-credit/2026/september-2026',
  status:'verified-primary-publication',numericActualVerified:false,sourcePublishedAt:'2026-10-29',
  releaseTimeVerified:true,verifiedAt:'2026-10-29T09:44:00Z',force:true},
 {day:'2026-10-29',time:'10:30',dateOverride:'2026-10-29T10:30:00+01:00',ccy:'GBP',
  match:/^Net Lending to Individuals m\/m(?: ·.*)?$/i,event:'Net Lending to Individuals m/m · Sep 2026 (BoE)',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · BoE PRIMARY PUBLICATION · aggregate numeric unverified',
  source:'Bank of England · Money and Credit September 2026, published 29 Oct: net mortgage borrowing GBP 3.9bn and net consumer credit GBP 1.9bn (rounded separately). Do not misstate the sum as a directly verified exact Net Lending to Individuals m/m Actual.',
  url:'https://www.bankofengland.co.uk/statistics/money-and-credit/2026/september-2026',
  status:'verified-primary-publication',numericActualVerified:false,sourcePublishedAt:'2026-10-29',
  releaseTimeVerified:true,verifiedAt:'2026-10-29T09:44:00Z',force:true},

// 21 Dec 2026 · RBA November Financial Aggregates. Official release page confirms
// total credit +0.6% m/m versus October +0.5%. The RBA schedule confirms 11:30 AEDT.
// Market consensus is not independently verified and is intentionally omitted.
{day:'2026-12-21',time:'01:30',dateOverride:'2026-12-21T01:30:00+01:00',ccy:'AUD',
 match:/^(?:Private Sector Credit(?: m\/m)?|Total Credit(?: m\/m)?|Financial Aggregates.*Total Credit)(?: ·.*)?$/i,
 event:'Private Sector Credit m/m · Nov 2026',actual:'0.6%',previous:'0.5%',forecast:'—',importance:'MED',
 label:'RELEASED · RBA TOTAL CREDIT +0.6% M/M',
 source:'Reserve Bank of Australia · Financial Aggregates November 2026, released 21 Dec 2026 11:30 AEDT. Total credit rose 0.6% m/m in November after 0.5% in October. Market consensus not independently verified.',
 url:'https://www.rba.gov.au/statistics/frequency/fin-agg/2026/fin-agg-1126.html',status:'verified-primary',
 sourcePublishedAt:'2026-12-21',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:04:05Z',force:true},


// 21 Dec 2026 · RBNZ November credit-card spending. The official C13 table
// reports total billings y/y +1.8% for Nov and revised Oct +4.9%.
// The exact 03:00 CET slot comes from the calendar feed; keep it unverified as a time.
{day:'2026-12-21',time:'03:00',dateOverride:'2026-12-21T03:00:00+01:00',ccy:'NZD',
 match:/^Credit Card Spending y\/y(?: ·.*)?$/i,
 event:'Credit Card Spending y/y · Nov 2026',actual:'1.8%',previous:'4.9%',forecast:'—',importance:'LOW',
 label:'RELEASED · RBNZ CREDIT CARD SPENDING +1.8% Y/Y',
 source:'Reserve Bank of New Zealand · Credit card spending (C13), November 2026. Total billings y/y seasonally adjusted +1.8% in November; October revised to +4.9%. Official release date 21 Dec 2026; intraday time follows the calendar feed and is not independently confirmed by RBNZ.',
 url:'https://www.rbnz.govt.nz/statistics/series/lending-and-monetary/credit-card-spending',status:'verified-primary',
 sourcePublishedAt:'2026-12-21',releaseTimeVerified:false,verifiedAt:'2026-12-21T04:04:05Z',force:true},


// Verified primary-source backfill of the 3–6 Nov 2026 G10 releases.
// Forecasts are intentionally omitted where no primary consensus source is stored.
{day:'2026-11-03',time:'04:30',dateOverride:'2026-11-03T04:30:00+01:00',ccy:'AUD',
 match:/^RBA Rate Decision(?: & Statement on Monetary Policy)?(?: ·.*)?$/i,
 event:'RBA Rate Decision & Statement on Monetary Policy · Nov 2026',actual:'4.85%',previous:'4.60%',forecast:'—',importance:'HIGH',
 label:'RELEASED · RBA CASH RATE RAISED TO 4.85%',
 source:'Reserve Bank of Australia · Monetary Policy Decision, 3 Nov 2026. Cash rate target raised 25bp to 4.85% from 4.60%.',
 url:'https://www.rba.gov.au/media-releases/2026/mr-26-30.html',status:'verified-primary',sourcePublishedAt:'2026-11-03',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-03',time:'16:00',dateOverride:'2026-11-03T16:00:00+01:00',ccy:'USD',
 match:/^JOLTS Job Openings(?: ·.*)?$/i,
 event:'JOLTS Job Openings · Sep 2026',actual:'7.5M',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · JOLTS JOB OPENINGS 7.5M',
 source:'U.S. Bureau of Labor Statistics · Job Openings and Labor Turnover, September 2026, released 3 Nov 2026 10:00 ET. Job openings were little changed at 7.5 million.',
 url:'https://www.bls.gov/news.release/jolts.nr0.htm',status:'verified-primary',sourcePublishedAt:'2026-11-03',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-03',time:'22:45',dateOverride:'2026-11-03T22:45:00+01:00',ccy:'NZD',
 match:/^NZ Employment Change q\/q(?: ·.*)?$/i,
 event:'NZ Employment Change q/q · Q3 2026',actual:'-0.1%',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · STATS NZ EMPLOYMENT -0.1% Q/Q',
 source:'Stats NZ · Labour market statistics, September 2026 quarter, released 4 Nov 2026 10:45 NZDT. Seasonally adjusted employed people were 2.891m, down 0.1% from 2.896m in June.',
 url:'https://www.stats.govt.nz/information-releases/labour-market-statistics-september-2026-quarter/',status:'verified-primary',sourcePublishedAt:'2026-11-04',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-03',time:'22:45',dateOverride:'2026-11-03T22:45:00+01:00',ccy:'NZD',
 match:/^NZ Unemployment Rate(?: ·.*)?$/i,
 event:'NZ Unemployment Rate · Q3 2026',actual:'5.7%',previous:'5.6%',forecast:'—',importance:'HIGH',
 label:'RELEASED · STATS NZ UNEMPLOYMENT 5.7%',
 source:'Stats NZ · Labour market statistics, September 2026 quarter, released 4 Nov 2026 10:45 NZDT. Seasonally adjusted unemployment was 5.7%, up from 5.6% in June.',
 url:'https://www.stats.govt.nz/information-releases/labour-market-statistics-september-2026-quarter/',status:'verified-primary',sourcePublishedAt:'2026-11-04',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-04',time:'09:30',dateOverride:'2026-11-04T09:30:00+01:00',ccy:'SEK',
 match:/^Riksbank Policy Rate Decision(?: & Monetary Policy Update)?(?: ·.*)?$/i,
 event:'Riksbank Policy Rate Decision & Monetary Policy Update · Nov 2026',actual:'2.00%',previous:'1.75%',forecast:'—',importance:'HIGH',
 label:'RELEASED · RIKSBANK RAISED TO 2.00%',
 source:'Sveriges Riksbank · Monetary Policy Decision, published 4 Nov 2026. Policy rate raised 25bp to 2.00%, effective 11 Nov 2026.',
 url:'https://www.riksbank.se/en-gb/monetary-policy/monetary-policy-report/2026/monetary-policy-decision-november-2026',status:'verified-primary',sourcePublishedAt:'2026-11-04',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-04',time:'11:00',dateOverride:'2026-11-04T11:00:00+01:00',ccy:'EUR',
 match:/^Euro Area Flash HICP Inflation y\/y(?: ·.*)?$/i,
 event:'Euro Area Flash HICP Inflation y/y · Oct 2026',actual:'4.0%',previous:'3.8%',forecast:'—',importance:'HIGH',
 label:'RELEASED · EURO AREA FLASH HICP 4.0% Y/Y',
 source:'Eurostat · Flash estimate, October 2026, published 4 Nov 2026. Euro area annual HICP inflation was 4.0%, up from 3.8% in September.',
 url:'https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/2-04112026-ap',status:'verified-primary',sourcePublishedAt:'2026-11-04',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-04',time:'16:00',dateOverride:'2026-11-05T16:00:00+01:00',ccy:'USD',
 match:/^ISM Services PMI(?: ·.*)?$/i,
 event:'ISM Services PMI · Oct 2026',actual:'54.5',previous:'54.9',forecast:'—',importance:'HIGH',
 label:'RELEASED · ISM SERVICES PMI 54.5',
 source:'Institute for Supply Management · October 2026 Services PMI, released 5 Nov 2026 at 10:00 ET. The November report history table confirms October 54.5 and September 54.9.',
 url:'https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/services/november/',status:'verified-primary',sourcePublishedAt:'2026-11-05',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:16:02Z',force:true},
{day:'2026-11-05',time:'10:00',dateOverride:'2026-11-05T10:00:00+01:00',ccy:'NOK',
 match:/^Norges Bank Policy Rate Decision(?: ·.*)?$/i,
 event:'Norges Bank Policy Rate Decision · Nov 2026',actual:'4.50%',previous:'4.50%',forecast:'—',importance:'HIGH',
 label:'RELEASED · NORGES BANK HELD AT 4.50%',
 source:'Norges Bank · Rate decision, meeting 4 Nov and published 5 Nov 2026. Policy rate kept unchanged at 4.50%.',
 url:'https://www.norges-bank.no/en/topics/monetary-policy/Monetary-policy-meetings/2026/november-2026/',status:'verified-primary',sourcePublishedAt:'2026-11-05',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-05',time:'13:00',dateOverride:'2026-11-05T13:00:00+01:00',ccy:'GBP',
 match:/^BoE Bank Rate Decision & MPC Minutes(?: ·.*)?$/i,
 event:'BoE Bank Rate Decision & MPC Minutes · Nov 2026',actual:'4.00%',previous:'3.75%',forecast:'—',importance:'HIGH',
 label:'RELEASED · BANK OF ENGLAND RAISED TO 4.00%',
 source:'Bank of England · November 2026 Monetary Policy Summary and Minutes, published 5 Nov. MPC raised Bank Rate 25bp to 4.00%.',
 url:'https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/november-2026',status:'verified-primary',sourcePublishedAt:'2026-11-05',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-06',time:'14:30',dateOverride:'2026-11-06T14:30:00+01:00',ccy:'CAD',
 match:/^Canada Employment Change(?: ·.*)?$/i,
 event:'Canada Employment Change · Oct 2026',actual:'0.0% m/m',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · CANADA EMPLOYMENT LEVEL 0.0% M/M',
 source:'Statistics Canada · Labour Force Survey, October 2026, released 6 Nov. Employment level was 21.1 million, with a 0.0% monthly change (rounded).',
 url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm',status:'verified-primary',sourcePublishedAt:'2026-11-06',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-06',time:'14:30',dateOverride:'2026-11-06T14:30:00+01:00',ccy:'CAD',
 match:/^Canada Unemployment Rate(?: ·.*)?$/i,
 event:'Canada Unemployment Rate · Oct 2026',actual:'6.7%',previous:'6.5%',forecast:'—',importance:'HIGH',
 label:'RELEASED · CANADA UNEMPLOYMENT 6.7%',
 source:'Statistics Canada · Labour Force Survey, October 2026, released 6 Nov. Unemployment rate rose 0.2 percentage points to 6.7%.',
 url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm',status:'verified-primary',sourcePublishedAt:'2026-11-06',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},
{day:'2026-11-06',time:'14:30',dateOverride:'2026-11-06T14:30:00+01:00',ccy:'USD',
 match:/^US Employment Situation \/ Nonfarm Payrolls(?: ·.*)?$/i,
 event:'US Employment Situation / Nonfarm Payrolls · Oct 2026',actual:'+165K',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · US NONFARM PAYROLLS +165K',
 source:'U.S. Bureau of Labor Statistics · Employment Situation, October 2026, released 6 Nov 2026 08:30 ET. Total nonfarm payroll employment rose by 165,000; unemployment rate was 4.1%.',
 url:'https://www.bls.gov/news.release/archives/empsit_11062026.htm',status:'verified-primary',sourcePublishedAt:'2026-11-06',releaseTimeVerified:true,verifiedAt:'2026-12-21T04:10:50Z',force:true},

 // 21 DEC 2026 · RBA NOVEMBER FINANCIAL AGGREGATES · OFFICIAL PRIMARY RELEASE.
 // Total private-sector credit grew 0.6% m/m in November, after 0.5% in October.
 // The issuer confirms the release date but not an intraday timestamp on this page.
 {day:'2026-12-21',time:'00:00',dateOverride:'2026-12-21T01:30:00+01:00',ccy:'AUD',
  match:/^Private Sector Credit m\/m(?: ·.*)?$/i,
  event:'Private Sector Credit m/m · Nov 2026',
  actual:'+0.6%',previous:'+0.5%',forecast:'—',importance:'MED',
  label:'RELEASED · RBA PRIMARY · NOVEMBER FINANCIAL AGGREGATES',
  source:'Reserve Bank of Australia · Financial Aggregates November 2026, released 21 Dec 2026. Total credit +0.6% m/m in November versus +0.5% in October.',
  url:'https://www.rba.gov.au/statistics/frequency/fin-agg/2026/fin-agg-1126.html',
  status:'verified-primary',sourcePublishedAt:'2026-12-21T00:30:00Z',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'01:30 CET',force:true},

 // 21 DEC 2026 · RBNZ C13 NOVEMBER CREDIT-CARD DATA · OFFICIAL PRIMARY RELEASE.
 {day:'2026-12-21',time:'00:00',dateOverride:'2026-12-21T00:00:00+01:00',ccy:'NZD',
  match:/^Credit Card Spending y\/y(?: ·.*)?$/i,
  event:'Credit Card Spending y/y · Nov 2026',
  actual:'+1.8%',previous:'+4.9%',forecast:'—',importance:'MED',
  label:'RELEASED · RBNZ PRIMARY · C13 NOVEMBER DATA',
  source:'Reserve Bank of New Zealand · Credit card spending (C13), released 21 Dec 2026. Total billings in New Zealand on a seasonally adjusted y/y basis were +1.8% in November versus +4.9% in October.',
  url:'https://www.rbnz.govt.nz/statistics/series/lending-and-monetary/credit-card-spending',
  status:'verified-primary',sourcePublishedAt:'2026-12-21',releaseTimeVerified:false,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'TBA',force:true},


 // 11 NOV 2026 · DESTatis FINAL OCTOBER CPI · OFFICIAL CORRECTION PUBLISHED 17 NOV.
 {day:'2026-11-11',time:'00:00',dateOverride:'2026-11-11T00:00:00Z',ccy:'EUR',
  match:/^German CPI m\/m(?: ·.*)?$/i,
  event:'German CPI m/m · Oct 2026 Final',
  actual:'-0.1%',previous:'+0.6%',forecast:'—',importance:'HIGH',
  label:'RELEASED · DESTatis FINAL · CORRECTED 17 NOV',
  source:'Destatis · Press Release No. 392, October 2026 final CPI, corrected 17 Nov 2026. Final CPI m/m -0.1%; September m/m +0.6%.',
  url:'https://www.destatis.de/EN/Press/2026/11/PE26_392_611.html',
  status:'verified-primary',sourcePublishedAt:'2026-11-17',releaseTimeVerified:false,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'TBA',force:true},

 // 27 OCT 2026 · CONFERENCE BOARD CONSUMER CONFIDENCE · OFFICIAL RELEASE.
 {day:'2026-10-27',time:'15:00',dateOverride:'2026-10-27T15:00:00+01:00',ccy:'USD',
  match:/^CB Consumer Confidence(?: ·.*)?$/i,
  event:'CB Consumer Confidence · Oct 2026',
  actual:'91.7',previous:'84.2',forecast:'—',importance:'HIGH',
  label:'RELEASED · CONFERENCE BOARD PRIMARY',
  source:'The Conference Board · October 2026 Consumer Confidence Index, released 27 Oct 2026. Index 91.7, up from 84.2 in September.',
  url:'https://www.conference-board.org/topics/consumer-confidence/index.cfm',
  status:'verified-primary',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'15:00 CET',force:true},

 // 27 OCT 2026 · RICHMOND FED MANUFACTURING SURVEY · PUBLICATION VERIFIED.
 {day:'2026-10-27',time:'15:00',dateOverride:'2026-10-27T15:00:00+01:00',ccy:'USD',
  match:/^Richmond Manufacturing Index(?: ·.*)?$/i,
  event:'Richmond Manufacturing Index · Oct 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'MED',
  label:'RELEASED · RICHMOND FED PRIMARY · DATA LINK ONLY',
  source:'Federal Reserve Bank of Richmond · October 2026 Manufacturing Survey was scheduled and published 27 Oct 2026. The official historical data file was not retrievable in this run, so no numeric index value is copied.',
  url:'https://www.richmondfed.org/region_communities/regional_data_analysis/business_surveys/about',
  status:'verified-primary-publication',sourcePublishedAt:'2026-10-27',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'15:00 CET',numericActualVerified:false,force:true},

 // 28 OCT 2026 · AUSTRALIAN CPI · OFFICIAL ABS RELEASE.
 {day:'2026-10-28',time:'01:30',dateOverride:'2026-10-28T01:30:00+01:00',ccy:'AUD',
  match:/^CPI y\/y(?: ·.*)?$/i,
  event:'CPI y/y · Sep (ABS Australia)',
  actual:'+4.3%',previous:'+4.0%',forecast:'—',importance:'HIGH',
  label:'RELEASED · ABS PRIMARY · SEPTEMBER CPI',
  source:'Australian Bureau of Statistics · September 2026 CPI, released 28 Oct 2026 11:30 AEDT. Annual CPI 4.3%, up from 4.0% in August.',
  url:'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia/sep-2026',
  status:'verified-primary',sourcePublishedAt:'2026-10-28T00:30:00Z',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'01:30 CET',force:true},

 // 30 OCT 2026 · AUSTRALIAN PRODUCER PRICE INDEXES · OFFICIAL ABS RELEASE.
 {day:'2026-10-30',time:'01:30',dateOverride:'2026-10-30T01:30:00+01:00',ccy:'AUD',
  match:/^Producer Price Indexes(?: ·.*)?$/i,
  event:'Producer Price Indexes · Sep quarter (ABS Australia)',
  actual:'+1.1% q/q',previous:'—',forecast:'—',importance:'MED',
  label:'RELEASED · ABS PRIMARY · SEPTEMBER QUARTER',
  source:'Australian Bureau of Statistics · Producer Price Indexes, September 2026 quarter, released 30 Oct 2026 11:30 AEDT. Final demand excluding exports rose 1.1% q/q.',
  url:'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/producer-price-indexes-australia/sep-2026',
  status:'verified-primary',sourcePublishedAt:'2026-10-30T00:30:00Z',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'01:30 CET',force:true},

 // 29 OCT 2026 · BEA ADVANCE GDP · OFFICIAL RELEASE.
 {day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
  match:/^Advance GDP q\/q(?: ·.*)?$/i,
  event:'Advance GDP q/q · Q3 (annualized, BEA)',
  actual:'+3.4% SAAR',previous:'+2.2% SAAR',forecast:'—',importance:'HIGH',
  label:'RELEASED · BEA PRIMARY · Q3 ADVANCE ESTIMATE',
  source:'U.S. Bureau of Economic Analysis · GDP Advance Estimate, Q3 2026, released 29 Oct 2026 08:30 EDT. Real GDP +3.4% SAAR versus +2.2% in Q2.',
  url:'https://www.bea.gov/news/2026/gdp-advance-estimate-3rd-quarter-2026/',
  status:'verified-primary',sourcePublishedAt:'2026-10-29T12:30:00Z',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'13:30 CET',force:true},

 // 29 OCT 2026 · BEA CORE PCE · OFFICIAL RELEASE.
 {day:'2026-10-29',time:'13:30',dateOverride:'2026-10-29T13:30:00+01:00',ccy:'USD',
  match:/^Core PCE Price Index m\/m(?: ·.*)?$/i,
  event:'Core PCE Price Index m/m · Sep (BEA)',
  actual:'+0.3%',previous:'+0.3%',forecast:'—',importance:'HIGH',
  label:'RELEASED · BEA PRIMARY · SEPTEMBER PCE',
  source:'U.S. Bureau of Economic Analysis · Personal Income and Outlays, September 2026, released 29 Oct 2026 08:30 EDT. Core PCE price index +0.3% m/m, unchanged from August.',
  url:'https://www.bea.gov/news/2026/personal-income-and-outlays-september-2026',
  status:'verified-primary',sourcePublishedAt:'2026-10-29T12:30:00Z',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'13:30 CET',force:true},

 // 28 OCT 2026 · RBNZ OFFICIAL CASH RATE DECISION · OFFICIAL RELEASE.
 {day:'2026-10-28',time:'02:00',dateOverride:'2026-10-28T02:00:00+01:00',ccy:'NZD',
  match:/^RBNZ Official Cash Rate Decision(?: ·.*)?$/i,
  event:'RBNZ Official Cash Rate Decision',
  actual:'2.75%',previous:'2.75%',forecast:'—',importance:'HIGH',
  label:'RELEASED · RBNZ PRIMARY · OCR HELD',
  source:'Reserve Bank of New Zealand · OCR held at 2.75% on 28 Oct 2026; official page updated at 2:00pm NZDT.',
  url:'https://www.rbnz.govt.nz/monetary-policy/about-monetary-policy/the-official-cash-rate',
  status:'verified-primary',sourcePublishedAt:'2026-10-28T13:00:00Z',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'02:00 CET',force:true},

 // 28 OCT 2026 · BANK OF CANADA RATE DECISION · OFFICIAL RELEASE.
 {day:'2026-10-28',time:'14:45',dateOverride:'2026-10-28T14:45:00+01:00',ccy:'CAD',
  match:/^Bank of Canada Rate Decision & Monetary Policy Report(?: ·.*)?$/i,
  event:'Bank of Canada Rate Decision & Monetary Policy Report',
  actual:'2.50%',previous:'2.25%',forecast:'—',importance:'HIGH',
  label:'RELEASED · BANK OF CANADA PRIMARY',
  source:'Bank of Canada · 28 Oct 2026 decision: overnight rate increased 25 bps to 2.50%, from 2.25%.',
  url:'https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/',
  status:'verified-primary',sourcePublishedAt:'2026-10-28',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'14:45 CET',force:true},

 // 30 OCT 2026 · BOJ GOVERNOR UEDA PRESS CONFERENCE · PUBLICATION/HELD STATUS.
 {day:'2026-10-30',time:'00:00',dateOverride:'2026-10-30T00:00:00Z',ccy:'JPY',
  match:/^BoJ Governor Ueda Press Conference(?: ·.*|\s*\(.*)?$/i,
  event:'BoJ Governor Ueda Press Conference (rate decision & Outlook Report time TBA)',
  actual:'Held',previous:'—',forecast:'—',importance:'HIGH',
  label:'HELD · BOJ PRIMARY · MEETING-DAY EVENT',
  source:'Bank of Japan · 29–30 Oct 2026 Monetary Policy Meeting concluded on 30 Oct. The press-conference event is marked held; no numeric actual applies.',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  status:'verified-primary-publication',sourcePublishedAt:'2026-10-30',releaseTimeVerified:false,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'TBA',numericActualVerified:false,force:true},

 // 30 OCT 2026 · BLS EMPLOYMENT COST INDEX · OFFICIAL RELEASE.
 {day:'2026-10-30',time:'13:30',dateOverride:'2026-10-30T13:30:00+01:00',ccy:'USD',
  match:/^Employment Cost Index(?: q\/q)?(?: ·.*)?$/i,
  event:'Employment Cost Index · Q3',
  actual:'+0.8%',previous:'+0.9%',forecast:'—',importance:'HIGH',
  label:'RELEASED · BLS PRIMARY · SEPTEMBER 2026',
  source:'U.S. Bureau of Labor Statistics · Employment Cost Index, September 2026, released 30 Oct 2026 08:30 ET. Civilian compensation costs +0.8% q/q.',
  url:'https://www.bls.gov/news.release/archives/eci_10302026.htm',
  status:'verified-primary',sourcePublishedAt:'2026-10-30T12:30:00Z',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T04:36:16Z',timeLabel:'13:30 CET',force:true},


 // 21 DEC 2026 · EURO AREA FLASH CONSUMER CONFIDENCE · EUROPEAN COMMISSION PRIMARY RELEASE.
 // DG ECFIN's 21 Dec PDF reports euro-area flash CCI -16.1 (November -16.9).
 // The official schedule confirms the 16:00 CET slot; retain primary provenance and do not infer a forecast.
 {day:'2026-12-21',time:'16:00',dateOverride:'2026-12-21T16:00:00+01:00',ccy:'EUR',
  match:/^(?:Euro Area )?(?:Flash )?Consumer Confidence(?: ·.*)?$/i,
  event:'Euro Area Flash Consumer Confidence · Dec 2026',
  actual:'-16.1',previous:'-16.9',forecast:'—',importance:'MED',
  label:'RELEASED · EUROPEAN COMMISSION PRIMARY · DEC 2026',
  source:'European Commission DG ECFIN · Flash Consumer Confidence Indicator for the EU and euro area, 21 Dec 2026; euro-area reading -16.1, previous -16.9.',
  url:'https://economy-finance.ec.europa.eu/document/download/e5a73381-87b3-463f-8502-11a8c2f67171_en?filename=Flash_consumer_2026_12_en.pdf',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-21',releaseTimeVerified:true,
  verifiedAt:'2026-12-21T15:37:00Z',force:true},


// 21 DEC 2026 · STATS NZ NEW ZEALAND ACTIVITY INDEX · PRIMARY VERIFIED.
// Stats NZ reports November annual activity index growth of 1.7% versus November 2025;
// the previous October update was +1.9% versus October 2025. This composite uses eight
// monthly indicators and is not a GDP growth estimate. Exact release time is not stated;
// most Stats NZ releases are 10:45am NZDT, so keep the displayed time TBA.
{day:'2026-12-21',time:'TBA',dateOverride:'2026-12-21T00:00:00+01:00',ccy:'NZD',
 match:/^New Zealand Activity Index(?: ·.*)?$/i,
 event:'New Zealand Activity Index · Nov 2026',
 actual:'+1.7% y/y',previous:'+1.9% y/y',forecast:'—',importance:'MED',
 label:'RELEASED · NZAC +1.7% y/y · PRIMARY VERIFIED',
 source:'Stats NZ New Zealand Activity Index update dated 21 Dec 2026: annual index activity increased 1.7% compared with November 2025; the prior October update reported +1.9% versus October 2025. NZAC combines eight monthly indicators and is not a GDP growth estimate. Stats NZ says most releases are published at 10:45am; the exact time for this update is not stated, so TradingLab displays TBA and retains the source publication date.',
 url:'https://www.stats.govt.nz/indicators/new-zealand-activity-index/',
 status:'verified-primary',numericActualVerified:true,
 releaseTimeVerified:false,timeLabel:'TBA',sourcePublishedAt:'2026-12-21',verifiedAt:'2026-12-21T23:36:16Z',force:true},
// 21 DEC 2026 · CHICAGO FED NATIONAL ACTIVITY INDEX · PRIMARY VERIFIED FROM FRED.
// FRED, sourced from the Federal Reserve Bank of Chicago, now shows November 2026 at -0.15
// and October revised to 0.00; FRED updated 21 Dec 2026 at 07:35 CST.
// The Chicago Fed official release calendar confirms publication on 21 Dec at 08:30 ET.
{day:'2026-12-21',time:'14:30',dateOverride:'2026-12-21T14:30:00+01:00',ccy:'USD',
 match:/^(?:Chicago Fed )?National Activity Index(?: ·.*)?$/i,
 event:'Chicago Fed National Activity Index · Nov 2026',
 actual:'-0.15',previous:'0.00',forecast:'—',importance:'LOW',
 label:'RELEASED · CFNAI -0.15 · PRIMARY VERIFIED',
 source:'FRED series CFNAI, sourced from the Federal Reserve Bank of Chicago, shows November 2026 at -0.15 and October revised to 0.00. FRED updated 21 Dec 2026 at 07:35 CST; the Chicago Fed official release calendar confirms publication on 21 Dec at 08:30 ET. No consensus forecast was supplied.',
 url:'https://fred.stlouisfed.org/series/CFNAI',
 status:'verified-primary',numericActualVerified:true,
 releaseTimeVerified:true,sourcePublishedAt:'2026-12-21T13:35:00Z',verifiedAt:'2026-12-21T23:52:00Z',force:true},

{day:'2026-12-22',time:'11:30',dateOverride:'2026-12-22T01:30:00+01:00',ccy:'AUD',
 match:/^(?:RBA )?Monetary Policy Meeting Minutes(?: · 8 Dec 2026)?$/i,
 event:'RBA Monetary Policy Meeting Minutes · 8 Dec 2026',
 actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
 label:'RELEASED · RBA PRIMARY · DECEMBER BOARD MINUTES',
 source:'Reserve Bank of Australia · Minutes of the Monetary Policy Board meeting held 7–8 December 2026, published 22 Dec 2026 at 11:30 AEDT. The Board unanimously held the cash rate at 4.85%; members saw plausible scenarios for both tighter and looser policy in 2027. Qualitative publication; no numerical Actual or consensus.',
 url:'https://www.rba.gov.au/monetary-policy/rba-board-minutes/2026/2026-12-08.html',
 status:'verified-primary',numericActualVerified:false,
 sourcePublishedAt:'2026-12-22T00:30:00Z',releaseTimeVerified:true,timeLabel:'01:30',
 verifiedAt:'2026-12-22T03:39:00Z',force:true},

// 22 DEC 2026 · BOJ INDICATORS FOR CORE CPI · OFFICIAL RESEARCH DATA PUBLISHED.
{day:'2026-12-22',time:'14:00',dateOverride:'2026-12-22T06:00:00+01:00',ccy:'JPY',
 match:/^(?:(?:BoJ )?Indicators for Core CPI(?: · Nov 2026)?|BOJ Core CPI y\/y)$/i,
 event:'BoJ Indicators for Core CPI · Nov 2026',
 actual:'Published',previous:'—',forecast:'—',importance:'LOW',
 label:'RELEASED · BOJ CORE CPI INDICATORS · PRIMARY',
 source:'Bank of Japan Research Data page lists the 22 Dec 2026 Charts and Data for Indicators for Core CPI. The BOJ release schedule specifies 14:00 JST. Qualitative publication status only; the workbook contains multiple core indicators, so no single numerical Actual is asserted.',
 url:'https://www.boj.or.jp/en/research/research_data/cpi/',
 status:'verified-primary',numericActualVerified:false,
 sourcePublishedAt:'2026-12-22T05:00:00Z',releaseTimeVerified:true,timeLabel:'14:00 JST',
 verifiedAt:'2026-12-22T06:40:00Z',force:true},

// 22 DEC 2026 · ONS Q3 GDP · OFFICIAL RELEASE PUBLISHED.
{day:'2026-12-22',time:'07:00',dateOverride:'2026-12-22T08:00:00+01:00',ccy:'GBP',
 match:/^(?:Final GDP q\/q|GDP Quarterly National Accounts|UK GDP Quarterly National Accounts)(?: · Q3 2026)?$/i,
 event:'UK GDP Quarterly National Accounts · Q3 2026',
 actual:'0.6%',previous:'0.7%',forecast:'—',importance:'HIGH',
 label:'RELEASED · ONS PRIMARY · Q3 GDP +0.6% Q/Q',
 source:'Office for National Statistics · GDP quarterly national accounts, UK: July to September 2026. Q3 real GDP grew 0.6% q/q, revised down by 0.1 percentage point from the previous 0.7% estimate. Published 22 Dec 2026 at 07:00 GMT.',
 url:'https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/quarterlynationalaccounts/julytoseptember2026',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-22T07:00:00Z',releaseTimeVerified:true,timeLabel:'08:00',
 verifiedAt:'2026-12-22T07:36:16Z',force:true},

// 22 DEC 2026 · ONS BALANCE OF PAYMENTS · PRIMARY DATA RELEASED.
{day:'2026-12-22',time:'07:00',dateOverride:'2026-12-22T08:00:00+01:00',ccy:'GBP',
 match:/^(?:Current Account|UK Current Account)(?: · Q3 2026)?$/i,
 event:'UK Current Account · Q3 2026',
 actual:'-£14.2bn',previous:'-£7.9bn',forecast:'—',importance:'MED',
 label:'RELEASED · ONS PRIMARY · UNDERLYING DEFICIT £14.2BN',
 source:'Office for National Statistics · Balance of payments, UK: July to September 2026. The underlying current account deficit excluding precious metals widened to £14.2bn (1.8% of GDP) in Q3 2026 from £7.9bn in Q2; the headline including precious metals was £14.0bn. Released 22 Dec 2026 at 07:00 GMT.',
 url:'https://www.ons.gov.uk/economy/nationalaccounts/balanceofpayments/bulletins/balanceofpayments/julytoseptember2026',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-22T07:00:00Z',releaseTimeVerified:true,timeLabel:'08:00',
 verifiedAt:'2026-12-22T08:30:00Z',force:true},

 // 22 DEC 2026 · ONS Q3 QUARTERLY SECTOR ACCOUNTS · PRIMARY RELEASED.
 {day:'2026-12-22',time:'07:00',dateOverride:'2026-12-22T08:00:00+01:00',ccy:'GBP',
  match:/^(?!.*time series)(?:UK )?Quarterly sector accounts/i,
  event:'UK Quarterly Sector Accounts · Q3 2026',
  actual:'7.9%',previous:'8.1%',forecast:'—',importance:'MED',
  label:'RELEASED · ONS PRIMARY · HOUSEHOLD SAVING RATIO 7.9%',
  source:'Office for National Statistics · Quarterly sector accounts, UK: July to September 2026. The household saving ratio decreased 0.2 percentage points to 7.9% in Q3 from 8.1% in Q2; real household disposable income per head growth was flat at 0.0%, after +0.8% in Q2. Released 22 Dec 2026 at 07:00 GMT.',
  url:'https://www.ons.gov.uk/economy/nationalaccounts/uksectoraccounts/bulletins/quarterlysectoraccounts/julytoseptember2026',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-22T07:00:00Z',releaseTimeVerified:true,timeLabel:'08:00',
  verifiedAt:'2026-12-22T08:30:00Z',force:true},

 // 22 DEC 2026 · ONS UK ECONOMIC ACCOUNTS · PRIMARY RELEASED.
 {day:'2026-12-22',time:'07:00',dateOverride:'2026-12-22T08:00:00+01:00',ccy:'GBP',
  match:/^UK Economic Accounts(?: · Q3 2026|: July to September 2026)?$/i,
  event:'UK Economic Accounts · Q3 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'MED',
  label:'RELEASED · ONS PRIMARY · Q3 ECONOMIC ACCOUNTS',
  source:'Office for National Statistics · UK Economic Accounts: July to September 2026. Released 22 Dec 2026 at 07:00 GMT; includes national product, income and expenditure, sector accounts and balance of payments. Qualitative publication; no single numerical Actual is asserted.',
  url:'https://www.ons.gov.uk/releases/ukeconomicaccountsjulytoseptember2026',
  status:'verified-primary',numericActualVerified:false,
  sourcePublishedAt:'2026-12-22T07:00:00Z',releaseTimeVerified:true,timeLabel:'08:00',
  verifiedAt:'2026-12-22T08:30:00Z',force:true},

 // 22 DEC 2026 · ONS NOVEMBER PUBLIC SECTOR FINANCES · PRIMARY RELEASED.
 {day:'2026-12-22',time:'07:00',dateOverride:'2026-12-22T08:00:00+01:00',ccy:'GBP',
  match:/^(?:Public sector finances, UK: November 2026|UK Public Sector Finances · Nov 2026|Public Sector Net Borrowing)$/i,
  event:'UK Public Sector Finances · Nov 2026',
  actual:'£8.7bn',previous:'£9.8bn',forecast:'—',importance:'MED',
  label:'RELEASED · ONS PRIMARY · NET BORROWING £8.7BN',
  source:'Office for National Statistics · Public sector finances, UK: November 2026. Public sector net borrowing was £8.7bn, versus £9.8bn in November 2025, £1.1bn (11.5%) lower and £0.6bn below the OBR forecast. Released 22 Dec 2026 at 07:00 GMT.',
  url:'https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/bulletins/publicsectorfinances/november2026',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-22T07:00:00Z',releaseTimeVerified:true,timeLabel:'08:00',
  verifiedAt:'2026-12-22T08:30:00Z',force:true},

 
 // ONS 22 DEC 2026 · 09:30 GMT / 10:30 CET · FUTURE AT 09:36 CET.
 {date:'2026-12-22T10:30:00+01:00',ccy:'GBP',event:'Business Investment · Q3 2026 Revised Results',match:/Business investment in the UK|Business Investment/i,importance:'MED',source:'Office for National Statistics release schedule · Business investment in the UK: July to September 2026 revised results, 22 Dec 2026 at 09:30 GMT (10:30 CET). Not yet published at the 09:36 CET audit.',url:'https://www.ons.gov.uk/releases/businessinvestmentintheukjulytoseptember2026revisedresults',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
  {date:'2026-12-22T10:30:00+01:00',ccy:'GBP',event:'Quarterly Economic Commentary · Q3 2026',match:/Quarterly economic commentary/i,importance:'MED',source:'Office for National Statistics release schedule · Quarterly economic commentary: July to September 2026, 22 Dec 2026 at 09:30 GMT (10:30 CET). Narrative publication; not yet published at the 09:36 CET audit.',url:'https://www.ons.gov.uk/releases/quarterlyeconomiccommentaryjulytoseptember2026',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
 // 22 DEC 2026 · RIKSBANK MINUTES · OFFICIAL CALENDAR MARKS PUBLISHED.
 {day:'2026-12-22',time:'09:30',dateOverride:'2026-12-22T09:30:00+01:00',ccy:'SEK',
  match:/^Riksbank Minutes · 15 Dec 2026 Monetary Policy Meeting$/i,
  event:'Riksbank Minutes · 15 Dec 2026 Monetary Policy Meeting',
  actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · RIKSBANK DECEMBER MINUTES · PRIMARY',
  source:'Sveriges Riksbank official calendar marks the minutes from the 15 Dec 2026 monetary policy meeting as Published on the website at 09:30 CET on 22 Dec 2026. Publication-only confirmation; no numeric Actual.',
  url:'https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2026/2026-12-22/',
  status:'verified-primary',numericActualVerified:false,
  sourcePublishedAt:'2026-12-22T08:30:00Z',releaseTimeVerified:true,timeLabel:'09:30',
  verifiedAt:'2026-12-22T09:36:16Z',force:true},

 // 22 DEC 2026 · ONS BUSINESS INVESTMENT Q3 REVISED RESULTS · RELEASED.
 {day:'2026-12-22',time:'10:30',dateOverride:'2026-12-22T10:30:00+01:00',ccy:'GBP',
  match:/^(?:Business Investment · Q3 2026 Revised Results|Revised Business Investment q\/q)$/i,
  event:'Business Investment · Q3 2026 Revised Results',
  actual:'2.4%',previous:'0.4%',forecast:'—',importance:'MED',
  label:'RELEASED · ONS PRIMARY · BUSINESS INVESTMENT +2.4% Q/Q · REVISED UP FROM +0.4%',
  source:'Office for National Statistics, Business investment in the UK: July to September 2026 revised results, released 22 Dec 2026 at 09:30 GMT. Business investment rose 2.4% q/q, revised up from the provisional 0.4%; whole-economy GFCF rose 1.2% q/q. No consensus inferred.',
  url:'https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/businessinvestment/julytoseptember2026revisedresults',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-22T09:30:00Z',releaseTimeVerified:true,timeLabel:'10:30',
  verifiedAt:'2026-12-22T11:36:16Z',force:true},

 // 22 DEC 2026 · ONS QUARTERLY ECONOMIC COMMENTARY Q3 · RELEASED.
 {day:'2026-12-22',time:'10:30',dateOverride:'2026-12-22T10:30:00+01:00',ccy:'GBP',
  match:/^Quarterly Economic Commentary · Q3 2026$/i,
  event:'Quarterly Economic Commentary · Q3 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'MED',
  label:'RELEASED · ONS PRIMARY · Q3 ECONOMIC COMMENTARY',
  source:'Office for National Statistics, Quarterly economic commentary: July to September 2026, released 22 Dec 2026 at 09:30 GMT. Narrative publication; no single numeric Actual is inferred.',
  url:'https://www.ons.gov.uk/economy/nationalaccounts/uksectoraccounts/articles/quarterlyeconomiccommentary/julytoseptember2026/pdf',
  status:'verified-primary',numericActualVerified:false,
  sourcePublishedAt:'2026-12-22T09:30:00Z',releaseTimeVerified:true,timeLabel:'10:30',
  verifiedAt:'2026-12-22T11:36:16Z',force:true},

 // 22 DEC 2026 · CBI GROWTH INDICATOR · OFFICIAL PRIMARY PUBLICATION.
 {day:'2026-12-22',time:'01:01',dateOverride:'2026-12-22T01:01:00+01:00',ccy:'GBP',
  match:/^CBI December Growth Indicator$/i,
  event:'CBI December Growth Indicator',
  actual:'-12%',previous:'—',forecast:'—',importance:'MED',
  label:'RELEASED · CBI GROWTH INDICATOR · PRIMARY',
  source:'CBI official Media Centre article published 22 Dec 2026: private-sector activity fell 12% in the three months to December, and firms expect a further decline over the next three months. The CBI survey-release schedule lists the publication at 00:01 UK time.',
  url:'https://www.cbi.org.uk/media-centre/articles/private-sector-activity-ends-2026-on-a-subdued-note-cbi-growth-indicator/',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-22T00:01:00Z',releaseTimeVerified:true,timeLabel:'01:01',
  verifiedAt:'2026-12-22T12:44:00Z',force:true},

// 22 DEC 2026 · ONS CONSUMER TRENDS · OFFICIAL RELEASE VERIFIED.
{day:'2026-12-22',time:'09:30',dateOverride:'2026-12-22T10:30:00+01:00',ccy:'GBP',
 match:/^Consumer trends, UK|Consumer Trends/i,
 event:'Consumer Trends · Real Household Spending q/q · Q3 2026',
 actual:'0.6%',previous:'—',forecast:'—',importance:'MED',
 label:'RELEASED · ONS PRIMARY · REAL HOUSEHOLD SPENDING +0.6% Q/Q',
 source:'Office for National Statistics, Consumer trends, UK: July to September 2026, released 22 Dec 2026 at 09:30 GMT. Real household spending (household final consumption expenditure, chained volume measure) grew 0.6% q/q in Q3 2026 and 1.7% y/y. No market consensus is published or inferred.',
 url:'https://www.ons.gov.uk/economy/nationalaccounts/satelliteaccounts/bulletins/consumertrends/julytoseptember2026',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-22T09:30:00Z',releaseTimeVerified:true,timeLabel:'10:30',
 verifiedAt:'2026-12-22T10:36:16Z',force:true},
// 22 DEC 2026 · NORWAY LABOUR FORCE SURVEY · SSB PRIMARY ACTUAL.
 {day:'2026-12-22',time:'08:00',dateOverride:'2026-12-22T08:00:00+01:00',ccy:'NOK',
  match:/^(?:Norway )?(?:LFS )?Unemployment Rate(?: ·.*)?$|^Unemployment rate(?: · trend)?(?: ·.*)?$/i,
  event:'Norway LFS Unemployment Rate · Nov 2026',
  actual:'4.6%',previous:'4.5%',forecast:'—',importance:'HIGH',
  label:'RELEASED · SSB PRIMARY · 4.6%',
  source:'Statistics Norway (SSB) Labour Force Survey trend (15–74), published 22 Dec 2026 at 08:00 CET: November unemployment 4.6%; October revised from 4.7% to 4.5%.',
  url:'https://www.ssb.no/arbeid-og-lonn/sysselsetting/statistikk/arbeidskraftundersokelsen/artikler/arbeidsledigheten-pa-4-6-prosent',
  status:'verified-primary',numericActualVerified:true,sourcePublishedAt:'2026-12-22',
  releaseTimeVerified:true,timeLabel:'08:00',verifiedAt:'2026-12-23T00:16:52Z',force:true},
// 23 DEC 2026 · BOJ OCTOBER MPM MINUTES · RELEASE CONFIRMED.
 {day:'2026-12-23',time:'00:50',dateOverride:'2026-12-23T00:50:00+01:00',ccy:'JPY',
  match:/^(?:BoJ )?Monetary Policy Meeting Minutes(?: · 29–30 Oct 2026)?$/i,
  event:'BoJ Monetary Policy Meeting Minutes · 29–30 Oct 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · BOJ MINUTES · PRIMARY VERIFIED',
  source:'Bank of Japan · Minutes of the Monetary Policy Meeting on October 29 and 30, 2026. The official English PDF was published on 23 Dec 2026 at 08:50 JST. Qualitative publication only; no numeric Actual is inferred.',
  url:'https://www.boj.or.jp/en/mopo/mpmsche_minu/minu_2026/g261030.pdf',
  status:'verified-primary',numericActualVerified:false,sourcePublishedAt:'2026-12-23T08:50:00+09:00',
  releaseTimeVerified:true,timeLabel:'00:50',verifiedAt:'2026-12-23T01:44:00Z',force:true},
 // 23 DEC 2026 · JAPAN MONTHLY LABOUR SURVEY OCT FINAL · MHLW PRIMARY.
 {day:'2026-12-23',time:'00:30',dateOverride:'2026-12-23T00:30:00+01:00',ccy:'JPY',
  match:/Monthly Labour Survey|Monthly Labour Statistics|毎月勤労統計調査/i,
  event:'Japan Monthly Labour Survey · Oct 2026 Final',
  actual:'Nominal +3.5% y/y · Real +0.7% y/y',previous:'Nominal +3.6% · Real +0.9%',forecast:'—',importance:'MED',
  label:'RELEASED · MHLW OFFICIAL FINAL · PRIMARY VERIFIED',
  source:'MHLW October 2026 Monthly Labour Survey final results: total cash earnings 310,293 yen, +3.5% y/y; real cash earnings index 82.5, +0.7% y/y using CPI excluding imputed rent. Final report supersedes the 8 Dec preliminary estimates (+3.6% nominal; +0.9% real). No consensus forecast is asserted.',
  url:'https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r08/2610r/dl/pdf2610r.pdf',
  status:'verified-primary',numericActualVerified:false,sourcePublishedAt:'2026-12-23T08:30:00+09:00',
  releaseTimeVerified:true,timeLabel:'00:30',verifiedAt:'2026-12-23T06:45:02Z',force:true},
 // 23 DEC 2026 · BOJ BIS LBS/CBS · OFFICIAL PUBLICATION CONFIRMED.
 {day:'2026-12-23',time:'00:50',dateOverride:'2026-12-23T00:50:00+01:00',ccy:'JPY',
  match:/BIS International Locational Banking Statistics and International Consolidated Banking Statistics in Japan/i,
  event:'BIS International Locational & Consolidated Banking Statistics · End-Sep 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · BOJ OFFICIAL STATISTICS · PRIMARY VERIFIED',
  source:'Bank of Japan published the Results of BIS International Locational Banking Statistics and International Consolidated Banking Statistics in Japan (end-September 2026) on 23 Dec 2026 at 08:50 JST. Net external claims reported by banks located in Japan were $3,650.5bn, up $130.5bn q/q. This is a multi-metric statistical release; no single numeric Actual is asserted.',
  url:'https://www.boj.or.jp/en/statistics/bis/ibs/ehqibs.htm',
  status:'verified-primary',numericActualVerified:false,sourcePublishedAt:'2026-12-22T23:50:00Z',
  releaseTimeVerified:true,timeLabel:'00:50',verifiedAt:'2026-12-23T06:36:19Z',force:true},

// 23 DEC 2026 · GERMAN IMPORT PRICES · DESTATIS PRIMARY RELEASE.
{day:'2026-12-23',time:'08:00',dateOverride:'2026-12-23T08:00:00+01:00',ccy:'EUR',
 match:/^German Import Prices m\/m(?: ·.*)?$/i,
 event:'German Import Prices m/m · Nov 2026',
 actual:'-0.3%',previous:'+1.8%',forecast:'—',importance:'MED',
 label:'RELEASED · DESTATIS PRIMARY · IMPORT PRICES -0.3% M/M',
 source:'Destatis press release No. 455, 23 Dec 2026: November import prices fell 0.3% m/m and rose 11.3% y/y; October import prices rose 1.8% m/m. The exact 08:00 CET event time comes from the calendar provider and is not independently confirmed by Destatis.',
 url:'https://www.destatis.de/EN/Press/2026/12/PE26_455_614.html',
 status:'verified-primary',numericActualVerified:true,
 releaseTimeVerified:false,timeLabel:'08:00 · provider time',
 verifiedAt:'2026-12-23T10:36:16Z',force:true},
// 23 DEC 2026 · SWEDISH PRODUCER PRICE INDEX · STATISTICS SWEDEN PRIMARY RELEASE.
{day:'2026-12-23',time:'08:00',dateOverride:'2026-12-23T08:00:00+01:00',ccy:'SEK',
 match:/^(?:Swedish )?(?:PPI y\/y|PPI YoY|Producer Price Index y\/y)(?: ·.*)?$/i,
 event:'Swedish PPI y/y · Nov 2026',
 actual:'+13.5%',previous:'+11.8%',forecast:'—',importance:'MED',
 label:'RELEASED · SCB PRIMARY · +13.5% Y/Y',
 source:'Statistics Sweden (SCB) statistical news, published 23 Dec 2026 at 08:00 CET: Producer Price Index rose 13.5% y/y in November, from 11.8% in October.',
 url:'https://www.scb.se/hitta-statistik/statistik-efter-amne/priser-och-ekonomiska-tendenser/priser/prisindex-i-producent-och-importled-ppi/pong/statistiknyhet/prisindex-i-producent--och-importled-november-2026/',
 status:'verified-primary',numericActualVerified:true,sourcePublishedAt:'2026-12-23T08:00:00+01:00',
 releaseTimeVerified:true,timeLabel:'08:00',verifiedAt:'2026-12-23T11:36:00Z',force:true},
{day:'2026-12-23',time:'08:00',dateOverride:'2026-12-23T08:00:00+01:00',ccy:'SEK',
 match:/^(?:Swedish )?(?:PPI m\/m|PPI MoM|Producer Price Index m\/m)(?: ·.*)?$/i,
 event:'Swedish PPI m/m · Nov 2026',
 actual:'+2.7%',previous:'—',forecast:'—',importance:'MED',
 label:'RELEASED · SCB PRIMARY · +2.7% M/M',
 source:'Statistics Sweden (SCB) statistical news, published 23 Dec 2026 at 08:00 CET: Producer Price Index rose 2.7% m/m in November.',
 url:'https://www.scb.se/hitta-statistik/statistik-efter-amne/priser-och-ekonomiska-tendenser/priser/prisindex-i-producent-och-importled-ppi/pong/statistiknyhet/prisindex-i-producent--och-importled-november-2026/',
 status:'verified-primary',numericActualVerified:true,sourcePublishedAt:'2026-12-23T08:00:00+01:00',
 releaseTimeVerified:true,timeLabel:'08:00',verifiedAt:'2026-12-23T11:36:00Z',force:true},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^(?:GDP Third Estimate q\/q|GDP q\/q|Final GDP q\/q)(?: ·.*)?$/i,event:'GDP Third Estimate q/q · Q3 2026',actual:'4.3%',previous:'4.3%',forecast:'—',importance:'HIGH',
 label:'RELEASED · BEA PRIMARY · Q3 GDP 4.3% SAAR',source:"U.S. Bureau of Economic Analysis, GDP Third Estimate released 23 Dec 2026 at 08:30 ET: real GDP increased 4.3% SAAR in Q3, unchanged from the second estimate. Current-dollar GDP +6.3%; real final sales to private domestic purchasers +5.5%; core PCE price index +2.6% SAAR.",url:'https://www.bea.gov/news/2026/gdp-third-estimate-industries-corporate-profits-state-gdp-and-state-personal-income-3rd',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T13:36:44Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^(?:Core PCE Price Index m\/m|Core PCE)(?: ·.*)?$/i,event:'Core PCE Price Index m/m · Nov 2026',actual:'0.2%',previous:'0.3%',forecast:'—',importance:'HIGH',
 label:'RELEASED · BEA PRIMARY · CORE PCE +0.2% M/M',source:"BEA Personal Income and Outlays, November 2026, released 23 Dec 2026 at 08:30 ET: core PCE price index +0.2% m/m and +3.4% y/y; October monthly change was +0.3%. No consensus asserted.",url:'https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T13:36:44Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^(?:PCE Price Index m\/m|PCE Price Index)(?: ·.*)?$/i,event:'PCE Price Index m/m · Nov 2026',actual:'0.1%',previous:'0.3%',forecast:'—',importance:'HIGH',
 label:'RELEASED · BEA PRIMARY · PCE +0.1% M/M',source:"BEA Personal Income and Outlays, November 2026, released 23 Dec 2026 at 08:30 ET: headline PCE price index +0.1% m/m and +3.8% y/y; October monthly change was +0.3%. No consensus asserted.",url:'https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T13:36:44Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^(?:Personal Income(?: m\/m)?|Personal Income Change)(?: ·.*)?$/i,event:'Personal Income m/m · Nov 2026',actual:'+0.3%',previous:'+0.8%',forecast:'—',importance:'HIGH',
 label:'RELEASED · BEA PRIMARY · PERSONAL INCOME +0.3% M/M',
 source:'BEA Personal Income and Outlays, November 2026, released 23 Dec 2026 at 08:30 ET: personal income increased $94.3 billion (+0.3% m/m); October was +0.8%. No consensus asserted.',
 url:'https://www.bea.gov/sites/default/files/2026-12/pi1126.pdf',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T21:36:00Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^(?:Personal Spending(?: m\/m)?|Personal Consumption Expenditures(?: m\/m)?|Consumer Spending(?: m\/m)?)(?: ·.*)?$/i,event:'Personal Spending (current-dollar PCE) m/m · Nov 2026',actual:'+0.4%',previous:'+0.2%',forecast:'—',importance:'HIGH',
 label:'RELEASED · BEA PRIMARY · PERSONAL SPENDING +0.4% M/M',
 source:'BEA Personal Income and Outlays, November 2026, released 23 Dec 2026 at 08:30 ET: current-dollar PCE increased $89.2 billion (+0.4% m/m); October was +0.2%. Real PCE increased +0.3% m/m; the personal saving rate was 4.2%. No consensus asserted.',
 url:'https://www.bea.gov/sites/default/files/2026-12/pi1126.pdf',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T21:36:00Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^(?:Initial Jobless Claims|Unemployment Claims)(?: ·.*)?$/i,event:'Initial Jobless Claims · week ending 19 Dec 2026',actual:'181K',previous:'181K',forecast:'—',importance:'MED',
 label:'RELEASED · DOL PRIMARY · 181K',source:"U.S. Department of Labor Unemployment Insurance Weekly Claims, released 23 Dec 2026 at 08:30 ET: seasonally adjusted initial claims were 181,000 for the week ending 19 Dec, unchanged from the prior unrevised 181,000; four-week average 184,500, down 2,500.",url:'https://www.dol.gov/ui/data.pdf',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T13:36:44Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^(?:Durable Goods Orders m\/m|Durable Goods Orders)(?: ·.*)?$/i,event:'Durable Goods Orders m/m · Nov 2026',actual:'-1.6%',previous:'+0.1%',forecast:'—',importance:'HIGH',
 label:'RELEASED · CENSUS PRIMARY · DURABLE GOODS -1.6% M/M',source:'U.S. Census Bureau Advance Report on Durable Goods, released 23 Dec 2026 at 08:30 ET: November new orders fell 1.6% to $340.6 billion after a 0.1% October increase. Orders excluding transportation fell 0.2%; excluding defense fell 2.1%. No consensus asserted.',url:'https://www.census.gov/manufacturing/m3/adv/current/index.html',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T13:41:30Z',force:true
},
{
 day:'2026-12-23',time:'14:30',dateOverride:'2026-12-23T14:30:00+01:00',ccy:'USD',
 match:/^(?:US )?Core Durable Goods Orders m\/m(?: ·.*)?$/i,event:'US Core Durable Goods Orders m/m · Nov 2026',actual:'-0.2%',previous:'—',forecast:'—',importance:'MED',
 label:'RELEASED · CENSUS PRIMARY · EX-TRANSPORT ORDERS -0.2% M/M',source:'U.S. Census Bureau Advance Report on Durable Goods, released 23 Dec 2026 at 08:30 ET: November new orders excluding transportation decreased 0.2%. No consensus asserted.',url:'https://www.census.gov/manufacturing/m3/adv/current/index.html',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30',verifiedAt:'2026-12-23T13:41:30Z',force:true
},
{
 day:'2026-12-24',time:'00:50',dateOverride:'2026-12-24T00:50:00+01:00',ccy:'JPY',
 match:/^(?:SPPI.*|Services Producer Price Index.*)$/i,
 event:'Services Producer Price Index y/y · Nov 2026',actual:'+3.7%',previous:'+4.2%',forecast:'—',importance:'MED',
 label:'RELEASED · BANK OF JAPAN PRIMARY · SPPI +3.7% Y/Y',
 source:'Bank of Japan Monthly Report on the Services Producer Price Index (Preliminary Figures for November 2026), released 24 Dec 2026 at 08:50 JST: all-items services producer prices rose 3.7% y/y; excluding international transportation +3.2% y/y; index 116.8 and monthly change -0.1%. October y/y was 4.2%.',
 url:'https://www.boj.or.jp/en/statistics/pi/cspi_release/sppi2611.pdf',status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-23T23:50:00Z',releaseTimeVerified:true,timeLabel:'08:50 JST',verifiedAt:'2026-12-24T00:36:16Z',force:true
},
{
 day:'2026-12-25',time:'00:50',dateOverride:'2026-12-25T00:50:00+01:00',ccy:'JPY',
 match:/^(?:Japan )?Trade Statistics(?: ·.*)?$/i,
 event:'Japan Trade Statistics · First 10 Days of Dec 2026 (Provisional)',
 actual:'-¥957.769B',previous:'-¥739.491B y/y',forecast:'—',importance:'MED',
 label:'RELEASED · MOF PRIMARY · PROVISIONAL TRADE BALANCE',
 source:'Japan Ministry of Finance official release for December 2026 (First 10 Days Provisional), published 25 Dec 2026, reports exports of ¥3,841,496 million, imports of ¥4,799,265 million and a balance of -¥957,769 million, versus -¥739,491 million for the comparable prior-year period. The official Customs release calendar specifies 08:50 JST for first-10-day provisional releases. Figures are not seasonally adjusted and remain provisional. Numeric Actual is primary-verified directly from the Ministry of Finance. No market consensus asserted.',
 url:'https://www.customs.go.jp/toukei/shinbun/trade-st_e/2026/2026121e.html',
 timeSourceUrl:'https://www.customs.go.jp/toukei/calendar/calend_e.htm',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-24T23:50:00Z',releaseTimeVerified:true,timeLabel:'08:50 JST',
 verifiedAt:'2026-12-26T04:36:00Z',force:true
},
{
 day:'2026-12-25',time:'01:30',dateOverride:'2026-12-25T01:30:00+01:00',ccy:'JPY',
 match:/^Japan Trade Statistics · Nov 2026(?:.*)?$/i,
 event:'Japan Trade Statistics · Nov 2026 (Exports Final, Imports 9-digit Provisional)',
 actual:'-¥1,221,972M',previous:'—',forecast:'—',importance:'MED',
 label:'RELEASED · MOF PRIMARY · NOV TRADE BALANCE -¥1.222T',
 source:'Japan Ministry of Finance monthly trade statistics for November 2026, published 25 Dec 2026 (exports final; imports 9-digit provisional): exports were ¥10,823,562 million (+11.5% y/y), imports were ¥12,045,534 million (+27.5% y/y), and the trade balance was -¥1,221,972 million. This is the November monthly release, distinct from the first-10-days December provisional release. No market consensus asserted.',
 url:'https://www.customs.go.jp/toukei/shinbun/trade-st/2026/2026115.pdf',
 timeSourceUrl:'https://www.e-stat.go.jp/release-calendar?startMonth=12&startYear=2021',
 status:'verified-primary',numericActualVerified:true,
 sourcePublishedAt:'2026-12-25T00:30:00Z',releaseTimeVerified:true,timeLabel:'09:30 JST',
 verifiedAt:'2026-12-26T08:50:00Z',force:true
},

 // 16 Dec 2026 · S&P Global December Flash Composite PMI releases.
 // Flash readings are kept as distinct calendar catalysts; they are not mixed into
 // the final monthly PMI history series. Release time is not independently verified.
 {
  day:'2026-12-16',time:'00:00',dateOverride:'2026-12-16T00:00:00+01:00',ccy:'USD',
  match:/^(?:S&P Global )?(?:Flash )?Composite PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Composite PMI · Dec 2026',
  actual:'51.3',previous:'53.7',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL PRIMARY · FLASH COMPOSITE PMI 51.3',
  source:'S&P Global Market Intelligence, US flash PMI commentary for December 2026: the flash Composite Output Index fell to 51.3 from 53.7 in November. S&P Global pre-release commentary confirms the December flash survey release date of 16 Dec. Exact release time is not independently verified; no consensus is asserted.',
  url:'https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/us-flash-pmi-signals-abrupt-economic-slowdown-as-manufacturing-output-contracts',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-16T00:00:00Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-26T23:36:00Z',force:true
 },
 {
  day:'2026-12-16',time:'00:00',dateOverride:'2026-12-16T00:00:00+01:00',ccy:'EUR',
  match:/^(?:S&P Global )?(?:Flash )?Composite PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Composite PMI · Dec 2026',
  actual:'51.3',previous:'51.9',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL PRIMARY · FLASH COMPOSITE PMI 51.3',
  source:'S&P Global Market Intelligence, Eurozone flash PMI commentary dated 16 Dec 2026: the flash Composite Output Index fell to 51.3 from 51.9 in November. Exact release time is not independently verified; no consensus is asserted.',
  url:'https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/eurozone-flash-pmi-slips-to-six-month-low-in-december-as-higher-interest-rates-take-a-growing-toll',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-16T00:00:00Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-26T23:36:00Z',force:true
 },
 {
  day:'2026-12-16',time:'00:00',dateOverride:'2026-12-16T00:00:00+01:00',ccy:'GBP',
  match:/^(?:S&P Global )?(?:Flash )?Composite PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Composite PMI · Dec 2026',
  actual:'50.5',previous:'53.4',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL PRIMARY · FLASH COMPOSITE PMI 50.5',
  source:'S&P Global Market Intelligence, UK flash PMI commentary dated 16 Dec 2026: the flash PMI Output Index registered 50.5, down from 53.4 in November. Exact release time is not independently verified; no consensus is asserted.',
  url:'https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/uk-flash-pmi-signals-sharply-slower-growth-and-weaker-inflation-in-december',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-16T00:00:00Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-26T23:36:00Z',force:true
 },
 {
  day:'2026-12-16',time:'00:00',dateOverride:'2026-12-16T00:00:00+01:00',ccy:'JPY',
  match:/^(?:S&P Global )?(?:Flash )?Composite PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Composite PMI · Dec 2026',
  actual:'53.0',previous:'51.7',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL PRIMARY · FLASH COMPOSITE PMI 53.0',
  source:'S&P Global Market Intelligence, Japan flash PMI commentary dated 16 Dec 2026: the preliminary Composite Output Index rose to 53.0 from 51.7 in November. Exact release time is not independently verified; no consensus is asserted.',
  url:'https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/japans-output-growth-accelerates-and-inflation-eases-but-business-confidence-weakens-further',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-16T00:00:00Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-26T23:36:00Z',force:true
 },
 {
  day:'2026-12-15',time:'23:00',dateOverride:'2026-12-15T23:00:00+01:00',ccy:'AUD',
  match:/^(?:S&P Global )?(?:Flash )?Composite PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Composite PMI · Dec 2026',
  actual:'42.4',previous:'46.3',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL DATA · SECONDARY VERIFIED · FLASH COMPOSITE PMI 42.4',
  source:'SquawkNews, 15 Dec 2026 22:00 UTC, reporting S&P Global Flash Australia PMI: December Composite PMI 42.4 versus 46.3 in November; Manufacturing PMI 45.7 versus 49.1. Secondary publication of S&P Global data; exact official release time is not independently verified and no consensus is asserted.',
  url:'https://squawknews.com/news/1066393-australia-s-and-p-global-composite-pmi-dec-p-42-4-prev-46-3',
  status:'verified-secondary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-15T22:10:54Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-26T23:36:00Z',force:true
 },

 // 16 Dec 2026 · S&P Global December Flash Manufacturing PMI releases.
 // Preliminary flash readings are distinct from final monthly PMI history. Numeric
 // Actuals are secondary-verified against contemporaneous reporting of S&P Global data.
 {
  day:'2026-12-16',time:'00:00',dateOverride:'2026-12-16T00:00:00+01:00',ccy:'USD',
  match:/^(?:S&P Global )?(?:Flash )?Manufacturing PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Manufacturing PMI · Dec 2026',
  actual:'52.2',previous:'53.8',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL DATA · SECONDARY VERIFIED · FLASH MANUFACTURING PMI 52.2',
  source:'Reuters, 16 Dec 2026, reporting S&P Global December flash US Manufacturing PMI at 52.2, down from 53.8 in November. Preliminary flash value is kept distinct from the final monthly PMI series; no consensus is asserted.',
  url:'https://www.reuters.com/business/us-business-activity-slows-sharply-factory-output-contracts-survey-shows-2026-12-16/',
  status:'verified-secondary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-16T00:00:00Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-28T02:36:16Z',force:true
 },
 {
  day:'2026-12-16',time:'00:00',dateOverride:'2026-12-16T00:00:00+01:00',ccy:'EUR',
  match:/^(?:S&P Global )?(?:Flash )?Manufacturing PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Manufacturing PMI · Dec 2026',
  actual:'52.1',previous:'53.0',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL DATA · SECONDARY VERIFIED · FLASH MANUFACTURING PMI 52.1',
  source:'FXStreet, 16 Dec 2026, reporting the HCOB/S&P Global December flash Eurozone Manufacturing PMI at 52.1 versus 53.0 in November. Preliminary flash value is kept distinct from the final monthly PMI series; no consensus is asserted.',
  url:'https://www.fxstreet.com/news/eurozone-hcob-manufacturing-pmi-comes-lower-at-521-vs-529-estimates-202612160903',
  status:'verified-secondary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-16T09:03:01Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-28T02:36:16Z',force:true
 },
 {
  day:'2026-12-16',time:'00:00',dateOverride:'2026-12-16T00:00:00+01:00',ccy:'GBP',
  match:/^(?:S&P Global )?(?:Flash )?Manufacturing PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Manufacturing PMI · Dec 2026',
  actual:'51.5',previous:'53.0',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL DATA · SECONDARY VERIFIED · FLASH MANUFACTURING PMI 51.5',
  source:'Investing.com/Reuters, 16 Dec 2026, reporting S&P Global December flash UK Manufacturing PMI at 51.5 versus 53.0 in November. Preliminary flash value is kept distinct from the final monthly PMI series; no consensus is asserted.',
  url:'https://www.investing.com/news/economic-indicators/uk-private-sector-growth-slows-to-6month-low-in-december-5089312',
  status:'verified-secondary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-16T00:00:00Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-28T02:36:16Z',force:true
 },
 {
  day:'2026-12-16',time:'00:00',dateOverride:'2026-12-16T00:00:00+01:00',ccy:'JPY',
  match:/^(?:S&P Global )?(?:Flash )?Manufacturing PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Manufacturing PMI · Dec 2026',
  actual:'54.8',previous:'53.6',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL DATA · SECONDARY VERIFIED · FLASH MANUFACTURING PMI 54.8',
  source:'Reuters, 16 Dec 2026, reporting S&P Global December flash Japan Manufacturing PMI at 54.8 versus 53.6 in November. Preliminary flash value is kept distinct from the final monthly PMI series; no consensus is asserted.',
  url:'https://www.reuters.com/business/japan-dec-manufacturing-activity-hits-four-month-high-pmi-shows-2026-12-16/',
  status:'verified-secondary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-16T00:00:00Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-28T02:36:16Z',force:true
 },
 {
  day:'2026-12-15',time:'23:00',dateOverride:'2026-12-15T23:00:00+01:00',ccy:'AUD',
  match:/^(?:S&P Global )?(?:Flash )?Manufacturing PMI(?: ·.*)?$/i,
  event:'S&P Global Flash Manufacturing PMI · Dec 2026',
  actual:'45.7',previous:'49.1',forecast:'—',importance:'HIGH',
  label:'RELEASED · S&P GLOBAL DATA · SECONDARY VERIFIED · FLASH MANUFACTURING PMI 45.7',
  source:'FXStreet, 15 Dec 2026 22:57 UTC, reporting S&P Global December flash Australia Manufacturing PMI at 45.7 versus 49.1 in November. Preliminary flash value is kept distinct from the final monthly PMI series; no consensus is asserted.',
  url:'https://www.fxstreet.com/news//457-australias-sp-global-manufacturing-pmi-eases-in-december-202612152257',
  status:'verified-secondary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-15T22:57:03Z',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-28T02:36:16Z',force:true
 },
 // 28 Dec 2026 · Japan November releases and BoJ Summary of Opinions.
// METI's official e-Stat PDFs now verify both numeric November actuals.
// The industrial-production Reuters median remains secondary; no retail consensus is asserted.
 {
  day:'2026-12-28',time:'00:50',dateOverride:'2026-12-28T00:50:00+01:00',ccy:'JPY',
  match:/^Prelim Industrial Production m\/m(?: ·.*)?$/i,
  event:'Prelim Industrial Production m/m · Nov 2026 (seasonally adjusted)',
  actual:'+0.2%',previous:'—',forecast:'1.2%',importance:'HIGH',
  label:'RELEASED · METI PRIMARY ACTUAL · REUTERS SECONDARY CONSENSUS · INDUSTRIAL PRODUCTION +0.2% M/M SA',
  source:'METI official Preliminary Report on Indices of Industrial Production for November 2026, published 28 Dec 2026 at 08:50 JST: seasonally adjusted production index 102.6, +0.2% m/m. Reuters median forecast +1.2% is retained as secondary consensus only; no primary consensus is asserted.',
  url:'https://www.e-stat.go.jp/stat-search/file-download?fileKind=2&statInfId=000040558934',
  timeSourceUrl:'https://www.e-stat.go.jp/release-calendar/detail/00550300/202612280850',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-27T23:50:00Z',
  forecastVerificationStatus:'verified-secondary',
  forecastSourceUrl:'https://www.reuters.com/markets/asia/japan-november-factory-output-edges-up-02-month-on-month-2026-12-28/',
  releaseTimeVerified:true,timeLabel:'08:50 JST',
  verifiedAt:'2026-12-28T19:38:00Z',force:true
 },
 {
  day:'2026-12-28',time:'00:50',dateOverride:'2026-12-28T00:50:00+01:00',ccy:'JPY',
  match:/^Retail Sales y\/y(?: ·.*)?$/i,
  event:'Retail Sales y/y · Nov 2026',
  actual:'+2.2%',previous:'+3.7%',forecast:'—',importance:'HIGH',
  label:'RELEASED · METI PRIMARY · NOV RETAIL SALES +2.2% Y/Y',
  source:'METI official Preliminary Report on the Current Survey of Commerce for November 2026, published 28 Dec 2026 at 08:50 JST: retail sales rose 2.2% y/y and fell 0.9% m/m on a seasonally adjusted basis; October y/y was +3.7%. Reuters and Mace News pre-release medians differed, so no single market consensus is asserted.',
  url:'https://www.e-stat.go.jp/stat-search/file-download?fileKind=2&statInfId=000040558884',
  timeSourceUrl:'https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040558884&toukei_kind=6',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-27T23:50:00Z',
  forecastVerificationStatus:'provider-unverified',
  releaseTimeVerified:true,timeLabel:'08:50 JST',
  verifiedAt:'2026-12-28T19:38:00Z',force:true
 },
 {
  day:'2026-12-28',time:'00:50',dateOverride:'2026-12-28T00:50:00+01:00',ccy:'JPY',
  match:/^Summary of Opinions at the Monetary Policy Meeting(?: ·.*)?$/i,
  event:'Summary of Opinions at the Monetary Policy Meeting · Dec 17–18 2026',
  actual:'—',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · BANK OF JAPAN PRIMARY · SUMMARY OF OPINIONS PUBLISHED',
  source:'Bank of Japan official Summary of Opinions PDF for the 17–18 Dec 2026 Monetary Policy Meeting is publicly available. The PDF is dated 28 Dec 2026 and carries an embargo notice of 08:50 JST; the official release schedule confirms 28 Dec at 08:50 JST. Publication is primary-verified; no single numeric Actual applies.',
  url:'https://www.boj.or.jp/en/mopo/mpmsche_minu/opinion_2026/opi261218.pdf',
  timeSourceUrl:'https://www.boj.or.jp/en/about/calendar/',
  status:'verified-primary',numericActualVerified:false,
  sourcePublishedAt:'2026-12-27T23:50:00Z',
  releaseTimeVerified:true,timeLabel:'08:50 JST',
  verifiedAt:'2026-12-28T00:36:00Z',force:true
 },

 // 28 DEC 2026 · CENSUS NOVEMBER ADVANCE ECONOMIC INDICATORS REPORT.
 // The official CB26-208 PDF was published at 08:30 ET on 28 Dec.
 // Numeric Actuals below come from the publisher; no market consensus is asserted.
 {
  day:'2026-12-28',time:'14:30',dateOverride:'2026-12-28T14:30:00+01:00',ccy:'USD',
  match:/^Advance Economic Indicators Report(?: ·.*)?$/i,
  event:'Advance Economic Indicators Report · Nov 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'HIGH',
  label:'RELEASED · CENSUS PRIMARY · NOVEMBER ADVANCE REPORT PUBLISHED',
  source:'U.S. Census Bureau Monthly Advance Economic Indicators Report, November 2026, release CB26-208, published 28 Dec 2026 at 08:30 ET. The report contains advance November international trade in goods, wholesale inventories and retail inventories. Publication is primary-verified; no single numeric Actual applies to the report as a whole.',
  url:'https://www.census.gov/econ/indicators/advance_report.pdf',
  status:'verified-primary',numericActualVerified:false,
  sourcePublishedAt:'2026-12-28T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30 CET',
  verifiedAt:'2026-12-28T14:36:00Z',force:true
 },
 {
  day:'2026-12-28',time:'14:30',dateOverride:'2026-12-28T14:30:00+01:00',ccy:'USD',
  match:/^(?:Goods Trade Balance|Advance Goods Trade Balance)(?: ·.*)?$/i,
  event:'Advance Goods Trade Balance · Nov 2026',
  actual:'-$162.7B',previous:'-$149.7B',forecast:'—',importance:'HIGH',
  label:'RELEASED · CENSUS PRIMARY · GOODS DEFICIT $162.7BN',
  source:'U.S. Census Bureau CB26-208, published 28 Dec 2026 at 08:30 ET: the November advance international trade-in-goods deficit was $162.7 billion, up $13.0 billion from October $149.7 billion. November goods exports were $210.9 billion and imports $373.6 billion. No market consensus is asserted.',
  url:'https://www.census.gov/econ/indicators/advance_report.pdf',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-28T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30 CET',
  verifiedAt:'2026-12-28T14:36:00Z',force:true
 },
 {
  day:'2026-12-28',time:'14:30',dateOverride:'2026-12-28T14:30:00+01:00',ccy:'USD',
  match:/^(?:Prelim(?:inary)? Wholesale Inventories(?: m\/m)?|Advance Wholesale Inventories)(?: ·.*)?$/i,
  event:'Advance Wholesale Inventories m/m · Nov 2026',
  actual:'+0.2%',previous:'+1.1% revised',forecast:'—',importance:'LOW',
  label:'RELEASED · CENSUS PRIMARY · WHOLESALE INVENTORIES +0.2% M/M',
  source:'U.S. Census Bureau CB26-208, published 28 Dec 2026 at 08:30 ET: November advance wholesale inventories rose 0.2% m/m (±0.4%) and 8.5% y/y. The September-to-October increase was revised from +1.0% to +1.1%. No market consensus is asserted.',
  url:'https://www.census.gov/econ/indicators/advance_report.pdf',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-28T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30 CET',
  verifiedAt:'2026-12-28T14:36:00Z',force:true
 },
 {
  day:'2026-12-28',time:'14:30',dateOverride:'2026-12-28T14:30:00+01:00',ccy:'USD',
  match:/^(?:Advance Retail Inventories(?: m\/m)?|Retail Inventories(?: m\/m)?)(?: ·.*)?$/i,
  event:'Advance Retail Inventories m/m · Nov 2026',
  actual:'-0.1%',previous:'+0.7% revised',forecast:'—',importance:'LOW',
  label:'RELEASED · CENSUS PRIMARY · RETAIL INVENTORIES -0.1% M/M · NOT STATISTICALLY SIGNIFICANT',
  source:'U.S. Census Bureau CB26-208, published 28 Dec 2026 at 08:30 ET: November advance retail inventories were $891.6bn, down 0.1% (±0.2%) m/m from October; October was revised to +0.7%. The 90% confidence interval includes zero, so there is insufficient evidence that the change differs from zero. No market consensus is asserted.',
  url:'https://www.census.gov/econ/indicators/2026/advance_report2611.pdf',
  status:'verified-primary',numericActualVerified:true,
  sourcePublishedAt:'2026-12-28T13:30:00Z',releaseTimeVerified:true,timeLabel:'14:30 CET',
  verifiedAt:'2026-12-28T14:36:00Z',force:true
 },


 {
  day:'2026-12-28',time:'TBA',dateOverride:'2026-12-28T00:00:00+01:00',ccy:'USD',
  match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,
  event:'Commercial Paper · Dec 28 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · FED PRIMARY · DEC 28 SUMMARY POSTED',
  source:'Federal Reserve Board · Commercial Paper Rates and Outstanding Summary: data as of 24 Dec 2026, posted 28 Dec 2026. The Board says the release is usually posted daily at 13:00 ET but does not guarantee the exact posting time; no single numeric Actual applies to the multi-metric publication.',
  url:'https://www.federalreserve.gov/releases/cp/',
  status:'verified-primary-publication',numericActualVerified:false,
  sourcePublishedAt:'2026-12-28',releaseTimeVerified:false,timeLabel:'TBA',
  verifiedAt:'2026-12-28T18:37:00Z',force:true
 },

 // 28 Dec 2026 · Federal Reserve holiday-adjusted H.10 and H.8 releases.
 // The H.10 and H.8 current release pages now show Dec 28 as the publication date; H.15 remains on its Dec 23 release.
 // The official calendar gives 4:15 p.m. ET (22:15 CET); no single numeric Actual
 // applies to these multi-series publications, so they are marked Published only.
 {
  day:'2026-12-28',time:'22:15',dateOverride:'2026-12-28T22:15:00+01:00',ccy:'USD',
  match:/^(?:Foreign Exchange Rates|H\.10 - Foreign Exchange Rates)(?: ·.*)?$/i,
  event:'Foreign Exchange Rates · H.10 · Dec 28 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · FED PRIMARY · H.10 DEC 28',
  source:'Federal Reserve Board H.10 current release page shows Release Date: 28 Dec 2026 and the weekly bilateral exchange-rate table for 21–25 Dec. The Board calendar schedules the holiday-adjusted publication at 4:15 p.m. ET (22:15 CET). This is a multi-currency publication; no single numeric Actual is asserted.',
  url:'https://www.federalreserve.gov/releases/h10/current/',
  status:'verified-primary-publication',numericActualVerified:false,
  sourcePublishedAt:'2026-12-28',releaseTimeVerified:true,timeLabel:'22:15',
  verifiedAt:'2026-12-28T21:36:16Z',force:true
 },


 {
  day:'2026-12-28',time:'22:15',dateOverride:'2026-12-28T22:15:00+01:00',ccy:'USD',
  match:/^(?:Selected Interest Rates|H\\.15 - Selected Interest Rates)(?: ·.*)?$/i,
  event:'Selected Interest Rates · H.15 · Dec 28 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · FED PRIMARY · H.15 DEC 28',
  source:'Federal Reserve Board H.15 current release page shows Release date: 28 Dec 2026 and daily selected interest-rate observations through 25 Dec. The Board states the daily release is posted at 4:15 p.m. ET (22:15 CET). This is a multi-series publication; no single numeric Actual is asserted.',
  url:'https://www.federalreserve.gov/releases/h15/current/',
  status:'verified-primary-publication',numericActualVerified:false,
  sourcePublishedAt:'2026-12-28',releaseTimeVerified:true,timeLabel:'22:15',
  verifiedAt:'2026-12-28T21:47:21Z',force:true
 },
 {
  day:'2026-12-28',time:'22:15',dateOverride:'2026-12-28T22:15:00+01:00',ccy:'USD',
  match:/^(?:Assets and Liabilities of Commercial Banks(?: in the U\.S\.)?|H\.8 - Assets and Liabilities of Commercial Banks in the U\.S\.)(?: ·.*)?$/i,
  event:'Assets and Liabilities of Commercial Banks · H.8 · Dec 28 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · FED PRIMARY · H.8 DEC 28',
  source:'Federal Reserve Board H.8 current release page shows Release Date: 28 Dec 2026. The Board December calendar schedules the holiday-adjusted H.8 publication at 4:15 p.m. ET (22:15 CET). This is a multi-metric publication; no single numeric Actual is asserted.',
  url:'https://www.federalreserve.gov/releases/h8/current/',
  status:'verified-primary-publication',numericActualVerified:false,
  sourcePublishedAt:'2026-12-28',releaseTimeVerified:true,timeLabel:'22:15',
  verifiedAt:'2026-12-28T21:36:16Z',force:true
 },



 {
  day:'2026-12-28',time:'22:30',dateOverride:'2026-12-28T22:30:00+01:00',ccy:'USD',
  match:/^(?:Factors Affecting Reserve Balances|H\\.4\\.1 - Factors Affecting Reserve Balances)(?: ·.*)?$/i,
  event:'Factors Affecting Reserve Balances · H.4.1 · Dec 28 2026',
  actual:'Published',previous:'—',forecast:'—',importance:'LOW',
  label:'RELEASED · FED PRIMARY · H.4.1 DEC 28',
  source:'Federal Reserve Board H.4.1 current release page shows Release Date: 28 Dec 2026 and the full weekly balance-sheet tables. The Board December calendar schedules the holiday-adjusted H.4.1 publication at 4:30 p.m. ET (22:30 CET). This is a multi-table publication; no single numeric Actual is asserted.',
  url:'https://www.federalreserve.gov/releases/h41/current/',
  status:'verified-primary-publication',numericActualVerified:false,
  sourcePublishedAt:'2026-12-28',releaseTimeVerified:true,timeLabel:'22:30',
  verifiedAt:'2026-12-28T21:54:20Z',force:true
 },


];

const OFFICIAL_UPCOMING=[


// 30 Oct 11:00 CET Eurostat releases. Publisher confirms the date and 11:00
// Luxembourg schedule. These remain SCHEDULED until actuals are independently
// verified; never use yesterday's values as today's release.
{date:'2026-10-30T11:00:00+01:00',ccy:'EUR',
 event:'Euro Area Preliminary Flash GDP q/q · Q3 2026',
 match:/^(?:Euro(?:zone| Area) (?:Prelim(?:inary)? )?(?:Flash )?GDP(?: q\/q)?|GDP Flash · Euro Area)(?: ·.*)?$/i,
 importance:'HIGH',source:'Eurostat · official Euro indicators release calendar, 30 Oct 2026 11:00 CET',
 url:'https://ec.europa.eu/eurostat/en/news/euro-indicators/release-calendar',fullScheduleOnly:true},
{date:'2026-10-30T11:00:00+01:00',ccy:'EUR',
 event:'Euro Area Unemployment Rate · Sep 2026 (SA)',
 match:/^(?:Euro(?:zone| Area) Unemployment(?: Rate)?|Unemployment Rate · Euro Area|Unemployment Rate)(?: ·.*)?$/i,
 importance:'HIGH',source:'Eurostat · official Euro indicators release calendar, 30 Oct 2026 11:00 CET',
 url:'https://ec.europa.eu/eurostat/en/news/euro-indicators/release-calendar',fullScheduleOnly:true},

 // Verified publisher schedules for 26–28 Oct 2026. US remains on EDT until 1 Nov; Skopje switched to CET on 25 Oct.
 // 26 Oct 10:30 CET = 10:30 Europe/Skopje.
 {date:'2026-10-26T10:30:00+01:00',ccy:'EUR',event:'German Ifo Business Climate · Oct',match:/Ifo Business Climate|German Ifo|GE Ifo/i,importance:'HIGH',source:'ifo Institute · official release schedule 26 Oct 2026 10:30 CET',url:'https://www.ifo.de/umfrage/ifo-geschaeftsklima-deutschland'},
 // ECB official Bank Lending Survey release calendar: 27 Oct 2026, 10:00 CET.
 // This is a multi-metric quarterly survey; never invent a single numeric Actual.
 // Do not confuse with the separate ECB SAFE survey released on 26 Oct.
 {date:'2026-10-27T10:00:00+01:00',ccy:'EUR',event:'ECB Bank Lending Survey · Q3 2026',match:/ECB.*Bank Lending Survey|Euro Area Bank Lending Survey|Bank Lending Survey/i,importance:'HIGH',source:'European Central Bank · official Bank Lending Survey publication schedule, 27 Oct 2026 10:00 CET',url:'https://www.ecb.europa.eu/press/calendars/statscal/mfm/html/stpbls.en.html'},
 // ECB official weekly schedule (updated 26 Oct) confirms 27 Oct 10:00 CET
 // monetary developments. The LIVE feed lists two numeric series but the
 // FALLBACK previously omitted them, falsely reporting zero overdue releases.
 // Preserve them as OVERDUE in fallback until the exact September actuals
 // are independently verified. Do not invent actuals, forecasts or revisions.
 {date:'2026-10-27T10:00:00+01:00',ccy:'EUR',event:'M3 Money Supply y/y · Sep',fullScheduleOnly:true,
  match:/^(?:M3 Money Supply|Money Supply M3|Euro Area M3)(?:.*)?$/i,importance:'MED',
  source:'European Central Bank · monetary developments official schedule 27 Oct 2026 10:00 CET',
  url:'https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html'},
 {date:'2026-10-27T10:00:00+01:00',ccy:'EUR',event:'Private Loans y/y · Sep',fullScheduleOnly:true,
  match:/^(?:Private Loans|Loans to Private Sector|EZ Private Loans)(?:.*)?$/i,importance:'MED',
  source:'European Central Bank · monetary developments official schedule 27 Oct 2026 10:00 CET',
  url:'https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html'},
 // 27 Oct 08:30 EDT = 13:30 CET; 10:00 EDT = 15:00 CET.
 {date:'2026-10-27T13:30:00+01:00',ccy:'USD',event:'Durable Goods Orders m/m · Sep',match:/Durable Goods(?: Orders)?|Core Durable Goods/i,importance:'HIGH',source:'U.S. Census Bureau · advance durable goods 27 Oct 2026 08:30 EDT',url:'https://www.census.gov/economic-indicators/calendar-listview.html'},
 {date:'2026-10-27T15:00:00+01:00',ccy:'USD',event:'New Home Sales · Sep',match:/New Home Sales|New Residential Sales/i,importance:'HIGH',source:'U.S. Census Bureau · new residential sales 27 Oct 2026 10:00 EDT',url:'https://www.census.gov/construction/soc/schedule.html'},
 // S&P Cotality Case-Shiller August 2026 20-city y/y, 27 Oct 09:00 EDT.
 // Preserve this release in FALLBACK with its verified August actual via overlay.
 {date:'2026-10-27T14:00:00+01:00',ccy:'USD',event:'S&P/CS Composite-20 HPI y/y · Aug',match:/S&P\/CS Composite-20 HPI|Case-Shiller.*(?:20|Composite)/i,importance:'MED',source:'S&P Dow Jones Indices · Case-Shiller monthly release 27 Oct 2026 09:00 EDT',url:'https://www.spglobal.com/spdji/en/index-family/indicators/sp-cotality-case-shiller'},
 // Two further 27 Oct 10:00 EDT USD releases were absent in FALLBACK.
 // Do not suppress them just because ForexFactory temporarily fails.
 {date:'2026-10-27T15:00:00+01:00',ccy:'USD',event:'CB Consumer Confidence · Oct',match:/CB Consumer Confidence|Conference Board.*Consumer Confidence/i,importance:'HIGH',source:'The Conference Board · Consumer Confidence October 2026 release 27 Oct 10:00 EDT',url:'https://www.conference-board.org/topics/consumer-confidence'},
 {date:'2026-10-27T15:00:00+01:00',ccy:'USD',event:'Richmond Manufacturing Index · Oct',match:/Richmond Manufacturing Index|Richmond Fed Manufacturing/i,importance:'MED',source:'Federal Reserve Bank of Richmond · October 2026 manufacturing survey release 27 Oct 10:00–10:10 EDT',url:'https://www.richmondfed.org/region_communities/regional_data_analysis/business_surveys/about'},
 // UBS/CFA Switzerland October economic expectations: scheduled 28 Oct 09:00 UTC / 10:00 CET.
 // ForexFactory LIVE and independent Myfxbook calendar agree on the slot.
 // October actual is NOT yet confirmed: keep OVERDUE in fallback instead of hiding it.
 // The schedule is secondary corroboration, NOT an official UBS publication.
 {date:'2026-10-28T10:00:00+01:00',ccy:'CHF',event:'UBS Economic Expectations · Oct',
  match:/UBS Economic Expectations|ZEW Expectations|Economic Sentiment Index/i,
  importance:'LOW',scheduleVerificationStatus:'verified-secondary-schedule',
  source:'Myfxbook Swiss economic sentiment calendar · scheduled 28 Oct 2026 09:00 UTC',
  url:'https://www.myfxbook.com/forex-economic-calendar/switzerland/economic-sentiment-index'},
 // Official result verified by the overlay above. This schedule-only entry
 // is retained solely as a fallback for tests/feeds lacking a verified overlay.
 {date:'2026-10-28T11:32:00+01:00',ccy:'EUR',event:'German 10-y Bond Auction · 28 Oct',
  match:/German 10-y Bond Auction|Germany 10-Year (?:Bund|Bond) Auction/i,
  importance:'LOW',scheduleVerificationStatus:'verified-secondary-schedule',
  source:'Deutsche Finanzagentur · 28 Oct 2026 Bund reopening DE000BU2Z072; 11:32 CET provider time not issuer-verified',
  url:'https://www.deutsche-finanzagentur.de/bundeswertpapiere/emissionen/emissionsergebnisse'},
 // 28 Oct 08:30 EDT = 13:30 CET.
 {date:'2026-10-28T13:30:00+01:00',ccy:'USD',event:'Advance Goods Trade Balance · Sep',match:/Advance (?:Goods )?Trade Balance|Advance Economic Indicators/i,importance:'HIGH',source:'U.S. Census Bureau · advance economic indicators 28 Oct 2026 08:30 EDT',url:'https://www.census.gov/econ/indicators/release_schedule.html'},
 // UK Parliament (23 Oct notice): Budget statement Wed 28 Oct about 12:30 GMT = 13:30 CET in Skopje. Exact start depends on PMQs.
 {date:'2026-10-28T13:30:00+01:00',ccy:'GBP',event:'UK Budget Statement & OBR Forecast · 2026',match:/Annual Budget Release|Budget Statement|Autumn Budget|UK Budget/i,importance:'EXTREME',approximate:true,source:'UK Parliament · Budget Statement 28 Oct 2026 approximately 12:30 GMT; OBR forecast and Treasury documents after speech',url:'https://www.parliament.uk/business/news/2026/october-2026/budget-statement-wednesday-28-october/'},
 // ABS and BEA official release schedules verified on 25 Oct 2026; do not invent forecasts or actuals.
 // 28 Oct 11:30 AEDT = 28 Oct 01:30 CET.
 {date:'2026-10-28T01:30:00+01:00',ccy:'AUD',event:'CPI y/y · Sep (ABS Australia)',match:/^(?:CPI y\/y|Monthly CPI|Consumer Price Index|Australia CPI)(?: ·.*)?$/i,importance:'HIGH',source:'Australian Bureau of Statistics · CPI 28 Oct 2026 11:30 AEDT',url:'https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia'},
 // ABS official calendar: September-quarter import/export prices (29 Oct) and producer prices (30 Oct), both 11:30 AEDT = 01:30 CET.
 // These are scheduled publications only: never infer actuals, forecasts, or a policy surprise.
 {date:'2026-10-29T01:30:00+01:00',ccy:'AUD',event:'International Trade Price Indexes · Sep quarter (ABS Australia)',match:/International Trade Price Indexes|Import Price Index|Export Price Index/i,importance:'MED',source:'Australian Bureau of Statistics · release calendar 29 Oct 2026 11:30 AEDT',url:'https://www.abs.gov.au/release-calendar/future-releases/202610/rcc_economy'},
 {date:'2026-10-30T01:30:00+01:00',ccy:'AUD',event:'Producer Price Indexes · Sep quarter (ABS Australia)',match:/Producer Price Indexes|Producer Price Index|PPI q\/q/i,importance:'MED',source:'Australian Bureau of Statistics · release calendar 30 Oct 2026 11:30 AEDT',url:'https://www.abs.gov.au/release-calendar/future-releases/202610/rcc_economy'},
 // 29 Oct 08:30 EDT = 29 Oct 13:30 CET.
 {date:'2026-10-29T13:30:00+01:00',ccy:'USD',event:'Advance GDP q/q · Q3 (annualized, BEA)',match:/^(?:Advance GDP q\/q|GDP.*Advance|Gross Domestic Product.*Advance)(?: ·.*)?$/i,importance:'HIGH',source:'U.S. Bureau of Economic Analysis · Q3 GDP advance 29 Oct 2026 08:30 ET',url:'https://www.bea.gov/news/schedule'},
 {date:'2026-10-29T13:30:00+01:00',ccy:'USD',event:'Core PCE Price Index m/m · Sep (BEA)',match:/^(?:Core PCE Price Index m\/m|Core PCE|PCE Price Index excluding food and energy)(?: ·.*)?$/i,importance:'HIGH',source:'U.S. Bureau of Economic Analysis · Personal Income and Outlays Sep 2026, 29 Oct 08:30 ET',url:'https://www.bea.gov/news/schedule'},
 {date:'2026-10-28T02:00:00+01:00',ccy:'NZD',event:'RBNZ Official Cash Rate Decision',match:/RBNZ|Official Cash Rate|OCR Decision/i,importance:'EXTREME',source:'Reserve Bank of New Zealand',url:'https://www.rbnz.govt.nz/monetary-policy/about-monetary-policy/the-official-cash-rate'},
 {date:'2026-10-28T14:45:00+01:00',ccy:'CAD',event:'Bank of Canada Rate Decision & Monetary Policy Report',match:/BoC|Bank of Canada.*Rate|Overnight Rate/i,importance:'EXTREME',source:'Bank of Canada',url:'https://www.bankofcanada.ca/core-functions/monetary-policy/key-interest-rate/'},
 {date:'2026-10-28T19:00:00+01:00',ccy:'USD',event:'FOMC Rate Decision',match:/FOMC.*Rate|Federal Funds Rate|Fed Rate Decision/i,importance:'EXTREME',source:'Federal Reserve',url:'https://www.federalreserve.gov/newsevents/2026-october.htm'},
 {date:'2026-10-28T19:30:00+01:00',ccy:'USD',event:'FOMC Chair Press Conference',match:/Fed.*Press Conference|FOMC.*Press Conference/i,importance:'HIGH',source:'Federal Reserve',url:'https://www.federalreserve.gov/newsevents/2026-october.htm'},
 {date:'2026-10-29T14:15:00+01:00',ccy:'EUR',event:'ECB Rate Decision',match:/ECB.*Rate|Main Refinancing Rate|Deposit Facility Rate/i,importance:'EXTREME',source:'European Central Bank',url:'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html'},
 {date:'2026-10-29T14:45:00+01:00',ccy:'EUR',event:'ECB Press Conference',match:/ECB.*Press Conference|Lagarde.*Press Conference/i,importance:'HIGH',source:'European Central Bank',url:'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html'},
 {date:'2026-10-30T07:30:00+01:00',ccy:'JPY',event:'BoJ Governor Ueda Press Conference (rate decision & Outlook Report time TBA)',match:/BoJ.*Press Conference|Ueda.*Press Conference/i,importance:'HIGH',source:'Bank of Japan official calendar',url:'https://www.boj.or.jp/about/calendar/index.htm'},
 {date:'2026-10-30T13:30:00+01:00',ccy:'USD',event:'Employment Cost Index · Q3',match:/Employment Cost Index/i,importance:'HIGH',source:'U.S. BLS',url:'https://www.bls.gov/schedule/2026/home.htm'},
 // 30 Oct 09:45 EDT = 14:45 CET: Chicago Business Barometer (October).
 // ForexFactory/MNI schedule corroborates the release time, but the October
 // numeric result has not been independently verified. Keep the event visible
 // as OVERDUE in FALLBACK when the LIVE ForexFactory feed is unavailable;
 // do not copy September's 58.8 or manufacture a consensus/Actual.
 {date:'2026-10-30T14:45:00+01:00',ccy:'USD',event:'Chicago PMI · Oct 2026',
  match:/Chicago (?:PMI|Business Barometer)|Chicago Purchasing Managers/i,
  importance:'MED',scheduleVerificationStatus:'verified-secondary-schedule',
  source:'MNI / ForexFactory · Chicago Business Barometer, 30 Oct 2026 09:45 EDT (14:45 CET)',
  url:'https://www.forexfactory.com/calendar/189-us-chicago-pmi',fullScheduleOnly:true},

// 2 NOV EUROPEAN MANUFACTURING PMI FINAL RELEASES: scheduled slots from
// published economic calendars (secondary). The live provider may fail and
// omit these entirely. Keep the events visible in fallback; once the clock
// passes, label missing Actual OVERDUE rather than silently dropping it.
// Do not reuse 23 Oct flash estimates as 2 Nov final actuals.
{date:'2026-11-02T09:30:00+01:00',ccy:'CHF',event:'Swiss procure.ch Manufacturing PMI · Oct 2026',
 match:/^(?:Swiss procure\.ch |Swiss |Switzerland |procure\.ch )?Manufacturing PMI(?: ·.*)?$/i,importance:'MED',fullScheduleOnly:true,
 scheduleVerificationStatus:'verified-secondary-schedule',source:'procure.ch / Investing.com economic calendar · 2 Nov 2026 09:30 CET (secondary schedule)',
 url:'https://www.investing.com/economic-calendar/procure.ch-pmi-278'},
{date:'2026-11-02T09:15:00+01:00',ccy:'EUR',event:'Spanish Manufacturing PMI · Oct 2026',
 match:/^(?:Spanish|Spain)(?: Final)? Manufacturing PMI(?: ·.*)?$/i,importance:'LOW',fullScheduleOnly:true,
 scheduleVerificationStatus:'verified-secondary-schedule',source:'Economic calendar · 2 Nov 2026 09:15 CET (secondary schedule)',
 url:'https://sruth.app/calendar?date=2026-11-02&month=2026-11&tz=Europe%2FBerlin'},
{date:'2026-11-02T09:45:00+01:00',ccy:'EUR',event:'Italian Manufacturing PMI · Oct 2026',
 match:/^(?:Italian|Italy)(?: Final)? Manufacturing PMI(?: ·.*)?$/i,importance:'LOW',fullScheduleOnly:true,
 scheduleVerificationStatus:'verified-secondary-schedule',source:'Economic calendar · 2 Nov 2026 09:45 CET (secondary schedule)',
 url:'https://www.investing.com/economic-calendar/italian-manufacturing-pmi-832'},
{date:'2026-11-02T09:50:00+01:00',ccy:'EUR',event:'French Final Manufacturing PMI · Oct 2026',
 match:/^(?:French|France)(?: Final)? Manufacturing PMI(?: ·.*)?$/i,importance:'LOW',fullScheduleOnly:true,
 scheduleVerificationStatus:'verified-secondary-schedule',source:'Economic calendar · 2 Nov 2026 09:50 CET (secondary schedule)',
 url:'https://sruth.app/calendar?date=2026-11-02&month=2026-11&tz=Europe%2FBerlin'},
{date:'2026-11-02T09:55:00+01:00',ccy:'EUR',event:'German Final Manufacturing PMI · Oct 2026',
 match:/^(?:German|Germany)(?: Final)? Manufacturing PMI(?: ·.*)?$/i,importance:'LOW',fullScheduleOnly:true,
 scheduleVerificationStatus:'verified-secondary-schedule',source:'Economic calendar · 2 Nov 2026 09:55 CET (secondary schedule)',
 url:'https://sruth.app/calendar?date=2026-11-02&month=2026-11&tz=Europe%2FBerlin'},
{date:'2026-11-02T10:00:00+01:00',ccy:'EUR',event:'Euro Area Final Manufacturing PMI · Oct 2026',
 match:/^(?:Euro(?:zone| Area) )?(?:Final )?Manufacturing PMI(?: ·.*)?$/i,importance:'MED',fullScheduleOnly:true,
 scheduleVerificationStatus:'verified-secondary-schedule',source:'Economic calendar · 2 Nov 2026 10:00 CET (secondary schedule)',
 url:'https://sruth.app/calendar?date=2026-11-02&month=2026-11&tz=Europe%2FBerlin'},
{date:'2026-11-02T10:30:00+01:00',ccy:'GBP',event:'UK Final Manufacturing PMI · Oct 2026',
 match:/^(?:(?:UK|British) )?(?:Final )?Manufacturing PMI(?: ·.*)?$/i,importance:'LOW',fullScheduleOnly:true,
 scheduleVerificationStatus:'verified-secondary-schedule',source:'Economic calendar · 2 Nov 2026 10:30 CET (secondary schedule)',
 url:'https://sruth.app/calendar?date=2026-11-02&month=2026-11&tz=Europe%2FBerlin'},

 // Next-week high-impact publisher-verified schedule (2–6 Nov 2026).
 // Dates and times use Europe/Skopje CET (UTC+1). The US moves to EST on 1 Nov.
 // These are SCHEDULE-ONLY rows: never fabricate actual, consensus or release status.
 {date:'2026-11-02T16:00:00+01:00',ccy:'USD',event:'ISM Manufacturing PMI · Oct',match:/ISM.*Manufacturing|Manufacturing PMI.*ISM/i,importance:'HIGH',source:'Institute for Supply Management · official 2026 release calendar, 2 Nov 10:00 EST',url:'https://www.ismworld.org/supply-management-news-and-reports/reports/rob-report-calendar/'},
 // Fed official November 2026 statistical release calendar: 2 Nov 14:00 EST = 20:00 CET.
 // SLOOS is a qualitative multi-metric survey; do not invent a numeric Actual.
 // Keep it visible as awaiting verification/OVERDUE even when ForexFactory falls back.
 {date:'2026-11-02T20:00:00+01:00',ccy:'USD',event:'Fed Senior Loan Officer Opinion Survey (SLOOS) · Oct 2026',
  match:/Loan Officer (?:Opinion )?Survey|SLOOS/i,importance:'MED',
  source:'Federal Reserve Board · official November 2026 calendar, 2 Nov 14:00 EST',
  url:'https://www.federalreserve.gov/newsevents/2026-november.htm'},
 // Stats NZ schedules September 2026 building consents for 3 Nov NZ date.
 // 10:45 NZDT = 2 Nov 22:45 CET (provider/prior Stats NZ release time, not issuer-confirmed).
 // Preserve the publication gap in FALLBACK without inventing Actual or consensus.
 {date:'2026-11-02T22:45:00+01:00',ccy:'NZD',event:'Building Consents m/m · Sep 2026',fullScheduleOnly:true,
  match:/^(?:Building Consents|Building Permits)(?: m\/m)?/i,importance:'LOW',
  scheduleVerificationStatus:'verified-primary-schedule',
  source:'Stats NZ official September 2026 building-consents release, published 3 Nov 2026 at 10:45 NZDT',
  url:'https://www.stats.govt.nz/information-releases/building-consents-issued-September-2026/'},
 // 3 Nov 14:30 AEDT = 04:30 CET. The RBA statement is released with the decision.
 {date:'2026-11-03T04:30:00+01:00',ccy:'AUD',event:'RBA Rate Decision & Statement on Monetary Policy · Nov',match:/RBA.*Rate|Cash Rate|Reserve Bank of Australia.*Rate|RBA Monetary Policy Decision/i,importance:'EXTREME',source:'Reserve Bank of Australia · official coming-up schedule, 3 Nov 14:30 AEDT',url:'https://www.rba.gov.au/coming-up/'},
 // 3 Nov 10:00 EST = 16:00 CET.
 {date:'2026-11-03T16:00:00+01:00',ccy:'USD',event:'JOLTS Job Openings · Sep',match:/JOLTS|Job Openings and Labor Turnover/i,importance:'HIGH',source:'U.S. Bureau of Labor Statistics · official November 2026 release schedule',url:'https://www.bls.gov/schedule/2026/11_sched_list.htm'},
 // Stats NZ officially schedules September-quarter labour market statistics for 4 Nov local NZ date.
 // 4 Nov 10:45 NZDT corresponds to 3 Nov 22:45 Europe/Skopje CET; clock time
 // corroborated by the live calendar, but primary release page verifies date only.
 // In fallback preserve both market-moving series with blank Actual/Forecast.
 {date:'2026-11-03T22:45:00+01:00',ccy:'NZD',event:'NZ Employment Change q/q · Q3 2026',
  match:/^(?:Employment Change q\/q|NZ Employment Change|Labour Market Statistics.*Employment)/i,
  importance:'HIGH',scheduleVerificationStatus:'verified-secondary-schedule',
  source:'Stats NZ · Labour market statistics: September 2026 quarter, official 4 Nov date; 10:45 NZDT time cross-checked with live calendar',
  url:'https://www.stats.govt.nz/information-releases/household-labour-force-survey-estimated-working-age-population-september-2026-quarter/'},
 {date:'2026-11-03T22:45:00+01:00',ccy:'NZD',event:'NZ Unemployment Rate · Q3 2026',
  match:/^(?:Unemployment Rate|NZ Unemployment Rate|Labour Market Statistics.*Unemployment)/i,
  importance:'HIGH',scheduleVerificationStatus:'verified-secondary-schedule',
  source:'Stats NZ · Labour market statistics: September 2026 quarter, official 4 Nov date; 10:45 NZDT time cross-checked with live calendar',
  url:'https://www.stats.govt.nz/information-releases/household-labour-force-survey-estimated-working-age-population-september-2026-quarter/'},
 // Riksbank 3 Nov board meeting; decision published 4 Nov 09:30 Stockholm CET, official calendar.
 {date:'2026-11-04T09:30:00+01:00',ccy:'SEK',event:'Riksbank Policy Rate Decision & Monetary Policy Update · Nov',match:/Riksbank.*(?:Policy|Rate|Decision)|Sweden.*Policy Rate|Swedish.*Rate Decision/i,importance:'EXTREME',source:'Sveriges Riksbank · official 2026 calendar, 4 Nov 09:30 CET (decision taken 3 Nov)',url:'https://www.riksbank.se/sv/press-och-publicerat/kalender/kalender-2026/'},
 // Eurostat confirms 4 Nov flash October HICP; 11:00 Luxembourg CET.
 {date:'2026-11-04T11:00:00+01:00',ccy:'EUR',event:'Euro Area Flash HICP Inflation y/y · Oct',match:/Flash.*(?:HICP|CPI|Inflation)|(?:HICP|CPI).*Flash|Eurozone.*Inflation/i,importance:'HIGH',source:'Eurostat · October 2026 flash inflation, official 4 Nov release',url:'https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/2-16102026-ap'},
 {date:'2026-11-04T16:00:00+01:00',ccy:'USD',event:'ISM Services PMI · Oct',match:/ISM.*Services|ISM.*Non-Manufacturing|Services PMI.*ISM/i,importance:'HIGH',source:'Institute for Supply Management · official 2026 release calendar, 4 Nov 10:00 EST',url:'https://www.ismworld.org/supply-management-news-and-reports/reports/rob-report-calendar/'},
 // Norges Bank policy rate decision: 5 Nov 10:00 Oslo CET, official policy calendar.
 {date:'2026-11-05T10:00:00+01:00',ccy:'NOK',event:'Norges Bank Policy Rate Decision · Nov',match:/Norges Bank.*(?:Policy|Rate|Decision)|Norway.*Policy Rate|Norwegian.*Rate Decision/i,importance:'EXTREME',source:'Norges Bank · official policy rate decisions calendar, 5 Nov 10:00 CET',url:'https://www.norges-bank.no/en/news-events/calendar/policy-rate-decisions/26-11-05/'},
 // 5 Nov 12:00 GMT = 13:00 CET.
 {date:'2026-11-05T13:00:00+01:00',ccy:'GBP',event:'BoE Bank Rate Decision & MPC Minutes · Nov',match:/BoE.*Rate|Bank Rate|Official Bank Rate|MPC.*Rate/i,importance:'EXTREME',source:'Bank of England · official November 2026 Monetary Policy Summary at 12:00 GMT',url:'https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/november-2026'},
 // Statistics Canada September LFS primary report confirms the next LFS release
 // on 6 Nov for October 2026. The 08:30 EST clock time follows The Daily
 // release convention; do not fabricate October Actual, Previous or consensus.
 {date:'2026-11-06T14:30:00+01:00',ccy:'CAD',event:'Canada Employment Change · Oct 2026',
  match:/^(?:Employment Change|Canada Employment Change|Labour Force Survey.*Employment)/i,
  importance:'HIGH',scheduleVerificationStatus:'verified-secondary-schedule',
  source:'Statistics Canada · September 2026 Labour Force Survey, Next release: 6 Nov 2026; 08:30 EST calendar time',
  url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261009/dq261009a-eng.pdf'},
 {date:'2026-11-06T14:30:00+01:00',ccy:'CAD',event:'Canada Unemployment Rate · Oct 2026',
  match:/^(?:Unemployment Rate|Canada Unemployment Rate|Labour Force Survey.*Unemployment)/i,
  importance:'HIGH',scheduleVerificationStatus:'verified-secondary-schedule',
  source:'Statistics Canada · September 2026 Labour Force Survey, Next release: 6 Nov 2026; 08:30 EST calendar time',
  url:'https://www150.statcan.gc.ca/n1/daily-quotidien/261009/dq261009a-eng.pdf'},
 // 6 Nov 08:30 EST = 14:30 CET.
 {date:'2026-11-06T14:30:00+01:00',ccy:'USD',event:'US Employment Situation / Nonfarm Payrolls · Oct',match:/Employment Situation|Nonfarm Payrolls|Non-Farm Employment Change|Non-Farm Payrolls/i,importance:'EXTREME',source:'U.S. Bureau of Labor Statistics · official employment release schedule, 6 Nov 08:30 EST',url:'https://www.bls.gov/schedule/news_release/empsit.htm'},
{date:'2026-12-21T16:00:00+01:00',ccy:'EUR',event:'Euro Area Flash Consumer Confidence · Dec 2026',match:/^(?:Euro Area )?(?:Flash )?Consumer Confidence(?: ·.*)?$/i,importance:'MED',source:'European Commission DG ECFIN · Flash Consumer Confidence publication schedule, 21 Dec 2026 16:00 CET',url:'https://ec.europa.eu/economy_finance/db_indicators/surveys/documents/calendar/Publication%20dates%202026.pdf',fullScheduleOnly:true,releaseTimeVerified:true},
{date:'2026-12-22T01:30:00+01:00',ccy:'AUD',event:'RBA Monetary Policy Meeting Minutes · 8 Dec 2026',match:/^(?:RBA )?Monetary Policy Meeting Minutes(?: · 8 Dec 2026)?$/i,importance:'HIGH',source:'Reserve Bank of Australia · 8 Dec 2026 Monetary Policy Board meeting minutes, scheduled 22 Dec 2026 11:30 AEDT',url:'https://www.rba.gov.au/schedules-events/schedule.html',fullScheduleOnly:true,releaseTimeVerified:true},
{date:'2026-12-22T08:00:00+01:00',ccy:'GBP',event:'UK GDP Quarterly National Accounts · Q3 2026',match:/^(?:Final GDP q\/q|GDP Quarterly National Accounts|UK GDP Quarterly National Accounts)(?: · Q3 2026)?$/i,importance:'HIGH',source:'Office for National Statistics · GDP quarterly national accounts, UK: July to September 2026, confirmed 22 Dec 2026 07:00 GMT',url:'https://www.ons.gov.uk/releases/gdpquarterlynationalaccountsukjulytoseptember2026',fullScheduleOnly:true,releaseTimeVerified:true},
{date:'2026-12-23T14:30:00+01:00',ccy:'USD',event:'GDP Third Estimate q/q · Q3 2026',match:/^(?:Final GDP q\/q|GDP Third Estimate q\/q)(?: ·.*)?$/i,importance:'HIGH',source:'U.S. Bureau of Economic Analysis · GDP Third Estimate, 3rd Quarter 2026, 23 Dec 2026 08:30 EST',url:'https://www.bea.gov/news/schedule',fullScheduleOnly:true,releaseTimeVerified:true},
{date:'2026-12-23T14:30:00+01:00',ccy:'USD',event:'Core PCE Price Index m/m · Nov 2026',match:/^(?:Core PCE Price Index m\/m|Core PCE)(?: ·.*)?$/i,importance:'HIGH',source:'U.S. Bureau of Economic Analysis · Personal Income and Outlays, November 2026, 23 Dec 2026 08:30 EST',url:'https://www.bea.gov/news/schedule',fullScheduleOnly:true,releaseTimeVerified:true},
{date:'2026-12-23T14:30:00+01:00',ccy:'USD',event:'Durable Goods Orders m/m · Nov 2026',match:/^(?:Durable Goods Orders(?: m\/m)?|Advance Report on Durable Goods)(?: ·.*)?$/i,importance:'HIGH',source:'U.S. Census Bureau · Advance Report on Durable Goods schedule, 23 Dec 2026 08:30 ET',url:'https://www.census.gov/manufacturing/m3/release_schedule.html',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-23T16:00:00+01:00',ccy:'USD',event:'New Home Sales · Nov 2026 (Census/HUD, SAAR)',match:/^(?:New Home Sales|New Residential Sales|New Single-Family Houses Sold)(?: ·.*)?$/i,importance:'HIGH',source:'U.S. Census Bureau and HUD · New Residential Sales schedule, 23 Dec 2026 10:00 ET',url:'https://www.census.gov/construction/bps/schedule.html',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-23T14:30:00+01:00',ccy:'CAD',event:'GDP by Industry m/m · Oct 2026',match:/^(?:GDP m\/m|GDP by Industry m\/m)(?: ·.*)?$/i,importance:'HIGH',source:'Statistics Canada · GDP by industry, October 2026, confirmed for 23 Dec 2026 08:30 ET',url:'https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm',fullScheduleOnly:true,releaseTimeVerified:true},
{date:'2026-12-23T19:30:00+01:00',ccy:'CAD',event:'Summary of Deliberations',match:/^(?:BOC )?Summary of Deliberations$/i,importance:'HIGH',source:'Bank of Canada',url:'https://www.bankofcanada.ca/press/upcoming-events/',fullScheduleOnly:true,releaseTimeVerified:true},
{date:'2026-12-25T00:30:00+01:00',ccy:'JPY',event:'Tokyo Core CPI y/y · Dec 2026',match:/^Tokyo Core CPI y\/y(?: · Dec 2026)?$/i,importance:'HIGH',source:'Statistics Bureau of Japan release schedule lists December 2026 Tokyo-area preliminary CPI on 25 Dec; the official CPI Q&A confirms 08:30 JST on the Friday of the week including the 26th. The November 2026 national CPI was released 18 Dec; the next Tokyo-area preliminary CPI is scheduled for 29 Jan 2027.',url:'https://www.stat.go.jp/english/data/cpi/1582.html',timeSourceUrl:'https://www.stat.go.jp/english/data/cpi/1585.html',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'08:30 JST',scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-24T00:00:00+01:00',ccy:'JPY',event:'Speech by Governor UEDA at the Meeting of Councillors of Keidanren',match:/^(?:Speech by Governor UEDA at the Meeting of Councillors of Keidanren|BOJ Gov Ueda Speaks)$/i,importance:'HIGH',source:'Bank of Japan Release Schedule · event listed 24 Dec 2026; time undecided',url:'https://www.boj.or.jp/en/about/calendar/index.htm',fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-22T06:00:00+01:00',ccy:'JPY',event:'BoJ Indicators for Core CPI · Nov 2026',match:/^(?:BoJ )?Indicators for Core CPI(?: · Nov 2026)?$/i,importance:'LOW',source:'Bank of Japan Release Schedule, last updated 18 Dec 2026: Indicators for Core CPI scheduled 22 Dec at 14:00 JST (06:00 CET).',url:'https://www.boj.or.jp/en/about/calendar/index.htm',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-23T00:50:00+01:00',ccy:'JPY',event:'BoJ Monetary Policy Meeting Minutes · 29–30 Oct 2026',match:/^(?:BoJ )?Monetary Policy Meeting Minutes(?: · 29–30 Oct 2026)?$/i,importance:'HIGH',source:'Bank of Japan · Minutes release schedule, 23 Dec 2026 08:50 JST (meeting held 29–30 Oct 2026)',url:'https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-22T16:00:00+01:00',ccy:'USD',event:'Conference Board Consumer Confidence · Dec 2026',match:/^(?:(?:CB )?Consumer Confidence|Conference Board Consumer Confidence)(?: ·.*)?$/i,importance:'MED',source:'The Conference Board · December 2026 Consumer Confidence release, 22 Dec 2026 10:00 ET',url:'https://www.conference-board.org/topics/consumer-confidence/',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-22T16:00:00+01:00',ccy:'USD',event:'Richmond Fed Manufacturing Survey · Dec 2026',match:/^(?:Richmond Manufacturing Index|Richmond Fed Manufacturing(?: Index| Survey)?)(?: ·.*)?$/i,importance:'MED',source:'Federal Reserve Bank of Richmond · official release schedule, 22 Dec 2026 10:00 ET',url:'https://www.richmondfed.org/region_communities/regional_data_analysis/business_surveys/about',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-22T08:00:00+01:00',ccy:'GBP',event:'UK Current Account · Q3 2026',match:/^(?:Current Account|UK Current Account)(?: · Q3 2026)?$/i,importance:'MED',source:'Office for National Statistics · Balance of payments, UK: July to September 2026, 22 Dec 2026 07:00 GMT',url:'https://www.ons.gov.uk/releases/balanceofpaymentsukjulytoseptember2026',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-23T14:30:00+01:00',ccy:'USD',event:'US Core Durable Goods Orders m/m · Nov 2026',match:/^(?:US )?Core Durable Goods Orders m\/m(?: ·.*)?$/i,importance:'MED',source:'U.S. Census Bureau · Advance Report on Durable Goods, November 2026, 23 Dec 2026 08:30 EST',url:'https://www.census.gov/economic-indicators/calendar-listview-2026.html',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-23T14:30:00+01:00',ccy:'USD',event:'Initial Jobless Claims · week ending 19 Dec 2026',match:/^(?:Unemployment Claims|Initial Jobless Claims)(?: ·.*)?$/i,matchDays:['2026-12-23','2026-12-24'],importance:'MED',source:'U.S. Department of Labor official weekly claims release schedule: holiday-adjusted publication Wednesday 23 Dec 2026 at 08:30 EST for the week ending 19 Dec 2026; the usual Thursday release is moved one day earlier.',url:'https://oui.doleta.gov/unemploy/archive.asp',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-31T14:30:00+01:00',ccy:'USD',event:'Initial Jobless Claims · week ending 26 Dec 2026',match:/^Unemployment Claims$/i,matchDays:['2026-12-31'],importance:'MED',source:'FRED release calendar lists the next Unemployment Insurance Weekly Claims Report on Thu 31 Dec 2026 at 7:30 a.m. CT (08:30 ET / 14:30 CET), following the holiday-adjusted Wed 23 Dec release; the FRED calendar still retains Thu 24 Dec as its original, unadjusted date.',url:'https://fred.stlouisfed.org/releases/calendar?rid=180&ve=2026-12-31&view=year&vs=2026-12-01',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2027-01-07T14:30:00+01:00',ccy:'USD',event:'Initial Jobless Claims · week ending 02 Jan 2027',match:/^Unemployment Claims$/i,matchDays:['2027-01-07'],importance:'MED',source:'U.S. Department of Labor official schedule: standard Thursday UI Weekly Claims release at 08:30 EST.',url:'https://oui.doleta.gov/unemploy/archive.asp',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-23T14:30:00+01:00',ccy:'CAD',event:'Canada Payroll Employment, Earnings and Hours · Oct 2026',match:/^(?:Canada )?Payroll Employment(?:, Earnings and Hours)?(?: ·.*)?$|^Employment Change(?: ·.*)?$/i,importance:'MED',source:'Statistics Canada · Release schedule, 23 Dec 2026 08:30 ET',url:'https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-24T00:50:00+01:00',ccy:'JPY',event:'Services Producer Price Index y/y · Nov 2026',match:/^(?:SPPI y\/y|Services Producer Price Index y\/y)(?: ·.*)?$/i,importance:'MED',source:'Bank of Japan · Release Schedule, 24 Dec 2026 08:50 JST',url:'https://www.boj.or.jp/en/about/calendar/',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-24T06:00:00+01:00',ccy:'JPY',event:'Indexes of Business Conditions · Oct 2026 revision',match:/^(?:Leading Indicators|Indexes of Business Conditions · Oct 2026 revision)$/i,importance:'LOW',source:'Cabinet Office ESRI · Release Schedule, 24 Dec 2026 14:00 JST',url:'https://www.esri.cao.go.jp/en/stat/stat-schedule-e.html',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-25T00:30:00+01:00',ccy:'JPY',event:'Japan Unemployment Rate · Nov 2026',match:/^(?:Japan )?Unemployment Rate(?: ·.*)?$/i,importance:'MED',source:'Statistics Bureau release schedule lists the November 2026 basic tabulation for 25 Dec; e-Stat release calendar confirms 08:30 JST.',url:'https://www.stat.go.jp/english/data/roudou/1543.html',timeSourceUrl:'https://www.e-stat.go.jp/release-calendar/detail/00200531/202612250830',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'08:30 JST',scheduleVerificationStatus:'official-schedule'},
// MLIT / e-Stat confirms November Building Starts Statistics for 25 Dec 2026 at 14:00 JST (06:00 CET).
// Preserve this low-impact scheduled release when live calendar providers are unavailable.
{date:'2026-12-25T06:00:00+01:00',ccy:'JPY',event:'Housing Starts y/y · Nov 2026',match:/^Housing Starts y\/y(?: ·.*)?$/i,importance:'LOW',source:'Japan Ministry of Land, Infrastructure, Transport and Tourism (MLIT) · e-Stat release calendar lists November 2026 Building Starts Statistics for 25 Dec 2026 at 14:00 JST.',url:'https://www.e-stat.go.jp/release-calendar',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},

// BoJ confirms the Summary of Opinions for the 17–18 Dec MPM on 28 Dec at 08:50 JST.
{date:'2026-12-28T00:50:00+01:00',ccy:'JPY',event:'Summary of Opinions at the Monetary Policy Meeting · Dec 17–18 2026',match:/^Summary of Opinions at the Monetary Policy Meeting(?: ·.*)?$/i,importance:'HIGH',source:'Bank of Japan · Release Schedule, 28 Dec 2026 08:50 JST',url:'https://www.boj.or.jp/en/about/calendar/',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'08:50 JST',scheduleVerificationStatus:'official-schedule'},
// Census confirms the November Advance Economic Indicators Report for 28 Dec at 08:30 ET.
{date:'2026-12-28T14:30:00+01:00',ccy:'USD',event:'Advance Economic Indicators Report · Nov 2026',match:/^Advance Economic Indicators Report(?: ·.*)?$/i,importance:'HIGH',source:'U.S. Census Bureau · Advance Economic Indicators Report (International Trade, Retail & Wholesale), 28 Dec 2026 08:30 ET',url:'https://www.census.gov/economic-indicators/calendar-listview-2026.html',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-30T20:00:00+01:00',ccy:'USD',event:'FOMC Minutes · 8–9 Dec 2026',match:/^(?:FOMC )?Minutes(?: ·.*)?$/i,importance:'HIGH',source:'Federal Reserve Board · December 2026 calendar confirms FOMC Minutes for the 8–9 Dec meeting on 30 Dec 2026 at 14:00 ET',url:'https://www.federalreserve.gov/newsevents/2026-december.htm',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule',force:true},
// CBI's public schedule lists the 18 Dec Industrial Trends release, 21 Dec Distributive Trades,
// and 22 Dec Service Sector / Growth Indicator releases. CBI's detailed survey results are licensed;
// past releases without a public Actual remain awaiting-confirmation, never fabricated.
{date:'2026-12-22T01:01:00+01:00',ccy:'GBP',event:'CBI Monthly Service Sector Survey · Dec 2026',match:/^(?:CBI Services Business Volume|CBI Monthly Service Sector Survey)$/i,importance:'MED',source:'Confederation of British Industry public survey-release schedule lists 22 Dec 2026 at 00:01 UK time.',url:'https://www.cbi.org.uk/economics/surveys/',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
{date:'2026-12-22T01:01:00+01:00',ccy:'GBP',event:'CBI December Growth Indicator',match:/^(?:CBI Growth Indicator|CBI December Growth Indicator)$/i,importance:'MED',source:'Confederation of British Industry public survey-release schedule lists the December Growth Indicator for 22 Dec 2026 at 00:01 UK time.',url:'https://www.cbi.org.uk/economics/surveys/',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
// 21 DEC 2026 · CBI DISTRIBUTIVE TRADES SURVEY.
 // The primary CBI publication is verified in the release overlay above; the
 // separate schedule placeholder is intentionally omitted to avoid duplication.
// Riksbank minutes from the 15 Dec 2026 policy meeting are scheduled for 22 Dec at 09:30 CET.
// Keep this high-impact policy communication in the calendar even if the provider feed omits it.
{date:'2026-12-22T09:30:00+01:00',ccy:'SEK',event:'Riksbank Minutes · 15 Dec 2026 Monetary Policy Meeting',match:/Riksbank.*Minutes|Minutes of the (?:Monetary Policy|Executive Board).*Meeting/i,importance:'HIGH',source:'Sveriges Riksbank · official calendar confirms publication of the 15 Dec meeting minutes on 22 Dec 2026 at 09:30 CET',url:'https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2026/2026-12-22/',fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},





 
 // API WSB is published to subscribers; the official schedule confirms 22 Dec,
 // but the public page does not expose the current report. Keep it awaiting
 // subscriber confirmation rather than falsely calling it overdue or released.
 {date:'2026-12-22T22:30:00+01:00',ccy:'USD',
  event:'API Weekly Statistical Bulletin · 22 Dec 2026',
  match:/^API Weekly Statistical Bulletin(?: ·.*)?$/i,
  importance:'LOW',approximate:true,releaseTimeVerified:false,subscriberOnly:true,
  timeLabel:'~16:30 ET / 22:30 CET',
  source:'American Petroleum Institute · 2026 WSB release schedule; subscriber-only report',
  url:'https://www.api.org/energy-insights/statistics/wsb'},
{date:'2026-12-23T10:00:00+01:00',ccy:'CHF',event:'UBS Economic Expectations · Dec 2026 (survey)',match:/^UBS Economic Expectations(?: ·.*)?$/i,importance:'LOW',source:'The public calendar lists the UBS-CFA survey at 10:00 CET; AWP/Cash.ch and Keystone-SDA reported the December result at 10:30 CET. The verified secondary overlay supplies Actual 9.8; exact issuer release time remains unverified.',url:'https://nfs.faireconomy.media/ff_calendar_thisweek.json',fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'10:00 · provider time',scheduleVerificationStatus:'provider-unverified'},

// 21–27 JAN 2027 · CBI OFFICIAL UPCOMING SURVEY RELEASES.
// CBI's current public schedule lists these UK GMT times; dates below are
// converted to Europe/Skopje (CET). They remain scheduled until publication.
{date:'2027-01-21T12:00:00+01:00',ccy:'GBP',event:'CBI Quarterly Industrial Trends Survey · Jan 2027',match:/^(?:CBI Industrial Trends Orders|CBI Quarterly Industrial Trends Survey|CBI Monthly Industrial Trends Survey)(?: · Jan 2027)?$/i,importance:'MED',source:'Confederation of British Industry current public survey-release schedule lists the Quarterly Industrial Trends Survey for 21 Jan 2027 at 11:00 GMT (12:00 CET).',url:'https://www.cbi.org.uk/economics/surveys/',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'12:00',scheduleVerificationStatus:'official-schedule'},
{date:'2027-01-25T12:00:00+01:00',ccy:'GBP',event:'CBI Monthly Distributive Trades Survey · Jan 2027',match:/^(?:CBI Realized Sales|CBI Distributive Trades(?: Survey)?|CBI Monthly Distributive Trades Survey)(?: · Jan 2027)?$/i,importance:'MED',source:'Confederation of British Industry current public survey-release schedule lists the Monthly Distributive Trades Survey for 25 Jan 2027 at 11:00 GMT (12:00 CET).',url:'https://www.cbi.org.uk/economics/surveys/',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'12:00',scheduleVerificationStatus:'official-schedule'},
{date:'2027-01-27T01:01:00+01:00',ccy:'GBP',event:'CBI Monthly Service Sector Survey · Jan 2027',match:/^(?:CBI Services Business Volume|CBI Monthly Service Sector Survey|CBI Services Survey)(?: · Jan 2027)?$/i,importance:'MED',source:'Confederation of British Industry current public survey-release schedule lists the Monthly Service Sector Survey for 27 Jan 2027 at 00:01 GMT (01:01 CET).',url:'https://www.cbi.org.uk/economics/surveys/',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:01',scheduleVerificationStatus:'official-schedule'},
{date:'2027-01-27T01:01:00+01:00',ccy:'GBP',event:'CBI January Growth Indicator',match:/^(?:CBI Growth Indicator|CBI January Growth Indicator)$/i,importance:'MED',source:'Confederation of British Industry current public survey-release schedule lists the January Growth Indicator for 27 Jan 2027 at 00:01 GMT (01:01 CET).',url:'https://www.cbi.org.uk/economics/surveys/',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:01',scheduleVerificationStatus:'official-schedule'},


 // Federal Reserve holiday-adjusted statistical releases.
 // The Board confirms the Dec 24/25 daily and weekly statistical releases move to
 // Monday Dec 28. All times below are converted from ET to Europe/Skopje (CET).
 // These are scheduled publications only; no Actual or consensus is fabricated.
 {date:'2026-12-28T00:00:00+01:00',ccy:'USD',event:'Commercial Paper · Dec 28 2026',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · Commercial Paper Rates and Outstanding Summary · data as of 24 Dec 2026, posted 28 Dec 2026; exact daily posting time is not guaranteed.',url:'https://www.federalreserve.gov/releases/cp/',fullScheduleOnly:true,force:true,releaseTimeVerified:false,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-28T22:15:00+01:00',ccy:'USD',event:'Foreign Exchange Rates · H.10 · Dec 28 2026',match:/^(?:Foreign Exchange Rates|H\.10 - Foreign Exchange Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 28 Dec 2026 16:15 ET; holiday-adjusted weekly release.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-28T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Dec 28 2026',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 28 Dec 2026 16:15 ET; holiday-adjusted daily release.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-28T22:15:00+01:00',ccy:'USD',event:'Assets and Liabilities of Commercial Banks · H.8 · Dec 28 2026',match:/^(?:Assets and Liabilities of Commercial Banks(?: in the U\.S\.)?|H\.8 - Assets and Liabilities of Commercial Banks in the U\.S\.)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 28 Dec 2026 16:15 ET; holiday-adjusted weekly release.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-28T22:30:00+01:00',ccy:'USD',event:'Factors Affecting Reserve Balances · H.4.1 · Dec 28 2026',match:/^(?:Factors Affecting Reserve Balances|H\.4\.1 - Factors Affecting Reserve Balances)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 28 Dec 2026 16:30 ET; holiday-adjusted weekly release.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-29T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Dec 29 2026',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 29 Dec 2026 13:00 ET.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-29T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Dec 29 2026',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 29 Dec 2026 16:15 ET.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-30T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Dec 30 2026',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 30 Dec 2026 13:00 ET.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-30T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Dec 30 2026',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 30 Dec 2026 16:15 ET.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-31T00:00:00+01:00',ccy:'USD',event:'Finance Companies · G.20 · Dec 31 2026',match:/^(?:Finance Companies|G\.20 - Finance Companies)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar lists G.20 Finance Companies for 31 Dec; publication date is explicitly approximate and no time is given.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:false,approximate:true,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-31T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Dec 31 2026',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 31 Dec 2026 13:00 ET.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-31T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Dec 31 2026',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 31 Dec 2026 16:15 ET.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-31T22:30:00+01:00',ccy:'USD',event:'Factors Affecting Reserve Balances · H.4.1 · Dec 31 2026',match:/^(?:Factors Affecting Reserve Balances|H\.4\.1 - Factors Affecting Reserve Balances)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve Board · December 2026 calendar, 31 Dec 2026 16:30 ET.',url:'https://www.federalreserve.gov/newsevents/calendar.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:30',scheduleVerificationStatus:'official-schedule'},

 // BLS confirms Metropolitan Area Employment and Unemployment (Monthly) for Nov 2026
 // on 30 Dec at 10:00 ET. This regional labor release is LOW impact; no Actual
 // or consensus is asserted before publication.
 {date:'2026-12-30T16:00:00+01:00',ccy:'USD',
  event:'Metropolitan Area Employment and Unemployment (Monthly) · Nov 2026',
  match:/^(?:Metropolitan Area Employment and Unemployment|Metro Area Employment and Unemployment)(?:.*)?$/i,
  importance:'LOW',
  source:'U.S. Bureau of Labor Statistics · December 2026 release schedule, 30 Dec 2026 10:00 ET',
  url:'https://www.bls.gov/schedule/2026/12_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,scheduleVerificationStatus:'official-schedule'},
 // Bank of Japan's 25 Dec 2026 official release schedule. Times below are
 // converted from JST to Europe/Skopje (CET); these are low-impact statistics.
 {date:'2026-12-29T00:50:00+01:00',ccy:'JPY',
  event:'Average Contract Interest Rates on Loans and Discounts · Nov 2026',
  match:/^Average Contract Interest Rates on Loans and Discounts(?: ·.*)?$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 29 Dec 2026 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-30T03:00:00+01:00',ccy:'JPY',
  event:'Payment and Settlement Statistics · Nov 2026',
  match:/^Payment and Settlement Statistics(?: ·.*)?$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 30 Dec 2026 11:00 JST (03:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'03:00',scheduleVerificationStatus:'official-schedule'},

 // BLS January 2027 schedule, published 9 Nov 2026. Eastern Standard Time
 // is UTC-5; all event timestamps below are converted to CET (UTC+1).
 {date:'2027-01-05T16:00:00+01:00',ccy:'USD',
  event:'JOLTS Job Openings · Nov 2026',
  match:/^(?:Job Openings and Labor Turnover Survey|JOLTS Job Openings)(?: ·.*)?$/i,
  importance:'HIGH',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 5 Jan 2027 10:00 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'16:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T14:30:00+01:00',ccy:'USD',
  event:'Employment Situation · Dec 2026',
  match:/^(?:Employment Situation|US Employment Situation|Nonfarm Payrolls)(?: ·.*)?$/i,
  importance:'EXTREME',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 8 Jan 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-13T14:30:00+01:00',ccy:'USD',
  event:'CPI · Dec 2026',
  match:/^(?:Consumer Price Index|CPI(?: y\/y| m\/m)?)(?: ·.*)?$/i,
  importance:'EXTREME',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 13 Jan 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-13T14:30:00+01:00',ccy:'USD',
  event:'Real Earnings · Dec 2026',
  match:/^Real Earnings(?: ·.*)?$/i,
  importance:'LOW',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 13 Jan 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-14T14:30:00+01:00',ccy:'USD',
  event:'PPI · Dec 2026',
  match:/^(?:Producer Price Index|PPI(?: m\/m| y\/y)?)(?: ·.*)?$/i,
  importance:'HIGH',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 14 Jan 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-15T14:30:00+01:00',ccy:'USD',
  event:'Import and Export Price Indexes · Dec 2026',
  match:/^(?:U\.S\. Import and Export Price Indexes|Import and Export Price Indexes|Import Prices|Export Prices)(?: ·.*)?$/i,
  importance:'MED',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 15 Jan 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},


 // BEA Q1 2027 official release schedule, last updated 26 Dec 2026.
// Times are converted to Europe/Skopje local time; U.S. and European DST transitions differ in March.
{date:'2027-01-07T14:30:00+01:00',ccy:'USD',
 event:'U.S. International Trade in Goods and Services · Nov 2026',
 match:/^(?:U\.S\. )?International Trade in Goods and Services(?: ·.*)?$/i,
 importance:'MED',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 7 Jan 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-01-28T14:30:00+01:00',ccy:'USD',
 event:'GDP (Advance Estimate) · Q4 2026',
 match:/^(?:GDP \(Advance Estimate\)|Advance GDP q\/q|GDP.*Advance|Gross Domestic Product.*Advance)(?: ·.*)?$/i,
 importance:'HIGH',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 28 Jan 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-01-28T14:30:00+01:00',ccy:'USD',
 event:'Personal Income and Outlays · Dec 2026',
 match:/^Personal Income and Outlays(?: ·.*)?$/i,
 importance:'HIGH',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 28 Jan 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-02-04T14:30:00+01:00',ccy:'USD',
 event:'U.S. International Trade in Goods and Services · Dec 2026',
 match:/^(?:U\.S\. )?International Trade in Goods and Services(?: ·.*)?$/i,
 importance:'MED',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 4 Feb 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-02-25T14:30:00+01:00',ccy:'USD',
 event:'GDP (Second Estimate) · Q4 2026',
 match:/^(?:GDP \(Second Estimate\)|Second GDP q\/q|GDP.*Second Estimate|Gross Domestic Product.*Second Estimate)(?: ·.*)?$/i,
 importance:'HIGH',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 25 Feb 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-02-25T14:30:00+01:00',ccy:'USD',
 event:'Personal Income and Outlays · Jan 2027',
 match:/^Personal Income and Outlays(?: ·.*)?$/i,
 importance:'HIGH',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 25 Feb 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-03-09T14:30:00+01:00',ccy:'USD',
 event:'U.S. International Trade in Goods and Services · Jan 2027',
 match:/^(?:U\.S\. )?International Trade in Goods and Services(?: ·.*)?$/i,
 importance:'MED',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 9 Mar 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-03-24T13:30:00+01:00',ccy:'USD',
 event:'U.S. International Transactions and Investment Position · Q4 2026',
 match:/^(?:U\.S\. )?International Transactions and Investment Position(?: ·.*)?$/i,
 importance:'MED',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 24 Mar 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'13:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-03-31T14:30:00+02:00',ccy:'USD',
 event:'GDP (Third Estimate) · Q4 2026',
 match:/^(?:GDP \(Third Estimate\)|Third GDP q\/q|GDP.*Third Estimate|Gross Domestic Product.*Third Estimate)(?: ·.*)?$/i,
 importance:'HIGH',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 31 Mar 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
{date:'2027-03-31T14:30:00+02:00',ccy:'USD',
 event:'Personal Income and Outlays · Feb 2027',
 match:/^Personal Income and Outlays(?: ·.*)?$/i,
 importance:'HIGH',source:'U.S. Bureau of Economic Analysis · 2027 release schedule, 31 Mar 2027 08:30 ET',
 url:'https://www.bea.gov/news/schedule/next-year',
 fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},

// Official late-January / February G10 policy decisions and remaining BLS January releases.
 // All timestamps use Europe/Skopje local time; UTC offsets and labels reflect CET/CEST DST. TBA stays explicitly unverified.
 {date:'2027-01-04T05:00:00+01:00',ccy:'JPY',
  event:'Sources of Changes in Current Account Balances and Market Operations · Dec 2026',
  match:/^Sources of Changes in Current Account Balances and Market Operations(?: ·.*)?$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 4 Jan 2027 13:00 JST (05:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'05:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-05T00:50:00+01:00',ccy:'JPY',
  event:'Monetary Base · Dec 2026',
  match:/^Monetary Base(?: ·.*)?$/i,
  importance:'MED',source:'Bank of Japan · Release Schedule, 5 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},

 // Additional Bank of Japan statistical releases from the official schedule last updated 25 Dec 2026.
 // Exact JST times are converted to CET (JST minus 8 hours). "Around" times remain TBA/approximate.
 {date:'2027-01-05T02:00:00+01:00',ccy:'JPY',
  event:'Bank of Japan Accounts · 31 Dec 2026',
  match:/^Bank of Japan Accounts · 31 Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 5 Jan 2027 10:00 JST (02:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'02:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-05T00:00:00+01:00',ccy:'JPY',
  event:'Japanese Government Bonds Held by the Bank of Japan · 5 Jan 2027',
  match:/^Japanese Government Bonds Held by the Bank of Japan · 5 Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 5 Jan 2027 around 17:00 JST (around 09:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-05T00:00:00+01:00',ccy:'JPY',
  event:'T-Bills Purchased by the Bank of Japan · 5 Jan 2027',
  match:/^T-Bills Purchased by the Bank of Japan · 5 Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 5 Jan 2027 around 17:00 JST (around 09:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-05T00:00:00+01:00',ccy:'JPY',
  event:'Collateral Accepted by the Bank of Japan · End of Dec 2026',
  match:/^Collateral Accepted by the Bank of Japan · End of Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 5 Jan 2027 around 17:00 JST (around 09:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-06T00:50:00+01:00',ccy:'JPY',
  event:'Sources of Changes in Current Account Balances · Projections for Jan 2027',
  match:/^Sources of Changes in Current Account Balances · Projections for Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 6 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T00:50:00+01:00',ccy:'JPY',
  event:'Market Operations by the Bank of Japan · Dec 2026',
  match:/^Market Operations by the Bank of Japan · Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 8 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T00:50:00+01:00',ccy:'JPY',
  event:"Bank of Japan's Transactions with the Government · Dec 2026",
  match:/^Bank of Japan's Transactions with the Government · Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 8 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T00:50:00+01:00',ccy:'JPY',
  event:"Monetary Base and the Bank of Japan's Transactions · Dec 2026",
  match:/^Monetary Base and the Bank of Japan's Transactions · Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 8 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T00:00:00+01:00',ccy:'JPY',
  event:'Consumption Activity Index',
  match:/^Consumption Activity Index$/i,
  importance:'MED',source:'Bank of Japan · Release Schedule, 8 Jan 2027 around 14:00 JST (around 06:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T07:00:00+01:00',ccy:'JPY',
  event:'Amounts Outstanding in the Call Money Market · Dec 2026',
  match:/^Amounts Outstanding in the Call Money Market · Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 8 Jan 2027 15:00 JST (07:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'07:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-12T00:50:00+01:00',ccy:'JPY',
  event:'Principal Figures of Financial Institutions · Dec 2026',
  match:/^Principal Figures of Financial Institutions · Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 12 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-12T00:50:00+01:00',ccy:'JPY',
  event:'Direct Investment by Region and Industry · Q3 2026',
  match:/^Direct Investment by Region and Industry · Q3 2026$/i,
  importance:'MED',source:'Bank of Japan · Release Schedule, 12 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-12T00:00:00+01:00',ccy:'JPY',
  event:'Speech by Deputy Governor UCHIDA · Gunma',
  match:/^Speech by Deputy Governor UCHIDA · Gunma$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 12 Jan 2027 around 10:30 JST (around 02:30 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-13T00:50:00+01:00',ccy:'JPY',
  event:'Money Stock · Dec 2026',
  match:/^Money Stock · Dec 2026$/i,
  importance:'MED',source:'Bank of Japan · Release Schedule, 13 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-13T02:00:00+01:00',ccy:'JPY',
  event:'Bank of Japan Accounts · 10 Jan 2027',
  match:/^Bank of Japan Accounts · 10 Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 13 Jan 2027 10:00 JST (02:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'02:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-13T00:00:00+01:00',ccy:'JPY',
  event:'Japanese Government Bonds Held by the Bank of Japan · 13 Jan 2027',
  match:/^Japanese Government Bonds Held by the Bank of Japan · 13 Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 13 Jan 2027 around 17:00 JST (around 09:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-13T00:00:00+01:00',ccy:'JPY',
  event:'T-Bills Purchased by the Bank of Japan · 13 Jan 2027',
  match:/^T-Bills Purchased by the Bank of Japan · 13 Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 13 Jan 2027 around 17:00 JST (around 09:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-14T08:30:00+01:00',ccy:'JPY',
  event:'Basic Figures on Fails · Dec 2026',
  match:/^Basic Figures on Fails · Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 14 Jan 2027 16:30 JST (08:30 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'08:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-18T05:30:00+01:00',ccy:'JPY',
  event:'108th Opinion Survey',
  match:/^108th Opinion Survey$/i,
  importance:'MED',source:'Bank of Japan · Release Schedule, 18 Jan 2027 13:30 JST (05:30 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'05:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-18T09:00:00+01:00',ccy:'JPY',
  event:'BOJ Current Account Balances by Sector · Dec 2026',
  match:/^BOJ Current Account Balances by Sector · Dec 2026$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 18 Jan 2027 17:00 JST (09:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'09:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-21T00:50:00+01:00',ccy:'JPY',
  event:'Senior Loan Officer Opinion Survey · Jan 2027',
  match:/^Senior Loan Officer Opinion Survey · Jan 2027$/i,
  importance:'MED',source:'Bank of Japan · Release Schedule, 21 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T02:00:00+01:00',ccy:'JPY',
  event:'Bank of Japan Accounts · 20 Jan 2027',
  match:/^Bank of Japan Accounts · 20 Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 22 Jan 2027 10:00 JST (02:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'02:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T00:00:00+01:00',ccy:'JPY',
  event:'Developments in Real Exports and Real Imports',
  match:/^Developments in Real Exports and Real Imports$/i,
  importance:'MED',source:'Bank of Japan · Release Schedule, 22 Jan 2027 around 16:00 JST (around 08:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T00:00:00+01:00',ccy:'JPY',
  event:'Japanese Government Bonds Held by the Bank of Japan · 22 Jan 2027',
  match:/^Japanese Government Bonds Held by the Bank of Japan · 22 Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 22 Jan 2027 around 17:00 JST (around 09:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T00:00:00+01:00',ccy:'JPY',
  event:'T-Bills Purchased by the Bank of Japan · 22 Jan 2027',
  match:/^T-Bills Purchased by the Bank of Japan · 22 Jan 2027$/i,
  importance:'LOW',source:'Bank of Japan · Release Schedule, 22 Jan 2027 around 17:00 JST (around 09:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},

 {date:'2027-01-06T06:00:00+01:00',ccy:'JPY',
  event:'Output Gap, Potential Growth Rate and Labor Market Indicators · Jan 2027',
  match:/^Output Gap, Potential Growth Rate and Labor Market Indicators(?: ·.*)?$/i,
  importance:'MED',source:'Bank of Japan · Release Schedule, 6 Jan 2027 14:00 JST (06:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-07T06:00:00+01:00',ccy:'JPY',
  event:'Regional Economic Report · Jan 2027',
  match:/^Regional Economic Report(?: ·.*)?$/i,
  importance:'HIGH',source:'Bank of Japan · Release Schedule, 7 Jan 2027 14:00 JST (06:00 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-07T09:30:00+01:00',ccy:'CHF',
  event:'SNB Summary of Monetary Policy Discussion · Dec 2026',
  match:/^SNB Summary of Monetary Policy Discussion(?: ·.*)?$/i,
  importance:'MED',source:'Swiss National Bank · Event schedule, 7 Jan 2027 09:30 CET',
  url:'https://www.snb.ch/en/services-events/digital-services/event-schedule',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'09:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T07:15:00+01:00',ccy:'CHF',
  event:'SNB Preliminary Data on 2026 Annual Result',
  match:/^SNB Preliminary Data on 2026 Annual Result$/i,
  importance:'LOW',source:'Swiss National Bank · Event schedule, 8 Jan 2027 07:15 CET',
  url:'https://www.snb.ch/en/services-events/digital-services/event-schedule',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'07:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-14T00:50:00+01:00',ccy:'JPY',
  event:'Corporate Goods Price Index · Dec 2026',
  match:/^Corporate Goods Price Index(?: ·.*)?$/i,
  importance:'HIGH',source:'Bank of Japan · Release Schedule, 14 Jan 2027 08:50 JST (00:50 CET)',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'00:50',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-14T10:00:00+01:00',ccy:'NOK',
  event:'Norges Bank Survey of Bank Lending · Q4 2026',
  match:/^Survey of Bank Lending(?: ·.*)?$/i,
  importance:'MED',source:'Norges Bank · Calendar, 14 Jan 2027 10:00 CET',
  url:'https://www.norges-bank.no/en/news-events/calendar/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'10:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-18T17:30:00+01:00',ccy:'CAD',
  event:'Business Outlook Survey and Canadian Survey of Consumer Expectations · Q4 2026',
  match:/^(?:Business Outlook Survey|Canadian Survey of Consumer Expectations)(?: ·.*)?$/i,
  importance:'MED',source:'Bank of Canada · 2027 publication schedule, 18 Jan 2027 11:30 ET (17:30 CET)',
  url:'https://www.bankofcanada.ca/press/upcoming-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'17:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-20T16:00:00+01:00',ccy:'USD',
  event:'Usual Weekly Earnings · Q4 2026',
  match:/^Usual Weekly Earnings of Wage and Salary Workers(?: ·.*)?$/i,
  importance:'LOW',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 20 Jan 2027 10:00 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'16:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-21T10:00:00+01:00',ccy:'NOK',
  event:'Norges Bank Policy Rate Decision · Jan 2027',
  match:/^Policy Rate Decision(?: ·.*)?$/i,
  importance:'EXTREME',source:'Norges Bank · Calendar, 21 Jan 2027 10:00 CET',
  url:'https://www.norges-bank.no/en/news-events/calendar/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'10:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T16:00:00+01:00',ccy:'USD',
  event:'Occupational Requirements in the United States · Annual 2026',
  match:/^Occupational Requirements in the United States(?: ·.*)?$/i,
  importance:'LOW',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 22 Jan 2027 10:00 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'16:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T00:00:00+01:00',ccy:'JPY',
  event:'Statement on Monetary Policy and Outlook Report · Jan 2027',
  match:/^(?:Statement on Monetary Policy and Outlook Report|Statement on Monetary Policy|Outlook for Economic Activity and Prices)(?: ·.*)?$/i,
  importance:'EXTREME',source:'Bank of Japan · Release Schedule, 22 Jan 2027; release time not yet announced',
  url:'https://www.boj.or.jp/en/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-26T16:00:00+01:00',ccy:'USD',
  event:'State Employment and Unemployment · Dec 2026',
  match:/^State Employment and Unemployment(?: \(Monthly\))?(?: ·.*)?$/i,
  importance:'MED',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 26 Jan 2027 10:00 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'16:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-27T16:00:00+01:00',ccy:'USD',
  event:'Quarterly Data Series on Business Employment Dynamics · Q2 2026',
  match:/^Quarterly Data Series on Business Employment Dynamics(?: ·.*)?$/i,
  importance:'LOW',source:'U.S. Bureau of Labor Statistics · January 2027 release schedule, 27 Jan 2027 10:00 ET',
  url:'https://www.bls.gov/schedule/2027/01_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'16:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-27T15:45:00+01:00',ccy:'CAD',
  event:'Bank of Canada Interest Rate Announcement and Monetary Policy Report · Jan 2027',
  match:/^Bank of Canada Interest Rate Announcement and Monetary Policy Report(?: ·.*)?$/i,
  importance:'EXTREME',source:'Bank of Canada · Upcoming events, 27 Jan 2027 09:45 ET (15:45 CET)',
  url:'https://www.bankofcanada.ca/press/upcoming-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'15:45',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-27T20:00:00+01:00',ccy:'USD',
  event:'FOMC Statement · Jan 26–27 2027',
  match:/^FOMC Statement(?: ·.*)?$/i,
  importance:'EXTREME',source:'Federal Reserve · 2027 FOMC schedule; statement at 14:00 ET on the second meeting day',
  url:'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'20:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-27T20:30:00+01:00',ccy:'USD',
  event:'FOMC Press Conference · Jan 2027',
  match:/^FOMC Press Conference(?: ·.*)?$/i,
  importance:'HIGH',source:'Federal Reserve · 2027 FOMC schedule; Chair press conference at 14:30 ET',
  url:'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'20:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-29T14:30:00+01:00',ccy:'USD',
  event:'Employment Cost Index · Q4 2026',
  match:/^Employment Cost Index(?: ·.*)?$/i,
  importance:'HIGH',source:'U.S. Bureau of Labor Statistics · ECI release schedule, 29 Jan 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/news_release/eci.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-02T09:00:00+01:00',ccy:'SEK',
  event:'Riksbank Monetary Policy Meeting · Feb 2027',
  match:/^Riksbank Monetary Policy Meeting(?: ·.*)?$/i,
  importance:'HIGH',source:'Sveriges Riksbank · Calendar 2027, 2 Feb 2027 09:00 CET',
  url:'https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2027/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'09:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-03T09:30:00+01:00',ccy:'SEK',
  event:'Riksbank Monetary Policy Decision and Monetary Policy Update · Feb 2027',
  match:/^Riksbank Monetary Policy Decision and Monetary Policy Update(?: ·.*)?$/i,
  importance:'EXTREME',source:'Sveriges Riksbank · Calendar 2027, publication 3 Feb 2027 09:30 CET',
  url:'https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2027/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'09:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-03T00:00:00+01:00',ccy:'EUR',
  event:'ECB Governing Council Monetary Policy Meeting · Day 1 · Feb 2027',
  match:/^ECB Governing Council Monetary Policy Meeting · Day 1(?: ·.*)?$/i,
  importance:'HIGH',source:'European Central Bank · Governing Council meeting calendar; 3 Feb 2027',
  url:'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-04T14:15:00+01:00',ccy:'EUR',
  event:'ECB Monetary Policy Decision · Feb 2027',
  match:/^ECB Monetary Policy Decision(?: ·.*)?$/i,
  importance:'EXTREME',source:'European Central Bank · Governing Council meeting calendar; decision release 14:15 CET on 4 Feb 2027',
  url:'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-04T14:45:00+01:00',ccy:'EUR',
  event:'ECB Monetary Policy Press Conference · Feb 2027',
  match:/^ECB Monetary Policy Press Conference(?: ·.*)?$/i,
  importance:'HIGH',source:'European Central Bank · Official press conference webcast schedule, 4 Feb 2027 14:45 CET',
  url:'https://www.ecb.europa.eu/press/tvservices/webcast/html/index.en.html',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:45',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-04T13:00:00+01:00',ccy:'GBP',
  event:'BoE Monetary Policy Decision and MPC Minutes · Feb 2027',
  match:/^BoE Monetary Policy Decision and MPC Minutes(?: ·.*)?$/i,
  importance:'EXTREME',source:'Bank of England · MPC announcement schedule; 4 Feb 2027 at 12:00 GMT',
  url:'https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'13:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-09T04:30:00+01:00',ccy:'AUD',
  event:'RBA Monetary Policy Decision · Feb 2027',
  match:/^RBA Monetary Policy Decision(?: ·.*)?$/i,
  importance:'EXTREME',source:'Reserve Bank of Australia · Coming Up, 9 Feb 2027 14:30 AEDT (04:30 CET)',
  url:'https://www.rba.gov.au/coming-up/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'04:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-09T05:30:00+01:00',ccy:'AUD',
  event:'RBA Monetary Policy Press Conference · Feb 2027',
  match:/^RBA Monetary Policy Press Conference(?: ·.*)?$/i,
  importance:'HIGH',source:'Reserve Bank of Australia · Coming Up, 9 Feb 2027 15:30 AEDT (05:30 CET)',
  url:'https://www.rba.gov.au/coming-up/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'05:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-10T02:00:00+01:00',ccy:'NZD',
  event:'RBNZ Monetary Policy Review and OCR Decision · Feb 2027',
  match:/^RBNZ Monetary Policy Review and OCR Decision(?: ·.*)?$/i,
  importance:'EXTREME',source:'Reserve Bank of New Zealand · Official event page, 10 Feb 2027 14:00 NZDT (02:00 CET)',
  url:'https://www.rbnz.govt.nz/news-and-events/events/2027/monetary-policy-review-and-ocr-february-2027',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'02:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-10T03:00:00+01:00',ccy:'NZD',
  event:'RBNZ Monetary Policy Review Press Conference · Feb 2027',
  match:/^RBNZ Monetary Policy Review Press Conference(?: ·.*)?$/i,
  importance:'HIGH',source:'Reserve Bank of New Zealand · Official event page, 10 Feb 2027 15:00 NZDT (03:00 CET)',
  url:'https://www.rbnz.govt.nz/news-and-events/events/2027/monetary-policy-review-and-ocr-february-2027',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'03:00',scheduleVerificationStatus:'official-schedule'},

 {date:'2027-01-22T07:30:00+01:00',ccy:'JPY',
  event:'Governor Ueda Press Conference · Jan 2027',
  match:/^Governor Ueda Press Conference(?: ·.*)?$/i,
  importance:'HIGH',source:'Bank of Japan · Governor press conference, 22 Jan 2027 15:30 JST (07:30 CET)',
  url:'https://www.boj.or.jp/about/calendar/index.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'07:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-03T11:00:00+01:00',ccy:'SEK',
  event:'Riksbank Monetary Policy Press Conference · Feb 2027',
  match:/^Riksbank Monetary Policy Press Conference(?: ·.*)?$/i,
  importance:'HIGH',source:'Sveriges Riksbank · Calendar 2027, press conference 3 Feb 2027 11:00 CET',
  url:'https://www.riksbank.se/en-gb/press-and-published/calendar/calendar-2027/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'11:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-02T16:00:00+01:00',ccy:'USD',
  event:'Job Openings and Labor Turnover Survey · Dec 2026',
  match:/^Job Openings and Labor Turnover Survey(?: ·.*)?$/i,
  importance:'HIGH',source:'U.S. Bureau of Labor Statistics · February 2027 release schedule, 2 Feb 2027 10:00 ET',
  url:'https://www.bls.gov/schedule/2027/02_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'16:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-03T16:00:00+01:00',ccy:'USD',
  event:'Metropolitan Area Employment and Unemployment · Dec 2026',
  match:/^Metropolitan Area Employment and Unemployment(?: ·.*)?$/i,
  importance:'LOW',source:'U.S. Bureau of Labor Statistics · February 2027 release schedule, 3 Feb 2027 10:00 ET',
  url:'https://www.bls.gov/schedule/2027/02_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'16:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-04T14:30:00+01:00',ccy:'USD',
  event:'Productivity and Costs · Q4 2026 Preliminary',
  match:/^Productivity and Costs(?: \(P\))?(?: ·.*)?$/i,
  importance:'MED',source:'U.S. Bureau of Labor Statistics · February 2027 release schedule, 4 Feb 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/02_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-05T14:30:00+01:00',ccy:'USD',
  event:'Employment Situation · Jan 2027',
  match:/^Employment Situation(?: ·.*)?$/i,
  importance:'EXTREME',source:'U.S. Bureau of Labor Statistics · February 2027 release schedule, 5 Feb 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/02_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-11T14:30:00+01:00',ccy:'USD',
  event:'Consumer Price Index · Jan 2027',
  match:/^Consumer Price Index(?: ·.*)?$/i,
  importance:'EXTREME',source:'U.S. Bureau of Labor Statistics · February 2027 release schedule, 11 Feb 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/02_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-11T14:30:00+01:00',ccy:'USD',
  event:'Real Earnings · Jan 2027',
  match:/^Real Earnings(?: ·.*)?$/i,
  importance:'MED',source:'U.S. Bureau of Labor Statistics · February 2027 release schedule, 11 Feb 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/02_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-12T14:30:00+01:00',ccy:'USD',
  event:'Producer Price Index · Jan 2027',
  match:/^Producer Price Index(?: ·.*)?$/i,
  importance:'HIGH',source:'U.S. Bureau of Labor Statistics · February 2027 release schedule, 12 Feb 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/02_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-17T14:30:00+01:00',ccy:'USD',
  event:'Import and Export Price Indexes · Jan 2027',
  match:/^(?:U\.S\. )?Import and Export Price Indexes(?: ·.*)?$/i,
  importance:'MED',source:'U.S. Bureau of Labor Statistics · February 2027 release schedule, 17 Feb 2027 08:30 ET',
  url:'https://www.bls.gov/schedule/2027/02_sched_list.htm',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'14:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-03-18T09:30:00+01:00',ccy:'CHF',
  event:'SNB Monetary Policy Assessment · Mar 2027',
  match:/^SNB Monetary Policy Assessment(?: ·.*)?$/i,
  importance:'EXTREME',source:'Swiss National Bank · Event schedule, 18 Mar 2027 09:30 CET',
  url:'https://www.snb.ch/en/services-events/digital-services/event-schedule',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'09:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-03-18T10:00:00+01:00',ccy:'CHF',
  event:'SNB Monetary Policy Assessment Press Conference · Mar 2027',
  match:/^SNB Monetary Policy Assessment Press Conference(?: ·.*)?$/i,
  importance:'HIGH',source:'Swiss National Bank · Event schedule, 18 Mar 2027 10:00 CET',
  url:'https://www.snb.ch/en/services-events/digital-services/event-schedule',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'10:00',scheduleVerificationStatus:'official-schedule'},

 // January 2027 Federal Reserve statistical releases from the official calendar.
 {date:'2027-01-04T22:15:00+01:00',ccy:'USD',event:'G.5 Foreign Exchange Rates · Nov 2026',
  match:/^G\.5 - Foreign Exchange Rates(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 4 Jan 2027 16:15 ET (22:15 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-07T22:30:00+01:00',ccy:'USD',event:'H.4.1 Factors Affecting Reserve Balances · Weekly',
  match:/^H\.4\.1 - Factors Affecting Reserve Balances(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 7 Jan 2027 16:30 ET (22:30 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T22:15:00+01:00',ccy:'USD',event:'H.8 Assets and Liabilities of Commercial Banks · Weekly',
  match:/^H\.8 - Assets and Liabilities of Commercial Banks in the U\.S\.(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 8 Jan 2027 16:15 ET (22:15 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T21:00:00+01:00',ccy:'USD',event:'G.19 Consumer Credit · Nov 2026',
  match:/^G\.19 - Consumer Credit(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 8 Jan 2027 15:00 ET (21:00 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'21:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-14T22:30:00+01:00',ccy:'USD',event:'H.4.1 Factors Affecting Reserve Balances · Weekly',
  match:/^H\.4\.1 - Factors Affecting Reserve Balances(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 14 Jan 2027 16:30 ET (22:30 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-15T15:15:00+01:00',ccy:'USD',event:'G.17 Industrial Production and Capacity Utilization · Dec 2026',
  match:/^G\.17 - Industrial Production and Capacity Utilization(?: ·.*)?$/i,importance:'MED',
  source:'Federal Reserve · January 2027 calendar, 15 Jan 2027 09:15 ET (15:15 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'15:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-15T22:15:00+01:00',ccy:'USD',event:'H.8 Assets and Liabilities of Commercial Banks · Weekly',
  match:/^H\.8 - Assets and Liabilities of Commercial Banks in the U\.S\.(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 15 Jan 2027 16:15 ET (22:15 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-21T22:30:00+01:00',ccy:'USD',event:'H.4.1 Factors Affecting Reserve Balances · Weekly',
  match:/^H\.4\.1 - Factors Affecting Reserve Balances(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 21 Jan 2027 16:30 ET (22:30 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T22:15:00+01:00',ccy:'USD',event:'H.8 Assets and Liabilities of Commercial Banks · Weekly',
  match:/^H\.8 - Assets and Liabilities of Commercial Banks in the U\.S\.(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 22 Jan 2027 16:15 ET (22:15 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-26T19:00:00+01:00',ccy:'USD',event:'H.6 Money Stock Measures · Jan 2027',
  match:/^H\.6 - Money Stock Measures(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 26 Jan 2027 13:00 ET (19:00 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-28T22:30:00+01:00',ccy:'USD',event:'H.4.1 Factors Affecting Reserve Balances · Weekly',
  match:/^H\.4\.1 - Factors Affecting Reserve Balances(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 28 Jan 2027 16:30 ET (22:30 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-29T22:15:00+01:00',ccy:'USD',event:'H.8 Assets and Liabilities of Commercial Banks · Weekly',
  match:/^H\.8 - Assets and Liabilities of Commercial Banks in the U\.S\.(?: ·.*)?$/i,importance:'LOW',
  source:'Federal Reserve · January 2027 calendar, 29 Jan 2027 16:15 ET (22:15 CET)',
  url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},

 {date:'2027-01-04T22:15:00+01:00',ccy:'USD',event:'Foreign Exchange Rates · H.10 · Jan 4 2027',match:/^(?:Foreign Exchange Rates|H\.10 - Foreign Exchange Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 4 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-11T22:15:00+01:00',ccy:'USD',event:'Foreign Exchange Rates · H.10 · Jan 11 2027',match:/^(?:Foreign Exchange Rates|H\.10 - Foreign Exchange Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 11 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-19T22:15:00+01:00',ccy:'USD',event:'Foreign Exchange Rates · H.10 · Jan 19 2027',match:/^(?:Foreign Exchange Rates|H\.10 - Foreign Exchange Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 19 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-25T22:15:00+01:00',ccy:'USD',event:'Foreign Exchange Rates · H.10 · Jan 25 2027',match:/^(?:Foreign Exchange Rates|H\.10 - Foreign Exchange Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 25 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-04T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 4 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 4 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-05T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 5 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 5 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-06T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 6 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 6 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-07T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 7 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 7 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 8 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 8 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-11T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 11 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 11 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-12T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 12 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 12 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-13T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 13 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 13 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-14T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 14 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 14 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-15T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 15 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 15 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-19T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 19 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 19 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-20T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 20 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 20 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-21T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 21 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 21 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 22 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 22 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-25T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 25 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 25 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-26T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 26 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 26 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-27T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 27 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 27 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-28T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 28 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 28 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-29T22:15:00+01:00',ccy:'USD',event:'Selected Interest Rates · H.15 · Jan 29 2027',match:/^(?:Selected Interest Rates|H\.15 - Selected Interest Rates)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 29 Jan 2027 16:15 ET (22:15 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'22:15',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-04T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 4 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 4 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-05T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 5 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 5 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-06T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 6 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 6 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-07T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 7 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 7 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-08T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 8 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 8 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-11T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 11 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 11 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-12T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 12 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 12 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-13T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 13 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 13 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-14T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 14 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 14 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-15T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 15 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 15 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-19T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 19 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 19 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-20T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 20 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 20 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-21T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 21 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 21 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-22T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 22 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 22 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-25T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 25 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 25 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-26T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 26 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 26 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-27T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 27 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 27 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-28T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 28 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 28 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-29T19:00:00+01:00',ccy:'USD',event:'Commercial Paper · Jan 29 2027',match:/^(?:Commercial Paper|CP - Commercial Paper)(?: ·.*)?$/i,importance:'LOW',source:'Federal Reserve · January 2027 calendar, 29 Jan 2027 13:00 ET (19:00 CET)',url:'https://www.federalreserve.gov/newsevents/2027-January.htm',fullScheduleOnly:true,force:true,releaseTimeVerified:true,timeLabel:'19:00',scheduleVerificationStatus:'official-schedule'},

 // Additional verified G10 central-bank calendar items checked on 27 Dec 2026.
 {date:'2026-12-30T10:00:00+01:00',ccy:'NOK',
  event:'Publication of Foreign Exchange Transactions for Jan 2027',
  match:/^Publication of Foreign Exchange Transactions for Jan 2027$/i,
  importance:'LOW',source:'Norges Bank · Official calendar, 30 Dec 2026 10:00 CET',
  url:'https://www.norges-bank.no/en/news-events/calendar/?tab=calendar',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'10:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-11T18:00:00+01:00',ccy:'NOK',
  event:'Annual Address by Governor Ida Wolden Bache · 2027',
  match:/^Annual Address by Governor Ida Wolden Bache · 2027$/i,
  importance:'MED',source:'Norges Bank · Official calendar, 11 Feb 2027 18:00 CET',
  url:'https://www.norges-bank.no/en/news-events/calendar/?tab=calendar',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'18:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-25T10:00:00+01:00',ccy:'NOK',
  event:'Norges Bank Expectations Survey · Q1 2027',
  match:/^Norges Bank Expectations Survey · Q1 2027$/i,
  importance:'MED',source:'Norges Bank · Official calendar, 25 Feb 2027 10:00 CET',
  url:'https://www.norges-bank.no/en/news-events/calendar/?tab=calendar',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'10:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-23T01:30:00+01:00',ccy:'AUD',
  event:'Minutes of the February 2027 Monetary Policy Board Meeting',
  match:/^Minutes of the February 2027 Monetary Policy Board Meeting$/i,
  importance:'MED',source:'Reserve Bank of Australia · Coming Up, 23 Feb 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/coming-up/index.html',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-24T00:00:00+01:00',ccy:'AUD',
  event:'RBA Payments System Board Meeting · Feb 2027',
  match:/^RBA Payments System Board Meeting · Feb 2027$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Coming Up, 24 Feb 2027; time not published',
  url:'https://www.rba.gov.au/coming-up/index.html',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-25T01:30:00+01:00',ccy:'AUD',
  event:'RBA Bulletin · Feb 2027',
  match:/^RBA Bulletin · Feb 2027$/i,
  importance:'MED',source:'Reserve Bank of Australia · Coming Up, 25 Feb 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/coming-up/index.html',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-09T00:00:00+01:00',ccy:'CAD',
  event:'Speech by Deputy Governor Nicolas Vincent · 9 Feb 2027',
  match:/^Speech by Deputy Governor Nicolas Vincent · 9 Feb 2027$/i,
  importance:'LOW',source:'Bank of Canada · Official Markets upcoming events, 9 Feb 2027; time not published',
  url:'https://www.bankofcanada.ca/markets/',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',approximate:true,scheduleVerificationStatus:'official-schedule'},



 // Additional RBA and Bank of Canada official statistical releases verified on 27 Dec 2026.
 {date:'2026-12-29T06:30:00+01:00',ccy:'AUD',
  event:'RBA Balance Sheet - A1 · Dec 2026',
  match:/^(?:RBA Balance Sheet - A1|Reserve Bank of Australia Balance Sheet)$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 29 Dec 2026 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-31T06:00:00+01:00',ccy:'AUD',
  event:'RBA Exchange Rates - Monthly - F11 · Dec 2026',
  match:/^(?:RBA )?Exchange Rates - Monthly - F11(?: ·.*)?$/i,
  importance:'LOW',source:'Reserve Bank of Australia · This Week schedule, 31 Dec 2026 after 16:00 AEDT (after 06:00 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'After 06:00 CET',approximate:true,scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-31T06:30:00+01:00',ccy:'AUD',
  event:'RBA International Reserves and Foreign Currency Liquidity',
  match:/^RBA International Reserves and Foreign Currency Liquidity$/i,
  importance:'LOW',source:'Reserve Bank of Australia · This Week schedule, 31 Dec 2026 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-07T06:30:00+01:00',ccy:'AUD',
  event:'RBA Official Reserve Assets',
  match:/^RBA Official Reserve Assets$/i,
  matchDays:['2027-01-05'],
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 7 Jan 2027 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-12T01:30:00+01:00',ccy:'AUD',
  event:'RBA Retail Payments Statistics',
  match:/^RBA Retail Payments Statistics$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, holiday-adjusted release 12 Jan 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-29T06:30:00+01:00',ccy:'AUD',
  event:'RBA International Reserves and Foreign Currency Liquidity',
  match:/^RBA International Reserves and Foreign Currency Liquidity$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 29 Jan 2027 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-01T06:30:00+01:00',ccy:'AUD',
  event:'RBA Index of Commodity Prices',
  match:/^RBA Index of Commodity Prices$/i,
  importance:'MED',source:'Reserve Bank of Australia · Schedule of All Releases, 1 Feb 2027 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-05T06:30:00+01:00',ccy:'AUD',
  event:'RBA Official Reserve Assets',
  match:/^RBA Official Reserve Assets$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 5 Feb 2027 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-08T01:30:00+01:00',ccy:'AUD',
  event:'RBA Retail Payments Statistics',
  match:/^RBA Retail Payments Statistics$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 8 Feb 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-09T04:30:00+01:00',ccy:'AUD',
  event:'RBA Statement on Monetary Policy · Feb 2027',
  match:/^RBA Statement on Monetary Policy · Feb 2027$/i,
  importance:'HIGH',source:'Reserve Bank of Australia · Coming Up, 9 Feb 2027 14:30 AEDT (04:30 CET)',
  url:'https://www.rba.gov.au/coming-up/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'04:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-10T01:30:00+01:00',ccy:'AUD',
  event:'RBA Chart Pack · Feb 2027',
  match:/^RBA Chart Pack · (?:Jan|Feb) 2027$/i,
  matchDays:['2027-01-10'],
  importance:'MED',source:'Reserve Bank of Australia · Schedule of All Releases, 10 Feb 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-03-24T01:30:00+01:00',ccy:'AUD',
  event:'RBA Chart Pack · Mar 2027',
  match:/^RBA Chart Pack · (?:Feb|Mar) 2027$/i,
  matchDays:['2027-02-24'],
  importance:'MED',source:'Reserve Bank of Australia · Schedule of All Releases, 24 Mar 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-03-25T01:30:00+01:00',ccy:'AUD',
  event:'RBA Financial Stability Review · Mar 2027',
  match:/^RBA Financial Stability Review · Mar 2027$/i,
  importance:'HIGH',source:'Reserve Bank of Australia · Schedule of All Releases, 25 Mar 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-29T01:30:00+01:00',ccy:'AUD',
  event:'RBA Financial Aggregates',
  match:/^RBA Financial Aggregates$/i,
  matchDays:['2027-01-26'],
  importance:'MED',source:'Reserve Bank of Australia · Schedule of All Releases, 29 Jan 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-26T01:30:00+01:00',ccy:'AUD',
  event:'RBA Financial Aggregates',
  match:/^RBA Financial Aggregates$/i,
  importance:'MED',source:'Reserve Bank of Australia · Schedule of All Releases, 26 Feb 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-26T06:30:00+01:00',ccy:'AUD',
  event:'RBA International Reserves and Foreign Currency Liquidity',
  match:/^RBA International Reserves and Foreign Currency Liquidity$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 26 Feb 2027 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 // RBA March 2027 statistical releases listed in the official Schedule of All Releases.
 {date:'2027-03-01T06:30:00+01:00',ccy:'AUD',
  event:'RBA Index of Commodity Prices',
  match:/^RBA Index of Commodity Prices$/i,
  importance:'MED',source:'Reserve Bank of Australia · Schedule of All Releases, 1 Mar 2027 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-03-05T06:30:00+01:00',ccy:'AUD',
  event:'RBA Official Reserve Assets',
  match:/^RBA Official Reserve Assets$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 5 Mar 2027 16:30 AEDT (06:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'06:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-03-08T01:30:00+01:00',ccy:'AUD',
  event:'RBA Retail Payments Statistics',
  match:/^RBA Retail Payments Statistics$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 8 Mar 2027 11:30 AEDT (01:30 CET)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'01:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-03-31T02:30:00+02:00',ccy:'AUD',
  event:'RBA Financial Aggregates',
  match:/^RBA Financial Aggregates$/i,
  importance:'MED',source:'Reserve Bank of Australia · Schedule of All Releases, 31 Mar 2027 11:30 AEDT (02:30 CEST)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'02:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-03-31T07:30:00+02:00',ccy:'AUD',
  event:'RBA International Reserves and Foreign Currency Liquidity',
  match:/^RBA International Reserves and Foreign Currency Liquidity$/i,
  importance:'LOW',source:'Reserve Bank of Australia · Schedule of All Releases, 31 Mar 2027 16:30 AEDT (07:30 CEST)',
  url:'https://www.rba.gov.au/schedules-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'07:30',scheduleVerificationStatus:'official-schedule'},

 {date:'2027-02-10T19:30:00+01:00',ccy:'CAD',
  event:'Bank of Canada Summary of Deliberations · Feb 2027',
  match:/^Bank of Canada Summary of Deliberations · Feb 2027$/i,
  importance:'MED',source:'Bank of Canada · Upcoming Events, 10 Feb 2027 13:30 ET (19:30 CET)',
  url:'https://www.bankofcanada.ca/press/upcoming-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'19:30',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-02-19T16:30:00+01:00',ccy:'CAD',
  event:'Bank of Canada Senior Loan Officer Survey · Q4 2026',
  match:/^Bank of Canada Senior Loan Officer Survey · Q4 2026$/i,
  importance:'MED',source:'Bank of Canada · Upcoming Events, 19 Feb 2027 10:30 ET (16:30 CET)',
  url:'https://www.bankofcanada.ca/press/upcoming-events/',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'16:30',scheduleVerificationStatus:'official-schedule'},

 // Destatis' official weekly preview places the December 2026 provisional CPI release
 // on 5 Jan 2027, during the day. The exact publication time is not specified.
 {date:'2027-01-05T00:00:00+01:00',ccy:'EUR',
  event:'German Prelim CPI m/m · Dec 2026',
  match:/^(?:German Prelim(?:inary)? CPI|German Flash CPI)(?: m\/m)?(?: ·.*)?$/i,
  importance:'HIGH',
  source:'Destatis Weekly Preview for 4–8 Jan 2027 lists provisional December 2026 CPI (including HICP) on 5 Jan during the day; no exact release time is published.',
  url:'https://www.destatis.de/EN/Press/Dates/Weekly-Preview/_node.html',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},

 // Eurostat's official 2027 release calendar lists the December 2026 euro-area
 // flash inflation estimate and November unemployment for 6 Jan. The headline
 // HICP flash release is issued at 11:00 CET; the exact unemployment time is not listed.
 {date:'2027-01-06T11:00:00+01:00',ccy:'EUR',
  event:'Euro Area Flash HICP Inflation y/y · Dec 2026',
  match:/Flash.*(?:HICP|CPI|Inflation)|(?:HICP|CPI).*Flash|Eurozone.*Inflation/i,
  importance:'EXTREME',
  source:'Eurostat Euro-indicators release calendar lists the December 2026 euro-area flash inflation estimate for 6 Jan 2027; Eurostat HICP releases are issued at 11:00 CET/CEST.',
  url:'https://ec.europa.eu/eurostat/news/euro-indicators/release-calendar?start=1798758000000&type=listYear',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'11:00',scheduleVerificationStatus:'official-schedule'},
 {date:'2027-01-07T00:00:00+01:00',ccy:'EUR',
  event:'Euro Area Unemployment Rate · Nov 2026',
  match:/^(?:Euro Area )?Unemployment Rate(?: ·.*)?$/i,
  importance:'HIGH',
  source:'Eurostat official October 2026 unemployment release identifies 7 Jan 2027 as the next publication date for November 2026 unemployment; exact publication time is left TBA.',
  url:'https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/3-02122026-ap',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},

 // INE's official availability calendar lists the December 2026 advance national CPI
 // and HICP releases on 30 Dec. INE's press calendar states that cyclical releases
 // publish at 09:00 local time. Actuals and market forecasts remain blank until release.
 {date:'2026-12-30T00:00:00+01:00',ccy:'EUR',
  event:'Spanish Flash CPI · Dec 2026',
  match:/^(?:Spanish|Spain).*?(?:Flash )?CPI(?:.*)?$/i,
  importance:'HIGH',
  source:'Instituto Nacional de Estadística (INE) · official statistical availability calendar lists the December 2026 advance CPI release on 30 Dec; the event page does not specify an exact publication time.',
  url:'https://www.ine.es/en/daco/daco41/calen_en.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},
 {date:'2026-12-30T00:00:00+01:00',ccy:'EUR',
  event:'Spanish Flash HICP · Dec 2026',
  match:/^(?:Spanish|Spain).*?(?:HICP|Harmonised CPI|Harmonized CPI)(?:.*)?$/i,
  importance:'HIGH',
  source:'Instituto Nacional de Estadística (INE) · official statistical availability calendar lists the December 2026 advance Harmonised CPI release on 30 Dec; the event page does not specify an exact publication time.',
  url:'https://www.ine.es/en/daco/daco41/calen_en.htm',
  fullScheduleOnly:true,releaseTimeVerified:false,timeLabel:'TBA',scheduleVerificationStatus:'official-schedule'},
 // INSEE's official publication calendar confirms the provisional December 2026 CPI
 // release on 5 Jan 2027 at 08:45 CET. No Actual or consensus is available before release.
 {date:'2027-01-05T08:45:00+01:00',ccy:'EUR',
  event:'French Prelim CPI m/m · Dec 2026',
  match:/^(?:French|France).*?(?:Prelim(?:inary)? )?CPI(?:.*)?$/i,
  importance:'HIGH',
  source:'INSEE · official publication calendar lists provisional December 2026 CPI on 5 Jan 2027 at 08:45 CET.',
  url:'https://www.insee.fr/fr/information/5235017',
  fullScheduleOnly:true,releaseTimeVerified:true,timeLabel:'08:45',scheduleVerificationStatus:'official-schedule'},

];
const rank={LOW:1,MED:2,HIGH:3,EXTREME:4};
function officialScheduleState(o,now=new Date()){
 const day=String(o.date||'').slice(0,10);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return 'scheduled';
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Skopje',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 const timeUnverified=o.releaseTimeVerified===false||String(o.timeLabel||'').toUpperCase()==='TBA'||o.approximate===true;
 const nonNumericPublication=/\b(?:minutes|summary of deliberations|speech|speaks?|remarks|press conference|testimony|hearing|survey|monthly report|growth indicator|economic commentary|monetary policy accounts)\b/i.test(String(o.event||''));
 const subscriberOnlyPublication=o.subscriberOnly===true;
 const scheduledTime=Date.parse(o.date);
 const providerClockUnverified=timeUnverified&&/\b\d{1,2}:\d{2}\b/.test(String(o.timeLabel||''))&&!/TBA/i.test(String(o.timeLabel||''));
 const past=timeUnverified?day<today||(providerClockUnverified&&Number.isFinite(scheduledTime)&&scheduledTime<=now.getTime())||(subscriberOnlyPublication&&Number.isFinite(scheduledTime)&&scheduledTime<=now.getTime()):(Number.isFinite(scheduledTime)&&scheduledTime<=now.getTime());
 if(!past)return 'scheduled';
 return timeUnverified||nonNumericPublication||subscriberOnlyPublication?'awaiting-confirmation':'overdue';
}
export function applyVerifiedReleaseOverlay(payload,options={}){
 if(!Array.isArray(payload?.events))return payload;
 const scheduleNow=options.now instanceof Date?options.now:new Date();
 const rows=payload.events.map(e=>({...e}));
 const activeDates=new Set(rows.map(e=>String(e.date||'').slice(0,10)));
 for(const o of VERIFIED){
  const sourcePublishedAt=Date.parse(o.sourcePublishedAt||'');
  const scheduledAt=Date.parse(o.dateOverride||'');
  const releaseGate=Number.isFinite(sourcePublishedAt)
   ? Math.max(sourcePublishedAt,o.releaseTimeVerified===true&&Number.isFinite(scheduledAt)?scheduledAt:sourcePublishedAt)
   : Number.isFinite(scheduledAt)?scheduledAt:Date.parse(o.verifiedAt||'');
  // A verified result must not appear as RELEASED before its source publication time.
  if(Number.isFinite(releaseGate)&&releaseGate>scheduleNow.getTime())continue;
  const matchDays=o.matchDays||[o.day];
  const matchingIndices=rows.map((e,index)=>({e,index})).filter(({e})=>e.currency===o.ccy&&matchDays.includes(String(e.date||'').slice(0,10))&&o.match.test(String(e.event||''))).map(x=>x.index);
  const i=matchingIndices.find(index=>rows[index].releaseState==='released'&&['verified-primary','verified-primary-publication','verified-secondary','verified-secondary-publication'].includes(rows[index].verificationStatus))??matchingIndices[0]??-1;
  const base=i>=0?rows[i]:null;
  if(!base&&!matchDays.some(day=>activeDates.has(day))&&!o.force)continue;
  const record={
   ...(base||{}),date:o.dateOverride||base?.date||o.day+'T'+o.time+':00+02:00',
   sourceDate:o.dateOverride||base?.sourceDate||o.day+'T'+o.time+':00+02:00',
   timeZone:'Europe/Skopje',country:o.ccy,currency:o.ccy,event:o.event,
   actual:o.actual,previous:o.previous??base?.previous??'—',
   forecast:o.forecast??base?.forecast??'—',
   importance:rank[base?.importance]>rank[o.importance]?base.importance:o.importance,
   label:o.label||'Verified actual',impact:'Neutral',releaseState:'released',
   source:o.source,sourceUrl:o.url,timeSourceUrl:o.timeSourceUrl||base?.timeSourceUrl||null,verificationStatus:o.status,
   actualVerifiedAt:o.numericActualVerified===false?null:(o.verifiedAt||base?.actualVerifiedAt||o.day),verifiedAt:o.verifiedAt||base?.verifiedAt||null,lastUpdate:o.sourcePublishedAt||o.verifiedAt||base?.lastUpdate||base?.sourceUpdatedAt||o.day,time:o.timeLabel||base?.time,
   ...(o.numericActualVerified===undefined?{}:{numericActualVerified:o.numericActualVerified}),
   releaseTimeVerified:o.releaseTimeVerified??base?.releaseTimeVerified??null,
   forecastVerificationStatus:o.forecastVerificationStatus||'provider-unverified',forecastSourceUrl:o.forecastSourceUrl||null
  };
  if(i>=0){
   rows[i]=record;
   for(const index of matchingIndices.filter(index=>index!==i).sort((a,b)=>b-a))rows.splice(index,1);
  }else rows.push(record);
 }
 for(const o of OFFICIAL_UPCOMING){
  // Isolated test fixtures intentionally omit the complete weekly schedule.
  if(o.fullScheduleOnly&&!options.includeFullSchedule)continue;
  const matchDays=new Set([o.date.slice(0,10),...(o.matchDays||[])]);
  const matchingIndices=rows.map((e,index)=>({e,index})).filter(({e})=>e.currency===o.ccy&&matchDays.has(String(e.date||'').slice(0,10))&&o.match.test(String(e.event||''))).map(x=>x.index);
  const matching=matchingIndices.find(index=>rows[index].releaseState==='released'&&['verified-primary','verified-primary-publication','verified-secondary','verified-secondary-publication'].includes(rows[index].verificationStatus))??matchingIndices[0]??-1;
  if(matching>=0){
   // ForexFactory has shown 06:30 CET for the BoJ 15:30 JST press conference;
   // 15:30 JST is 07:30 CET after the 25 Oct DST change. Override the feed time.
   if(o.approximate===true&&rows[matching].releaseState!=='released'){
    // An already-confirmed publication must not be reset to SCHEDULED/OVERDUE.
    // Official day is confirmed; approximate UK Budget start is not an exact release timestamp.
    rows[matching]={...rows[matching],date:o.date,sourceDate:o.date,timeZone:'Europe/Skopje',
     event:o.event,importance:o.importance,source:o.source,sourceUrl:o.url,
     verificationStatus:'official-schedule',releaseTimeVerified:false,label:'Scheduled · approximate time',
     forecastVerificationStatus:'provider-unverified'};
   }
   if(o.ccy==='USD'&&/Senior Loan Officer Opinion Survey/.test(o.event)&&rows[matching].releaseState!=='released'){
   // ForexFactory may use an approximate 20:03 CET time; the Fed confirms 20:00 CET.
   // A past scheduled multi-metric survey without verified publication remains OVERDUE.
   const state=officialScheduleState(o,scheduleNow);
   rows[matching]={...rows[matching],date:o.date,sourceDate:o.date,timeZone:'Europe/Skopje',
    event:o.event,importance:o.importance,source:o.source,sourceUrl:o.url,
    verificationStatus:'official-schedule',releaseTimeVerified:true,
    actual:'—',forecast:'—',releaseState:state,
    label:state==='awaiting-confirmation'?'Awaiting confirmation · publication':state==='scheduled'?'Scheduled · official':'OVERDUE · publication unverified',
    forecastVerificationStatus:'provider-unverified',lastUpdate:null};
  }
  if(o.ccy==='NZD'&&/Building Consents/.test(o.event)&&rows[matching].releaseState!=='released'){
    const state=officialScheduleState(o,scheduleNow);
    rows[matching]={...rows[matching],date:o.date,sourceDate:o.date,timeZone:'Europe/Skopje',
     event:o.event,importance:o.importance,source:o.source,sourceUrl:o.url,
     verificationStatus:'verified-secondary-schedule',releaseTimeVerified:false,
     actual:'—',forecast:'—',releaseState:state,
     label:state==='scheduled'?'Scheduled · publication unverified':'OVERDUE · publication unverified',
     forecastVerificationStatus:'provider-unverified',lastUpdate:null};
   }
   if(o.ccy==='EUR'&&/Bank Lending Survey/i.test(o.event)&&rows[matching].releaseState!=='released'){
    // Prefer the official ECB time and schedule metadata over unverified provider fields.
    const state=officialScheduleState(o,scheduleNow);
    rows[matching]={...rows[matching],date:o.date,sourceDate:o.date,timeZone:'Europe/Skopje',
     event:o.event,importance:o.importance,source:o.source,sourceUrl:o.url,
     verificationStatus:'official-schedule',releaseTimeVerified:true,
     actual:'—',forecast:'—',releaseState:state,label:state==='awaiting-confirmation'?'Awaiting confirmation · publication':state==='scheduled'?'Scheduled · official':'OVERDUE · unverified',
     forecastVerificationStatus:'provider-unverified'};
   }
   // ForexFactory often labels the euro-area series simply "Unemployment Rate".
   // Match and normalize it to the official Eurostat row instead of adding a
   // duplicate OVERDUE event in LIVE mode. Never fabricate September Actual.
   if(o.ccy==='EUR'&&/^Euro Area Unemployment Rate/.test(o.event)&&rows[matching].releaseState!=='released'){
    const state=officialScheduleState(o,scheduleNow);
    rows[matching]={...rows[matching],date:o.date,sourceDate:o.date,timeZone:'Europe/Skopje',
     event:o.event,importance:o.importance,source:o.source,sourceUrl:o.url,
     verificationStatus:'official-schedule',releaseTimeVerified:false,
     actual:'—',forecast:'—',releaseState:state,
     label:state==='scheduled'?'Scheduled · official':'OVERDUE · unverified',
     forecastVerificationStatus:'provider-unverified'};
   }
   if(o.ccy==='JPY'&&/Press Conference/i.test(o.event)&&rows[matching].releaseState!=='released'){
    rows[matching]={...rows[matching],date:o.date,sourceDate:o.date,timeZone:'Europe/Skopje',
     event:o.event,importance:o.importance,source:o.source,sourceUrl:o.url,
     verificationStatus:'official-schedule',releaseTimeVerified:true};
   }
   const preserveVerified=rows[matching].releaseState==='released'&&['verified-primary','verified-primary-publication','verified-secondary','verified-secondary-publication'].includes(rows[matching].verificationStatus);
   const preserveReleased=rows[matching].releaseState==='released',current=rows[matching];
   const state=preserveReleased?'released':officialScheduleState(o,scheduleNow);
   const label=preserveReleased?(current.label||'RELEASED'):(state==='overdue'?'OVERDUE · publication unverified':state==='awaiting-confirmation'?'Awaiting confirmation · publication':o.timeLabel==='TBA'?'Scheduled · time TBA':o.approximate?'Scheduled · approximate time':'Scheduled · official');
   rows[matching]={...current,
    date:preserveReleased?current.date:o.date,
    sourceDate:preserveReleased?(current.sourceDate||current.date):o.date,
    timeZone:'Europe/Skopje',
    event:preserveReleased?current.event:(o.event||current.event),
    importance:rank[o.importance]>rank[current.importance]?o.importance:current.importance,
    source:preserveVerified?(current.source||o.source):(o.source||current.source),
    sourceUrl:preserveVerified?(current.sourceUrl||o.url):(o.url||current.sourceUrl),
    timeSourceUrl:preserveVerified?(current.timeSourceUrl||o.timeSourceUrl||null):(o.timeSourceUrl||current.timeSourceUrl||null),
    verificationStatus:preserveReleased?current.verificationStatus:(o.scheduleVerificationStatus||'official-schedule'),
    releaseTimeVerified:preserveReleased?current.releaseTimeVerified:(o.releaseTimeVerified??current.releaseTimeVerified),
    releaseState:state,label,lastUpdate:preserveReleased?current.lastUpdate:null,
    time:o.timeLabel||current.time};
   for(const index of matchingIndices.filter(index=>index!==matching).sort((a,b)=>b-a))rows.splice(index,1);

   continue;
  }
  const state=officialScheduleState(o,scheduleNow),upcoming=state==='scheduled';
  rows.push({date:o.date,sourceDate:o.date,timeZone:'Europe/Skopje',time:o.timeLabel||undefined,country:o.ccy,currency:o.ccy,event:o.event,
   importance:o.importance,previous:'—',forecast:'—',actual:'—',label:state==='awaiting-confirmation'?'Awaiting confirmation · publication':upcoming?(o.timeLabel==='TBA'?'Scheduled · time TBA':o.approximate?'Scheduled · approximate time':'Scheduled · official'):'OVERDUE · unverified',
   impact:'Neutral',releaseState:state,source:o.source,sourceUrl:o.url,timeSourceUrl:o.timeSourceUrl||null,
   verificationStatus:o.scheduleVerificationStatus||'official-schedule',releaseTimeVerified:o.releaseTimeVerified??(o.scheduleVerificationStatus?false:(o.approximate?false:((o.ccy==='EUR'&&/Bank Lending Survey/i.test(o.event))||(o.ccy==='USD'&&/Senior Loan Officer Opinion Survey/.test(o.event))?true:null))),lastUpdate:null,forecastVerificationStatus:'provider-unverified'});
 }

 // Destatis' October 2026 preliminary CPI was published on 30 Oct.
 // Primary release: CPI m/m -0.2%; the September comparison was +0.6%.
 // Keep the event as RELEASED even if the current-week provider feed omits history.
 const germanCpiDate='2026-10-30T00:00:00Z';
 const germanCpiSource='Destatis · October 2026 preliminary CPI release (30 Oct) and official correction (17 Nov 2026).';
 const germanCpiUrl='https://www.destatis.de/EN/Press/2026/11/PE26_392_611.html';
 const germanCpiIndex=rows.findIndex(e=>e.currency==='EUR'&&String(e.date||'').slice(0,10)==='2026-10-30'&&
  /^(?:German Prelim(?:inary)? CPI|German Flash CPI)(?: m\/m)?(?: ·.*)?$/i.test(String(e.event||'')));
 const germanCpiRecord={
  ...(germanCpiIndex>=0?rows[germanCpiIndex]:{}),
  date:germanCpiDate,sourceDate:germanCpiDate,timeZone:'Europe/Skopje',time:'TBA',
  country:'EUR',currency:'EUR',event:'German Prelim CPI m/m · Oct 2026',
  importance:'HIGH',actual:'-0.2%',previous:'+0.6%',forecast:'—',
  label:'RELEASED · DESTatis PRIMARY · OCTOBER CPI',
  releaseState:'released',source:germanCpiSource,sourceUrl:germanCpiUrl,
  verificationStatus:'verified-primary',releaseTimeVerified:false,
  actualVerifiedAt:'2026-10-30',lastUpdate:'2026-11-17',
  forecastVerificationStatus:'provider-unverified',
  revisionNote:'The 30 Oct preliminary print was -0.2% m/m (September +0.6%); Destatis corrected the final October CPI to -0.1% m/m on 17 Nov 2026. This event preserves the preliminary print.'
 };
 if(germanCpiIndex>=0)rows[germanCpiIndex]=germanCpiRecord;
 else if(options.includeFullSchedule)rows.push(germanCpiRecord);

 // Nationwide's October HPI was released 30 Oct and later revised in its
 // official November release: October m/m -0.1%, November m/m -0.2%.
 const nationwideDate='2026-10-30T00:00:00Z';
 const nationwideSource='Nationwide House Price Index · November 2026 release published 1 Dec 2026. Publication is verified; numeric index values are withheld pending commercial redistribution permission.';
 const nationwideUrl='https://www.nationwide.co.uk/media/hpi/download/nov-2026';
 const nationwideIndex=rows.findIndex(e=>e.currency==='GBP'&&String(e.date||'').slice(0,10)==='2026-10-30'&&
  /^Nationwide HPI m\/m(?: ·.*)?$/i.test(String(e.event||'')));
 const nationwideRecord={
  ...(nationwideIndex>=0?rows[nationwideIndex]:{}),
  date:nationwideDate,sourceDate:nationwideDate,timeZone:'Europe/Skopje',time:'TBA',
  country:'GBP',currency:'GBP',event:'Nationwide HPI m/m · Oct 2026',
  importance:'MED',actual:'Published',previous:'—',forecast:'—',
  label:'RELEASED · NATIONWIDE PRIMARY · DATA LINK ONLY',
  releaseState:'released',source:nationwideSource,sourceUrl:nationwideUrl,
  verificationStatus:'verified-primary-publication',releaseTimeVerified:false,numericActualVerified:false,
  actualVerifiedAt:null,lastUpdate:'2026-12-01',
  forecastVerificationStatus:'provider-unverified',
  revisionNote:'Publication verified. Numeric index values are not copied into the terminal pending commercial redistribution permission.'
 };
 if(nationwideIndex>=0)rows[nationwideIndex]=nationwideRecord;
 else if(options.includeFullSchedule)rows.push(nationwideRecord);
 const nationwideNovDate='2026-12-01T00:00:00Z';
 if(!rows.some(e=>e.currency==='GBP'&&String(e.date||'').slice(0,10)==='2026-12-01'&&/^Nationwide HPI m\/m · Nov 2026$/i.test(String(e.event||'')))){
  rows.push({
   date:nationwideNovDate,sourceDate:nationwideNovDate,timeZone:'Europe/Skopje',time:'TBA',
   country:'GBP',currency:'GBP',event:'Nationwide HPI m/m · Nov 2026',
   importance:'MED',actual:'Published',previous:'—',forecast:'—',
   label:'RELEASED · NATIONWIDE PRIMARY · DATA LINK ONLY',
   releaseState:'released',source:nationwideSource,
   sourceUrl:nationwideUrl,verificationStatus:'verified-primary-publication',releaseTimeVerified:false,numericActualVerified:false,
   actualVerifiedAt:null,lastUpdate:'2026-12-01',
   forecastVerificationStatus:'provider-unverified'
  });
 }

 // The fallback archive can contain the same release under a different title.
 // Prefer a source-verified overlay over the manually inherited duplicate.
 // Explicit aliases avoid merging genuinely distinct metrics (e.g. CPI y/y vs core CPI).
 const manualDuplicateAliases=[
  ['AUD',/^TD-MI Inflation Gauge m\/m/i,/^MI Inflation Gauge m\/m/i],
  ['EUR',/^Bundesbank President Nagel Speaks$/i,/^Bundesbank President Nagel ·/i],
  ['GBP',/^UK Final Services PMI/i,/^Final Services PMI · Sep \(S&P Global UK\)/i],
  ['USD',/^S&P Global Services PMI · Sep final/i,/^Final Services PMI · Sep \(S&P Global US\)/i],
  ['EUR',/^French Industrial Production m\/m/i,/^France Industrial Output m\/m/i],
  ['CHF',/^Swiss Unemployment Rate · Sep/i,/^Unemployment Rate · Sep \(seasonally adjusted\)/i],
  ['GBP',/^UK Construction PMI · Sep/i,/^Construction PMI · Sep \(S&P Global\)/i],
  ['CAD',/^Canada Trade Balance · Aug/i,/^Trade Balance · Aug \(merchandise, SA\)/i],
  ['USD',/^US Trade Balance · Aug/i,/^Trade Balance · Aug \(goods and services, SA\)/i]
 ];
 const verifiedRows=rows.filter(e=>/^verified-(primary|secondary)$/.test(e.verificationStatus||''));
 const uniqueRows=rows.filter(e=>{
  if(e.verificationStatus!=='manual-archive')return true;
  return !manualDuplicateAliases.some(([currency,legacy,verified])=>
   e.currency===currency&&legacy.test(String(e.event||''))&&
   verifiedRows.some(v=>v.currency===currency&&v.date===e.date&&verified.test(String(v.event||'')))
  );
 });
 // ForexFactory calls the same 28 Oct UK fiscal publication "Autumn Forecast
 // Statement". Once the verified UK Budget/OBR record exists, do not show
 // the alias as a separate overdue release.
 // The ForexFactory "Import Prices q/q" line and the official ABS ITPI publication
 // describe the same September-quarter report. Once the report is publication-verified,
 // suppress the stale alias rather than presenting it as a separate overdue release.
 const absTradePublished=uniqueRows.some(e=>e.currency==='AUD'&&
  String(e.date||'').slice(0,10)==='2026-10-29'&&
  /^International Trade Price Indexes/.test(String(e.event||''))&&
  e.releaseState==='released'&&/^verified-(primary|secondary)/.test(e.verificationStatus||''));
 // Ueda's verified live conference start supersedes the unconfirmed official-schedule
 // alias for the same event/day; do not render two separate press conferences.
 const dedupedRows=uniqueRows.filter(e=>{
  const duplicateUeda=e.currency==='JPY'&&String(e.date||'').slice(0,10)==='2026-10-30'&&/Ueda.*Press Conference/i.test(String(e.event||''))&&e.releaseState!=='released'&&uniqueRows.some(v=>v!==e&&v.currency==='JPY'&&String(v.date||'').slice(0,10)==='2026-10-30'&&/Ueda.*Press Conference/i.test(String(v.event||''))&&v.releaseState==='released'&&/^verified-(primary|secondary)/.test(v.verificationStatus||''));
  const duplicateAbs=absTradePublished&&e.currency==='AUD'&&String(e.date||'').slice(0,10)==='2026-10-29'&&/^(?:Import Prices q\/q|Import Price Index)/i.test(String(e.event||''));
  const duplicateBudget=e.currency==='GBP'&&String(e.date||'').slice(0,10)==='2026-10-28'&&/^Autumn Forecast Statement(?: ·.*)?$/i.test(String(e.event||''))&&uniqueRows.some(v=>v.currency==='GBP'&&String(v.date||'').slice(0,10)==='2026-10-28'&&/^UK Budget Statement & OBR Forecast/.test(String(v.event||''))&&v.releaseState==='released');
  const supersededIsm=e.currency==='USD'&&String(e.date||'').slice(0,10)==='2026-11-04'&&/^ISM Services PMI(?: ·.*)?$/i.test(String(e.event||''))&&e.releaseState!=='released'&&uniqueRows.some(v=>v.currency==='USD'&&String(v.date||'').slice(0,10)==='2026-11-05'&&/^ISM Services PMI(?: ·.*)?$/i.test(String(v.event||''))&&v.releaseState==='released'&&v.verificationStatus==='verified-primary');
  // CBI's public schedule and the verified release overlay can both be present in
  // provider rows under different labels. Once a dated, source-tiered Actual exists,
  // suppress only the matching official-schedule placeholder for that same survey.
  const germanPrimary=uniqueRows.find(v=>v.currency==='EUR'&&String(v.date||'').slice(0,10)==='2026-12-23'&&/^German Import Prices m\/m(?: ·.*)?$/i.test(String(v.event||''))&&v.releaseState==='released'&&v.verificationStatus==='verified-primary');
  const duplicateGermanImport=e.currency==='EUR'&&String(e.date||'').slice(0,10)==='2026-12-23'&&/^German Import Prices m\/m(?: ·.*)?$/i.test(String(e.event||''))&&!!germanPrimary&&e!==germanPrimary;
  const ubsAwaiting=uniqueRows.find(v=>v.currency==='CHF'&&String(v.date||'').slice(0,10)==='2026-12-23'&&/UBS Economic Expectations/i.test(String(v.event||''))&&v.releaseState==='awaiting-confirmation');
  const duplicateUbs=e.currency==='CHF'&&String(e.date||'').slice(0,10)==='2026-12-23'&&/UBS Economic Expectations/i.test(String(e.event||''))&&!!ubsAwaiting&&e!==ubsAwaiting;
   // ForexFactory misdated the December 2026 German preliminary CPI as 28 Dec.
   // Destatis' official weekly preview places the provisional December CPI release
   // on 5 Jan 2027 (during the day); suppress the false 28 Dec alias.
   const falseGermanCpiAlias=e.currency==='EUR'&&String(e.date||'').slice(0,10)==='2026-12-28'&&
    /^(?:German Prelim(?:inary)? CPI|German Flash CPI)(?: m\/m)?(?: ·.*)?$/i.test(String(e.event||''));
  // ForexFactory's "FOMC Meeting Minutes" and the Fed's official
  // "FOMC Minutes · [meeting dates]" row describe the same publication.
  // Prefer a source-verified released row; otherwise keep the official Fed schedule row.
  const sameFomcRelease=v=>v.currency==='USD'&&
   String(v.date||'').slice(0,10)===String(e.date||'').slice(0,10)&&
   String(v.date||'').slice(11,16)===String(e.date||'').slice(11,16)&&
   /^FOMC (?:Meeting )?Minutes(?: ·.*)?$/i.test(String(v.event||''));
  const verifiedFomc=uniqueRows.find(v=>sameFomcRelease(v)&&v.releaseState==='released'&&
   /^verified-(?:primary|secondary|secondary-publication)$/.test(v.verificationStatus||''));
  const officialFomc=uniqueRows.find(v=>sameFomcRelease(v)&&/federalreserve\.gov/i.test(String(v.sourceUrl||'')));
  const preferredFomc=verifiedFomc||officialFomc;
  const duplicateFomcMinutes=!!preferredFomc&&sameFomcRelease(e)&&e!==preferredFomc;
  // ForexFactory's generic "BOJ Summary of Opinions" alias and the Bank of Japan's
  // meeting-specific official schedule row describe the same publication.
  // Prefer a source-verified released row; otherwise keep the official BoJ row.
  const sameBojOpinions=v=>v.currency==='JPY'&&
   String(v.date||'').slice(0,10)===String(e.date||'').slice(0,10)&&
   String(v.date||'').slice(11,16)===String(e.date||'').slice(11,16)&&
   /Summary of Opinions/i.test(String(v.event||''));
  const verifiedBojOpinions=uniqueRows.find(v=>sameBojOpinions(v)&&v.releaseState==='released'&&
   /^verified-(?:primary|secondary|secondary-publication)$/.test(v.verificationStatus||''));
  const officialBojOpinions=uniqueRows.find(v=>sameBojOpinions(v)&&/boj\.or\.jp/i.test(String(v.sourceUrl||'')));
  const preferredBojOpinions=verifiedBojOpinions||officialBojOpinions;
  const duplicateBojOpinions=!!preferredBojOpinions&&sameBojOpinions(e)&&e!==preferredBojOpinions;
  const cbiDay=String(e.date||'').slice(0,10);
  const duplicateCbiPlaceholder=e.currency==='GBP'&&e.releaseState!=='released'&&
   e.verificationStatus==='official-schedule'&&e.actual==='—'&&/CBI/i.test(String(e.event||''))&&
   (cbiDay==='2026-12-18'||cbiDay==='2026-12-21')&&
   uniqueRows.some(v=>v!==e&&v.currency==='GBP'&&String(v.date||'').slice(0,10)===cbiDay&&
    v.releaseState==='released'&&/^verified-(primary|secondary)$/.test(v.verificationStatus||'')&&
    /CBI/i.test(String(v.event||''))&&
    ((cbiDay==='2026-12-18'&&/Industrial Trends/i.test(String(e.event||''))&&/Industrial Trends/i.test(String(v.event||'')))||
     (cbiDay==='2026-12-21'&&/Distributive Trades/i.test(String(e.event||''))&&/Distributive Trades/i.test(String(v.event||'')))));
  const duplicateVerifiedPublication=e.releaseState!=='released'&&uniqueRows.some(v=>
   v!==e&&v.currency===e.currency&&String(v.date||'').slice(0,10)===String(e.date||'').slice(0,10)&&
   String(v.event||'')===String(e.event||'')&&v.releaseState==='released'&&
   v.verificationStatus==='verified-primary-publication');
  return !(duplicateUeda||duplicateAbs||duplicateBudget||supersededIsm||duplicateCbiPlaceholder||duplicateGermanImport||duplicateUbs||falseGermanCpiAlias||duplicateFomcMinutes||duplicateBojOpinions||duplicateVerifiedPublication);
});
dedupedRows.sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 const verificationStamps=[...VERIFIED.map(entry=>entry.verifiedAt||VERIFIED_AT),...dedupedRows.map(entry=>entry.verifiedAt).filter(Boolean)].map(value=>Date.parse(value)).filter(Number.isFinite);
 const releaseOverlayVerifiedAt=verificationStamps.length?new Date(Math.max(...verificationStamps)).toISOString():VERIFIED_AT;
 return {...payload,events:dedupedRows,
  overdue:dedupedRows.filter(e=>e.releaseState==='overdue').length,
  checking:dedupedRows.filter(e=>e.releaseState==='checking').length,
  provider:(payload.provider||'Calendar')+' + official release overlays verified through 28 Dec 2026',
  releaseOverlayVerifiedAt};
}
export default async function handler(req,res){
 const {default:legacyHandler}=await import('../lib/calendar-legacy.mjs');
 const proxy={
  setHeader:(...args)=>res.setHeader(...args),
  status(code){res.status(code);return this;},
  json(payload){return res.json(applyVerifiedReleaseOverlay(payload,{includeFullSchedule:true}));}
 };
 return legacyHandler(req,proxy);
}
