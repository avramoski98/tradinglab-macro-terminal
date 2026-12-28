const TARGET_TZ='Europe/Skopje';
const USDA_SCHEDULE_URL='https://www.nass.usda.gov/Publications/Calendar/reports_by_date.php?month=12&view=c&year=2026';
const USDA_ERS_SCHEDULE_URL='https://usda.azureedge.us/about-usda/reports-and-data/agency-reports';
const FF_THIS_WEEK='https://nfs.faireconomy.media/ff_calendar_thisweek.json';
const FF_NEXT_WEEK='https://nfs.faireconomy.media/ff_calendar_nextweek.json';
function commodityFeedMode(thisWeekOk,nextWeekOk){const count=Number(Boolean(thisWeekOk))+Number(Boolean(nextWeekOk));return count===2?'live':count===1?'partial-live':'schedule-fallback';}

const USDA_EVENTS=[
  ['2026-09-11','18:00','WASDE','AGRI','HIGH','USDA','Wheat · Corn · Soybeans · Cotton','Multi-metric report'],
  ['2026-09-11','18:00','Crop Production','AGRI','HIGH','USDA NASS','Corn · Soybeans · Cotton · Wheat','Multi-metric report'],
  ['2026-09-11','18:00','Cotton Ginnings','COTTON','MED','USDA NASS','Cotton','Multi-metric report'],
  ['2026-09-14','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-09-21','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-09-28','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-09-18','21:00','Hop Stocks','SOFTS','LOW','USDA NASS','Hops','Stocks report'],
  ['2026-09-22','18:00','Cotton Ginnings','COTTON','MED','USDA NASS','Cotton','Multi-metric report'],
  ['2026-09-24','21:00','Hogs and Pigs','LIVESTOCK','HIGH','USDA NASS','Lean Hogs','Inventory report'],
  ['2026-09-30','18:00','Grain Stocks','GRAINS','HIGH','USDA NASS','Corn · Wheat · Soybeans','Stocks by crop'],
  ['2026-09-30','18:00','Small Grains Summary','GRAINS','HIGH','USDA NASS','Wheat · Oats · Barley','Production report'],
  ['2026-10-01','21:00','Cotton System','COTTON','MED','USDA NASS','Cotton','Monthly report'],
  ['2026-10-01','21:00','Fats & Oils','OILS','MED','USDA NASS','Soybean Oil · Vegetable Oils','Monthly report'],
  ['2026-10-01','21:00','Grain Crushings','GRAINS','MED','USDA NASS','Corn · Ethanol · Feed','Monthly report'],
  ['2026-10-01','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-10-02','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-10-05','21:00','Dairy Products','DAIRY','MED','USDA NASS','Dairy','Monthly report'],
  ['2026-10-07','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-10-08','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-10-09','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-10-13','21:00','Turkey Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Monthly report'],
  ['2026-10-14','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-10-15','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-10-16','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-10-20','21:00','Chickens and Eggs','LIVESTOCK','LOW','USDA NASS','Eggs · Poultry','Monthly report'],
  ['2026-10-21','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-10-22','18:00','Rice Stocks','GRAINS','HIGH','USDA NASS','Rice','Stocks report'],
  ['2026-10-22','21:00','Livestock Slaughter','LIVESTOCK','MED','USDA NASS','Cattle · Hogs · Sheep','Slaughter report'],
  ['2026-10-22','21:00','Milk Production','DAIRY','HIGH','USDA NASS','Milk · Dairy','Monthly report'],
  ['2026-10-22','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-10-23','21:00','Cattle on Feed','LIVESTOCK','HIGH','USDA NASS','Live Cattle','Inventory report'],
  ['2026-10-23','21:00','Cold Storage','MEAT','HIGH','USDA NASS','Beef · Pork · Poultry','Cold storage report'],
  ['2026-10-23','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-10-23','21:00','Poultry Slaughter','LIVESTOCK','MED','USDA NASS','Poultry','Slaughter report'],
  ['2026-10-27','20:00','Peanut Stocks and Processing','SOFTS','MED','USDA NASS','Peanuts','Monthly report'],
  ['2026-10-28','20:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-10-29','20:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-10-30','17:00','Organics','AGRI','MED','USDA NASS','Organic Agriculture','Annual report'],
  ['2026-10-30','20:00','Agricultural Prices','AGRI','MED','USDA NASS','Farm Prices · Livestock · Crops','Monthly price report'],
  ['2026-10-30','20:00','Egg Products','LIVESTOCK','LOW','USDA NASS','Eggs','Monthly report'],
  ['2026-10-30','20:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-10-05','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-10-09','18:00','WASDE','AGRI','HIGH','USDA','Wheat · Corn · Soybeans · Cotton','Multi-metric report'],
  ['2026-10-09','18:00','Crop Production','AGRI','HIGH','USDA NASS','Corn · Soybeans · Cotton · Wheat','Multi-metric report'],
  ['2026-10-09','18:00','Cotton Ginnings','COTTON','MED','USDA NASS','Cotton','Multi-metric report'],
  ['2026-10-13','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-10-19','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-10-22','18:00','Cotton Ginnings','COTTON','MED','USDA NASS','Cotton','Multi-metric report'],
  ['2026-10-26','21:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-11-02','21:00','Cotton System','COTTON','MED','USDA NASS','Cotton','Monthly report'],
  ['2026-11-02','21:00','Fats & Oils','OILS','MED','USDA NASS','Soybean Oil · Vegetable Oils','Monthly report'],
  ['2026-11-02','21:00','Flour Milling','GRAINS','MED','USDA NASS','Wheat · Flour','Quarterly report'],
  ['2026-11-02','21:00','Grain Crushings','GRAINS','MED','USDA NASS','Corn · Ethanol · Feed','Monthly report'],
  ['2026-11-04','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-11-05','21:00','Dairy Products','DAIRY','MED','USDA NASS','Dairy','Monthly report'],
  ['2026-11-05','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-11-06','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-11-12','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-11-12','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-11-13','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-11-13','21:00','Turkey Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Monthly report'],
  ['2026-11-16','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-11-18','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-11-19','21:00','Livestock Slaughter','LIVESTOCK','MED','USDA NASS','Cattle · Hogs · Sheep','Slaughter report'],
  ['2026-11-19','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-11-20','21:00','Cattle on Feed','LIVESTOCK','HIGH','USDA NASS','Live Cattle','Inventory report'],
  ['2026-11-20','21:00','Milk Production','DAIRY','HIGH','USDA NASS','Milk · Dairy','Monthly report'],
  ['2026-11-20','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-11-23','21:00','Chickens and Eggs','LIVESTOCK','LOW','USDA NASS','Eggs · Poultry','Monthly report'],
  ['2026-11-23','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-11-24','21:00','Cold Storage','MEAT','HIGH','USDA NASS','Beef · Pork · Poultry','Cold storage report'],
  ['2026-11-25','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-11-25','21:00','Peanut Stocks and Processing','SOFTS','MED','USDA NASS','Peanuts','Monthly report'],
  ['2026-11-25','21:00','Poultry Slaughter','LIVESTOCK','MED','USDA NASS','Poultry','Slaughter report'],
  ['2026-11-27','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-11-27','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-11-30','21:00','Agricultural Prices','AGRI','MED','USDA NASS','Farm Prices · Livestock · Crops','Monthly price report'],
  ['2026-11-30','21:00','Egg Products','LIVESTOCK','LOW','USDA NASS','Eggs','Monthly report'],
  ['2026-11-30','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-11-02','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-11-09','22:00','Crop Progress','AGRI','MED','USDA NASS','Corn · Soybeans · Cotton · Wheat','Weekly progress/condition'],
  ['2026-11-10','18:00','WASDE','AGRI','HIGH','USDA','Wheat · Corn · Soybeans · Cotton','Multi-metric report'],
  ['2026-11-10','18:00','Crop Production','AGRI','HIGH','USDA NASS','Corn · Soybeans · Cotton · Wheat','Multi-metric report'],
  ['2026-11-10','18:00','Cotton Ginnings','COTTON','MED','USDA NASS','Cotton','Multi-metric report'],
  ['2026-11-23','18:00','Cotton Ginnings','COTTON','MED','USDA NASS','Cotton','Multi-metric report'],
  ['2026-12-10','18:00','WASDE','AGRI','HIGH','USDA','Wheat · Corn · Soybeans · Cotton','Multi-metric report'],
  ['2026-12-10','18:00','Crop Production','AGRI','HIGH','USDA NASS','Corn · Soybeans · Cotton · Wheat','Multi-metric report'],
  ['2026-12-10','18:00','Cotton Ginnings','COTTON','MED','USDA NASS','Cotton','Multi-metric report'],
  ['2026-12-01','21:00','Cotton System','COTTON','MED','USDA NASS','Cotton','Monthly report'],
  ['2026-12-01','21:00','Fats & Oils','OILS','MED','USDA NASS','Soybean Oil · Vegetable Oils','Monthly report'],
  ['2026-12-01','21:00','Grain Crushings','GRAINS','MED','USDA NASS','Corn · Ethanol · Feed','Monthly report'],
  ['2026-12-02','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-12-03','21:00','Dairy Products','DAIRY','MED','USDA NASS','Dairy','Monthly report'],
  ['2026-12-03','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-12-04','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-12-08','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-12-10','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-12-11','21:00','Cost of Pollination','AGRI','MED','USDA NASS','Pollination · Honey Bees','Annual report'],
  ['2026-12-11','21:00','North American Potatoes','AGRI','MED','USDA NASS','Potatoes','Monthly report'],
  ['2026-12-11','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-12-14','21:00','Turkey Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Monthly report'],
  ['2026-12-15','21:00','Local Food Marketing Practices Survey','AGRI','LOW','USDA NASS','Local Food · Agriculture','Survey report'],
  ['2026-12-16','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-12-17','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-12-18','21:00','Cattle on Feed','LIVESTOCK','HIGH','USDA NASS','Live Cattle','Inventory report'],
  ['2026-12-18','21:00','County Estimates Barley, Oats, Winter Wheat, Durum Wheat, Spring Wheat','GRAINS','MED','USDA NASS','Barley · Oats · Wheat','County estimates'],
  ['2026-12-18','21:00','National Hop Report','SOFTS','MED','USDA NASS','Hops','Annual report'],
  ['2026-12-18','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-12-18','21:00','Potato Stocks','AGRI','MED','USDA NASS','Potatoes','Stocks report'],
  ['2026-12-21','21:00','Chickens and Eggs','LIVESTOCK','LOW','USDA NASS','Eggs · Poultry','Monthly report'],
  ['2026-12-22','18:00','Cotton Ginnings','COTTON','MED','USDA NASS','Cotton','Multi-metric report'],
  // USDA Agency Reports calendar: ERS data updates at 2:00 PM ET (20:00 CET) on 22 Dec.
  ['2026-12-22','20:00','Fruit and Tree Nuts Data','FOOD','MED','USDA ERS','Fruit · Tree Nuts','ERS data update'],
  ['2026-12-22','20:00','Vegetables and Pulses Data','FOOD','MED','USDA ERS','Vegetables · Pulses','ERS data update'],
  // USDA Agency Reports lists Food Price Outlook at 11:00 AM ET (17:00 CET) on 23 Dec; ERS confirms the update date.
  ['2026-12-23','17:00','Food Price Outlook','FOOD','MED','USDA ERS','Food Prices · Inflation','Monthly outlook'],

  ['2026-12-22','21:00','Milk Production','DAIRY','HIGH','USDA NASS','Milk · Dairy','Monthly report'],
  ['2026-12-23','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-12-23','21:00','Cold Storage','MEAT','HIGH','USDA NASS','Beef · Pork · Poultry','Cold storage report'],
  ['2026-12-23','21:00','Hogs and Pigs','LIVESTOCK','HIGH','USDA NASS','Lean Hogs','Inventory report'],
  ['2026-12-23','21:00','Poultry Slaughter','LIVESTOCK','MED','USDA NASS','Poultry','Slaughter report'],
  // NASS's 16 Dec reschedule notice moved Slaughter Weekly (Quick Stats database) from 24 Dec to 23 Dec at 3:00 p.m. ET. Missouri Agricultural Market News confirms Slaughter Weekly was released at that time. Keep one 23 Dec event, secondary-verified, with no numeric Actual.
  ['2026-12-23','21:00','Livestock Slaughter','LIVESTOCK','MED','USDA NASS','Cattle · Hogs · Sheep','Slaughter report'],
  ['2026-12-23','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Price report'],
  ['2026-12-23','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report'],
  ['2026-12-28','21:00','Peanut Stocks and Processing','SOFTS','MED','USDA NASS','Peanuts','Monthly report'],
  ['2026-12-30','21:00','Agricultural Prices','AGRI','MED','USDA NASS','Farm Prices · Livestock · Crops','Monthly price report'],
  ['2026-12-30','21:00','Broiler Hatchery','LIVESTOCK','LOW','USDA NASS','Poultry','Weekly report'],
  ['2026-12-30','21:00','Egg Products','LIVESTOCK','LOW','USDA NASS','Eggs','Monthly report'],
  ['2026-12-31','21:00','Peanut Prices','SOFTS','LOW','USDA NASS','Peanuts','Weekly price report'],
  ['2026-12-31','21:00','Slaughter Weekly','LIVESTOCK','LOW','USDA NASS','Cattle · Hogs','Weekly report']
];


/* Official USDA publication links. A report being published does not mean
 * there is one numeric Actual for its multi-metric statistics. */
const OFFICIAL_REPORTS={
 // 23 DEC 2026 · Six NASS releases have primary ESMIS publication evidence; Slaughter Weekly is secondary-confirmed after NASS's reschedule notice moved the Quick Stats update from 24 Dec to 23 Dec at 3:00 p.m. ET.
 // Publication-only confirmations; these multi-metric reports do not have one numeric Actual.
 '2026-12-23|Broiler Hatchery':'https://esmis.nal.usda.gov/publication/broiler-hatchery/2026-12-23',
 '2026-12-23|Cold Storage':'https://esmis.nal.usda.gov/publication/cold-storage/2026-12-23',
 '2026-12-23|Hogs and Pigs':'https://esmis.nal.usda.gov/publication/hogs-and-pigs/2026-12-23',
 '2026-12-23|Poultry Slaughter':'https://esmis.nal.usda.gov/publication/poultry-slaughter/2026-12-23',
 '2026-12-23|Livestock Slaughter':'https://esmis.nal.usda.gov/sites/default/release-files/796207/lstk1226.pdf',
 '2026-12-23|Peanut Prices':'https://esmis.nal.usda.gov/sites/default/release-files/796208/pnpr5226.pdf',
 // 28 DEC 2026 · NASS ESMIS confirms the official Peanut Stocks and Processing TXT was published on 28 Dec.
 '2026-12-28|Peanut Stocks and Processing':'https://esmis.nal.usda.gov/sites/default/release-files/796210/pnst1226.txt',
  '2026-12-21|Chickens and Eggs':'https://esmis.nal.usda.gov/sites/default/release-files/796199/ckeg1226.txt',
 // 22 DEC 2026 · COTTON GINNINGS · OFFICIAL NASS PDF/TXT RELEASE VERIFIED IN ESMIS.
 '2026-12-22|Cotton Ginnings':'https://esmis.nal.usda.gov/sites/default/release-files/796201/ctgn5126.txt',
 // Both official ERS data pages and their downloadable files now show Updated/Last Updated 12/22/2026; next update 1/20/2027.
 '2026-12-22|Fruit and Tree Nuts Data':'https://www.ers.usda.gov/data-products/fruit-and-tree-nuts-data/trade-and-prices-by-category-and-commodity',
 '2026-12-22|Vegetables and Pulses Data':'https://www.ers.usda.gov/data-products/vegetables-and-pulses-data/trade-and-prices-by-category-and-commodity',
 // 23 DEC 2026 · ERS Food Price Outlook page and CPI/PPI forecast files show Updated/Last Updated 12/23/2026.
 '2026-12-23|Food Price Outlook':'https://www.ers.usda.gov/data-products/food-price-outlook',
 // NASS ESMIS Latest Release links to the official 22 Dec 2026 PDF.
 '2026-12-22|Milk Production':'https://esmis.nal.usda.gov/sites/default/release-files/796202/mkpr1226.pdf',
 '2026-09-11|WASDE':'https://www.usda.gov/about-usda/general-information/staff-offices/office-chief-economist/commodity-markets/wasde-report',
 '2026-09-11|Crop Production':'https://www.nass.usda.gov/Newsroom/Executive_Briefings/index.php',
 '2026-09-11|Cotton Ginnings':'https://esmis.nal.usda.gov/publication/cotton-ginnings',
 '2026-09-14|Crop Progress':'https://esmis.nal.usda.gov/publication/crop-progress',
 '2026-09-18|Hop Stocks':'https://esmis.nal.usda.gov/publication/hop-stocks/2026-09-18',
 '2026-09-21|Crop Progress':'https://esmis.nal.usda.gov/publication/crop-progress',
 '2026-09-22|Cotton Ginnings':'https://esmis.nal.usda.gov/publication/cotton-ginnings',
 '2026-09-24|Hogs and Pigs':'https://www.nass.usda.gov/Newsroom/Executive_Briefings/index.php',
 '2026-09-28|Crop Progress':'https://esmis.nal.usda.gov/publication/crop-progress',
 '2026-09-30|Grain Stocks':'https://esmis.nal.usda.gov/publication/grain-stocks/2026-09-30',
 '2026-09-30|Small Grains Summary':'https://www.nass.usda.gov/Newsroom/Executive_Briefings/index.php',
 '2026-10-05|Crop Progress':'https://esmis.nal.usda.gov/publication/crop-progress/2026-10-05',
 '2026-10-09|WASDE':'https://www.usda.gov/about-usda/general-information/staff-offices/office-chief-economist/commodity-markets/wasde-report',
 '2026-10-09|Crop Production':'https://esmis.nal.usda.gov/publication/crop-production/2026-10-09',
 '2026-10-09|Cotton Ginnings':'https://esmis.nal.usda.gov/publication/cotton-ginnings/2026-10-09',
 '2026-10-13|Crop Progress':'https://esmis.nal.usda.gov/publication/crop-progress/2026-10-13',
 '2026-10-19|Crop Progress':'https://esmis.nal.usda.gov/publication/crop-progress/2026-10-19',
 '2026-10-22|Cotton Ginnings':'https://esmis.nal.usda.gov/publication/cotton-ginnings',
 '2026-10-26|Crop Progress':'https://esmis.nal.usda.gov/sites/default/release-files/796124/prog4326.txt',
 '2026-11-02|Crop Progress':'https://esmis.nal.usda.gov/sites/default/release-files/796135/prog4426.txt',
 '2026-11-09|Crop Progress':'https://esmis.nal.usda.gov/publication/crop-progress',
 '2026-11-10|WASDE':'https://www.usda.gov/about-usda/general-information/staff-offices/office-chief-economist/commodity-markets/wasde-report',
 '2026-11-10|Crop Production':'https://esmis.nal.usda.gov/publication/crop-production',
 '2026-11-10|Cotton Ginnings':'https://esmis.nal.usda.gov/publication/cotton-ginnings',
 '2026-11-23|Cotton Ginnings':'https://esmis.nal.usda.gov/publication/cotton-ginnings',
 '2026-12-10|WASDE':'https://www.usda.gov/about-usda/general-information/staff-offices/office-chief-economist/commodity-markets/wasde-report',
 '2026-12-10|Crop Production':'https://esmis.nal.usda.gov/publication/crop-production',
 '2026-12-10|Cotton Ginnings':'https://esmis.nal.usda.gov/publication/cotton-ginnings',
 '2026-12-01|Cotton System':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6660',
 '2026-12-01|Fats & Oils':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6661',
 '2026-12-01|Grain Crushings':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6662',
 '2026-12-02|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6663',
 '2026-12-03|Dairy Products':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6664',
 '2026-12-03|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6665',
 '2026-12-04|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6666',
 '2026-12-08|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6667',
 '2026-12-10|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6670',
 '2026-12-11|Cost of Pollination':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6671',
 '2026-12-11|North American Potatoes':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6672',
 '2026-12-11|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6673',
 '2026-12-14|Turkey Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6674',
 '2026-12-15|Local Food Marketing Practices Survey':'https://www.nass.usda.gov/data-and-statistics/calendar/release/12612',
 '2026-12-16|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6675',
 '2026-12-17|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6676',
 '2026-12-18|Cattle on Feed':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6677',
 '2026-12-18|County Estimates Barley, Oats, Winter Wheat, Durum Wheat, Spring Wheat':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6678',
 '2026-12-18|National Hop Report':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6679',
 '2026-12-18|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6680',
 '2026-12-18|Potato Stocks':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6681',
 '2026-10-01|Cotton System':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6586',
 '2026-10-01|Fats & Oils':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6587',
 '2026-10-01|Grain Crushings':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6588',
 '2026-10-01|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6589',
 '2026-10-02|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6590',
 '2026-10-05|Dairy Products':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6591',
 '2026-10-07|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6593',
 '2026-10-08|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6594',
 '2026-10-09|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6597',
 '2026-10-13|Turkey Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6599',
 '2026-10-14|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6601',
 '2026-10-15|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6602',
 '2026-10-16|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6603',
 '2026-10-20|Chickens and Eggs':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6605',
 '2026-10-21|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6606',
 '2026-10-22|Rice Stocks':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6608',
 '2026-10-22|Livestock Slaughter':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6609',
 '2026-10-22|Milk Production':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6610',
 '2026-10-22|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6611',
 '2026-10-23|Cattle on Feed':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6612',
 '2026-10-23|Cold Storage':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6613',
 '2026-10-23|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6614',
 '2026-10-23|Poultry Slaughter':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6615',
 '2026-10-27|Peanut Stocks and Processing':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6617',
 '2026-10-28|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6618',
 '2026-10-29|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6619',
 '2026-10-30|Organics':'https://www.nass.usda.gov/data-and-statistics/calendar/release/12119',
 '2026-10-30|Agricultural Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6620',
 '2026-10-30|Egg Products':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6621',
 '2026-10-30|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6622',
 '2026-11-02|Cotton System':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6623',
 '2026-11-02|Fats & Oils':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6624',
 '2026-11-02|Flour Milling':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6625',
 '2026-11-02|Grain Crushings':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6626',
 '2026-11-04|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6628',
 '2026-11-05|Dairy Products':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6629',
 '2026-11-05|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6630',
 '2026-11-06|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6631',
 '2026-11-12|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6636',
 '2026-11-12|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6637',
 '2026-11-13|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6638',
 '2026-11-13|Turkey Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6639',
 '2026-11-16|Crop Progress':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6640',
 '2026-11-18|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6641',
 '2026-11-19|Livestock Slaughter':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6642',
 '2026-11-19|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6643',
 '2026-11-20|Cattle on Feed':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6644',
 '2026-11-20|Milk Production':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6645',
 '2026-11-20|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6646',
 '2026-11-23|Chickens and Eggs':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6648',
 '2026-11-23|Crop Progress':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6649',
 '2026-11-24|Cold Storage':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6650',
 '2026-11-25|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6651',
 '2026-11-25|Peanut Stocks and Processing':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6652',
 '2026-11-25|Poultry Slaughter':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6653',
 '2026-11-27|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6655',
 '2026-11-27|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6656',
 '2026-11-30|Agricultural Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6657',
 '2026-11-30|Egg Products':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6658',
 '2026-11-30|Crop Progress':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6659',
 // 21 DEC 2026 · CHICKENS AND EGGS official NASS TXT publication confirmed in ESMIS.
};
/* Missouri Agricultural Market News lists Slaughter Weekly as released at 3:00 p.m. ET on 23 Dec. This confirms publication secondarily; it is not a numeric NASS Actual. */
const USDA_SECONDARY_REPORTS={
 '2026-12-23|Slaughter Weekly':'https://agmarketnews.mo.gov/news'
};

const USDA_SCHEDULE_REPORTS={
 '2026-12-23|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6685',
 '2026-12-23|Cold Storage':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6686',
 '2026-12-23|Hogs and Pigs':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6687',
 '2026-12-23|Poultry Slaughter':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6688',
 '2026-12-28|Peanut Stocks and Processing':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6693',
 '2026-12-30|Agricultural Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6694',
 '2026-12-30|Broiler Hatchery':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6695',
 '2026-12-30|Egg Products':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6696',
 '2026-12-31|Peanut Prices':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6697',
 '2026-12-31|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6698',
 '2026-12-22|Fruit and Tree Nuts Data':'https://www.ers.usda.gov/data-products/fruit-and-tree-nuts-data/trade-and-prices-by-category-and-commodity',
 '2026-12-22|Vegetables and Pulses Data':'https://www.ers.usda.gov/data-products/vegetables-and-pulses-data/trade-and-prices-by-category-and-commodity',
 '2026-12-22|Milk Production':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6684',
 '2026-12-23|Peanut Prices':'https://esmis.nal.usda.gov/publication/peanut-prices',
 '2026-12-23|Slaughter Weekly':'https://www.nass.usda.gov/data-and-statistics/calendar/release/6691',
 '2026-12-24|Slaughter Weekly (Quick Stats database)':'https://www.nass.usda.gov/Publications/Calendar/reports_by_date.php?month=12&view=l&year=2026'
};
// NASS/ESMIS publication records confirm Livestock Slaughter and Peanut Prices on 23 Dec; Missouri Agricultural Market News independently confirms Slaughter Weekly.
const USDA_CONFLICTING_SCHEDULES={
 '2026-12-24|Slaughter Weekly (Quick Stats database)':'https://ebs.publicnow.com/view/2ADB0B87F49CAFAC6D2AB8B8EF4F3494419C59CE'
};

function num(v){if(v==null)return NaN;return Number(String(v).replace(/,/g,'').replace(/[^0-9+-.]/g,''));}
function surprise(event,actual,forecast){const a=num(actual),f=num(forecast);if(!Number.isFinite(a)||!Number.isFinite(f))return'—';if(a===f)return'IN LINE';const lower=/crude oil inventories|natural gas storage|gasoline inventories/i.test(event);return lower?(a<f?'BULLISH':'BEARISH'):(a>f?'BEAT':'MISS');}
function iso(date,time){const [y,m,day]=date.split('-').map(Number);const lastSunday=mo=>{const d=new Date(Date.UTC(y,mo+1,0));return d.getUTCDate()-d.getUTCDay()};const dst=(m>3&&m<10)||(m===3&&day>=lastSunday(2))||(m===10&&day<lastSunday(9));return `${date}T${time}:00${dst?'+02:00':'+01:00'}`;}
function usdaRows(){
 const now=Date.now();
 return USDA_EVENTS.map(([date,time,event,category,importance,source,markets,format])=>{
  const releaseDate=time==='TBA'?`${date}T00:00:00+01:00`:iso(date,time),past=time!=='TBA'&&now>=new Date(releaseDate).getTime();
  const officialReportUrl=OFFICIAL_REPORTS[date+'|'+event],secondaryReportUrl=USDA_SECONDARY_REPORTS[date+'|'+event],scheduleReportUrl=USDA_SCHEDULE_REPORTS[date+'|'+event],conflictingScheduleUrl=USDA_CONFLICTING_SCHEDULES[date+'|'+event]||null,published=Boolean(officialReportUrl||secondaryReportUrl),scheduleUrl=source==='USDA ERS'?USDA_ERS_SCHEDULE_URL:USDA_SCHEDULE_URL,sourceUrl=event==='Food Price Outlook'?scheduleUrl:(officialReportUrl||secondaryReportUrl||scheduleReportUrl||scheduleUrl),verificationStatus=officialReportUrl?'verified-primary':secondaryReportUrl?'verified-secondary':past?'unverified':'official-schedule';
  return {date:releaseDate,timeZone:TARGET_TZ,country:'COM',currency:'COM',event,category,markets,importance,source,
   sourceUrl:sourceUrl||null,publicationEvidenceUrl:officialReportUrl||secondaryReportUrl||null,conflictingScheduleUrl,verificationStatus,
   lastUpdate:published?date:null,previous:'—',forecast:format,actual:'—',
   label:officialReportUrl?'PUBLISHED':secondaryReportUrl?'PUBLISHED · SECONDARY CONFIRMATION':past?'AWAITING CONFIRMATION':'PENDING',
   releaseState:published?'released':past?'awaiting-confirmation':'scheduled',releaseTimeVerified:time!=='TBA',impact:'Report-driven',
    note:event==='Slaughter Weekly'&&date==='2026-12-23'?'NASS 16 Dec reschedule notice moved the Slaughter Weekly Quick Stats update from 24 Dec to 23 Dec 2026 at 3:00 p.m. ET; Missouri Agricultural Market News confirms Slaughter Weekly was released at that time. Publication is verified secondarily; no single numeric Actual is asserted. Reschedule notice: https://ebs.publicnow.com/view/2ADB0B87F49CAFAC6D2AB8B8EF4F3494419C59CE.':source==='USDA ERS'&&event==='Food Price Outlook'?'USDA ERS Food Price Outlook page and CPI/PPI forecast files show Updated/Last Updated 12/23/2026 and Next Update 1/25/2027. Publication verified; no single numeric Actual is asserted.':source==='USDA ERS'&&['Fruit and Tree Nuts Data','Vegetables and Pulses Data'].includes(event)?(published?'Official ERS data page and downloadable CSVs show Updated/Last Updated 12/22/2026 and Next Update 1/20/2027. Publication verified; no single numeric Actual is asserted.':'Official ERS data page still shows Last Updated 11/17/2026 and Next Update 12/22/2026. No 22 Dec file update is visible; keep OVERDUE and do not infer an Actual.'):published?(event==='Livestock Slaughter'&&date==='2026-12-23'?'Official ESMIS PDF and the current NASS release calendar confirm publication on 23 Dec 2026. Publication verified; no single numeric Actual is asserted.':event==='Peanut Prices'&&date==='2026-12-23'?'Official ESMIS PDF and the current NASS release calendar confirm publication on 23 Dec 2026. Publication verified; no single numeric Actual is asserted.':event==='Chickens and Eggs'&&date==='2026-12-21'?'Official USDA NASS report released 21 Dec 2026: November egg production 9.3786 billion (+7% y/y), average layers 391.346 million (+6%), and total layers on 1 Dec 389.867 million (+5%). Multi-metric report; no single numeric Actual.':'Official USDA publication verified. Multi-metric report; no single numeric Actual.'):'USDA multi-metric report; a past scheduled time alone does not verify publication.'};
 });
}
async function ff(url){try{const r=await fetch(url,{headers:{Accept:'application/json','User-Agent':'TradingLabMacroTerminal/5.1'},cache:'no-store'});if(!r.ok)return{ok:false,status:'unavailable',items:[]};const j=await r.json();if(!Array.isArray(j))return{ok:false,status:'invalid',items:[]};return j.length?{ok:true,status:'ok',items:j}:{ok:false,status:'empty',items:[]}}catch(e){return{ok:false,status:'unavailable',items:[]}}}
function energyRows(raw){return raw.filter(x=>/crude oil inventories|natural gas storage|gasoline inventories|distillate inventories/i.test(String(x.title||x.event||''))).map(x=>{const event=x.title||x.event||'';const actual=x.actual??'—',forecast=x.forecast??'—';return {date:x.date,country:'COM',currency:'COM',event:`EIA · ${event}`,category:/natural gas/i.test(event)?'ENERGY · GAS':'ENERGY · OIL',markets:/natural gas/i.test(event)?'Natural Gas':'WTI · Brent · Products',importance:/crude oil inventories|natural gas storage/i.test(event)?'HIGH':'MED',source:'ForexFactory / EIA',previous:x.previous??'—',forecast,actual,label:actual&&actual!=='—'?surprise(event,actual,forecast):(Date.parse(x.date)<Date.now()?'OVERDUE':'PENDING'),releaseState:actual&&actual!=='—'?'released':(Date.parse(x.date)<Date.now()?'overdue':'scheduled'),impact:'Inventory surprise',note:'Energy inventories support classic Previous / Forecast / Actual because the release has a single headline change.'};});}

const VERIFIED_EIA=[
 {date:'2026-10-29T15:30:00+01:00',event:'Natural Gas Storage',actual:'+80B',forecast:'—',previous:'+77B',category:'ENERGY · GAS',markets:'Natural Gas',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-10-29T14:30:00Z',note:'Official EIA release 29 Oct 2026 10:30 EDT for week ending 23 Oct: +80 Bcf injection; Lower 48 working gas 3,724 Bcf vs 3,644 Bcf prior week, 38 Bcf above five-year average, 147 Bcf below year-ago. Market consensus not independently verified.'},
 {date:'2026-10-28T15:30:00+01:00',event:'Crude Oil Inventories',actual:'-1.892M',forecast:'—',previous:'-3.060M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',sourceUrl:'https://ir.eia.gov/wpsr/psw00.json',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-10-28T14:30:00Z',note:'Official EIA WPSR JSON: commercial crude stocks 410.625M barrels for week ended 23 Oct versus 412.517M for 16 Oct = -1.892M. Prior week -3.060M. Forecast omitted because primary market consensus was not independently verified.'},
 {date:'2026-10-21T16:30:00+02:00',event:'Crude Oil Inventories',actual:'-3.060M',forecast:'—',previous:'-8.557M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://ir.eia.gov/wpsr/psw00.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-10-28T14:30:00Z',note:'The 21 Oct draw is corroborated by the official 28 Oct EIA WPSR, which reports the prior week commercial crude-stock change as -3.060M barrels. No market consensus added.'},
 {date:'2026-10-22T16:30:00+02:00',event:'Natural Gas Storage',actual:'+77B',forecast:'—',previous:'+67B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-10-29T14:30:00Z',note:'Official EIA WNGSR for week ending 16 Oct, released 22 Oct: working gas increased 77 Bcf. The value is also shown as the prior-week change in the 29 Oct report. No market consensus added.'},
 {date:'2026-10-07T16:30:00+02:00',event:'Crude Oil Inventories',actual:'-3.186M',forecast:'—',previous:'—',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://ir.eia.gov/wpsr/psw00.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-16T15:30:00Z',note:'Official EIA WPSR historical series: commercial crude stocks fell from 427.320M barrels for week ending 25 Sep to 424.134M for week ending 2 Oct, a -3.186M change. No market consensus added.'},
 {date:'2026-10-08T16:30:00+02:00',event:'Natural Gas Storage',actual:'85B',forecast:'—',previous:'64B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-10-08T14:30:00Z',note:'Official EIA report for week ending 2 Oct 2026, released 8 Oct: working gas increased 85 Bcf. No market consensus added.'},
 {date:'2026-12-16T16:30:00+01:00',event:'Crude Oil Inventories',actual:'-2.1M',forecast:'—',previous:'+2.361M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_16/wpsr_2026_12_16.php',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-16T15:30:00Z',note:'Official EIA WPSR for the week ending 11 Dec, released 16 Dec: commercial crude inventories decreased 2.1 million barrels to 422.5 million barrels. No consensus added.'},
 {date:'2026-12-17T16:30:00+01:00',event:'Natural Gas Storage',actual:'-55B',forecast:'—',previous:'-23B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-17T15:30:00Z',note:'Official EIA report for the week ending 11 Dec, released 17 Dec: working gas inventories decreased 55 Bcf to 3,756 Bcf. No consensus added.'},
 {date:'2026-11-04T16:30:00+01:00',event:'Crude Oil Inventories',actual:'-0.865M',forecast:'—',previous:'-1.892M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_04/download/psw00.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-11-04T15:30:00Z',note:'Official EIA WPSR JSON: commercial crude stocks fell from 410.625M barrels for week ending 23 Oct to 409.760M for week ending 30 Oct, a -0.865M change. No forecast added.'},
 {date:'2026-11-05T16:30:00+01:00',event:'Natural Gas Storage',actual:'+77B',forecast:'—',previous:'+80B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-11-05T15:30:00Z',note:'Official EIA WNGSR for week ending 30 Oct, released 5 Nov 2026: working gas increased 77 Bcf to 3,801 Bcf. No forecast added.'},
 {date:'2026-11-12T18:00:00+01:00',event:'Crude Oil Inventories',actual:'+4.657M',forecast:'—',previous:'-0.865M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_12/download/psw00.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-11-12T17:00:00Z',note:'Official EIA WPSR JSON: commercial crude stocks rose from 409.760M barrels for week ending 30 Oct to 414.417M for week ending 6 Nov, a +4.657M change. No forecast added.'},
 {date:'2026-11-13T16:30:00+01:00',event:'Natural Gas Storage',actual:'+61B',forecast:'—',previous:'+77B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-11-13T15:30:00Z',note:'Official EIA WNGSR for week ending 6 Nov, released 13 Nov 2026: working gas increased 61 Bcf. No forecast added.'},
 {date:'2026-11-18T16:30:00+01:00',event:'Crude Oil Inventories',actual:'+3.380M',forecast:'—',previous:'+4.657M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_18/download/psw00.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-11-18T15:30:00Z',note:'Official EIA WPSR JSON: commercial crude stocks rose from 414.417M barrels for week ending 6 Nov to 417.797M for week ending 13 Nov, a +3.380M change. No forecast added.'},
 {date:'2026-11-19T16:30:00+01:00',event:'Natural Gas Storage',actual:'+20B',forecast:'—',previous:'+61B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-11-19T15:30:00Z',note:'Official EIA WNGSR for week ending 13 Nov, released 19 Nov 2026: working gas increased 20 Bcf. No forecast added.'},
 {date:'2026-11-25T16:30:00+01:00',event:'Crude Oil Inventories',actual:'+1.109M',forecast:'—',previous:'+3.380M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_25/download/psw00.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-11-25T15:30:00Z',note:'Official EIA WPSR JSON: commercial crude stocks rose from 417.797M barrels for week ending 13 Nov to 418.906M for week ending 20 Nov, a +1.109M change. No forecast added.'},
 {date:'2026-11-25T18:00:00+01:00',event:'Natural Gas Storage',actual:'-24B',forecast:'—',previous:'+20B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-11-25T17:00:00Z',note:'Official EIA WNGSR holiday release for week ending 20 Nov, released 25 Nov 2026 at 12:00 p.m. ET: working gas decreased 24 Bcf. No forecast added.'},
 {date:'2026-12-02T16:30:00+01:00',event:'Crude Oil Inventories',actual:'+3.288M',forecast:'—',previous:'+1.109M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_02/download/psw00.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-02T15:30:00Z',note:'Official EIA WPSR JSON: commercial crude stocks rose from 418.906M barrels for week ending 20 Nov to 422.194M for week ending 27 Nov, a +3.288M change. No forecast added.'},
 {date:'2026-12-03T16:30:00+01:00',event:'Natural Gas Storage',actual:'-24B',forecast:'—',previous:'-24B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-03T15:30:00Z',note:'Official EIA WNGSR for week ending 27 Nov, released 3 Dec 2026: working gas decreased 24 Bcf to 3,834 Bcf. No forecast added.'},
 {date:'2026-12-09T16:30:00+01:00',event:'Crude Oil Inventories',actual:'+2.361M',forecast:'—',previous:'+3.288M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_09/download/psw00.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-09T15:30:00Z',note:'Official EIA WPSR JSON: commercial crude stocks rose from 422.194M barrels for week ending 27 Nov to 424.555M for week ending 4 Dec, a +2.361M change. No forecast added.'},
 {date:'2026-12-10T16:30:00+01:00',event:'Natural Gas Storage',actual:'-23B',forecast:'—',previous:'-24B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/ngs.html',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-10T15:30:00Z',note:'Official EIA WNGSR for week ending 4 Dec, released 10 Dec 2026: working gas decreased 23 Bcf to 3,811 Bcf. No forecast added.'},
 {date:'2026-12-23T16:30:00+01:00',event:'Crude Oil Inventories',actual:'+0.827M',forecast:'—',previous:'-2.074M',category:'ENERGY · OIL',markets:'WTI · Brent · Products',source:'U.S. Energy Information Administration · Weekly Petroleum Status Report',sourceUrl:'https://ir.eia.gov/wpsr/psw00.csv',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-23T15:30:00Z',releaseTimeVerified:true,label:'RELEASED · EIA PRIMARY',note:'Official EIA WPSR reports the week-on-week commercial crude stock change as +827K barrels for the week ended 18 Dec. Separately rounded stock levels are 423.309M barrels versus 422.481M the prior week (a 828K subtraction); the report change field is authoritative. No market consensus is asserted.'},
 {date:'2026-12-23T18:00:00+01:00',event:'Natural Gas Storage',actual:'-101B',forecast:'—',previous:'-55B',category:'ENERGY · GAS',markets:'Natural Gas',source:'U.S. Energy Information Administration · Weekly Natural Gas Storage Report',sourceUrl:'https://ir.eia.gov/ngs/wngsr.json',verificationStatus:'verified-primary',sourceUpdatedAt:'2026-12-23T17:00:00Z',releaseTimeVerified:true,label:'RELEASED · EIA PRIMARY · -101 Bcf',note:'Official EIA WNGSR JSON released 23 Dec 2026 at 12:00 p.m. ET for week ending 18 Dec: Lower 48 working gas was 3,655 Bcf, down 101 Bcf from 3,756 Bcf for week ending 11 Dec. Stocks were 227 Bcf above the five-year average of 3,428 Bcf. No market consensus asserted.'},
];
function knownEiaRows(){return VERIFIED_EIA.map(x=>({...x,country:'COM',currency:'COM',event:'EIA · '+x.event,importance:'HIGH',source:x.source||'EIA figures via published secondary calendar',verificationStatus:x.verificationStatus||'verified-secondary',sourceUpdatedAt:x.sourceUpdatedAt||null,forecastVerificationStatus:'provider-unverified',label:x.label||surprise(x.event,x.actual,x.forecast),releaseState:'released',impact:'Inventory surprise',note:x.note||'Reported EIA Actual and secondary-source forecast; official EIA report should be cross-checked.'}));}
// EIA official weekly release rules (Eastern time), with published 2026 holiday exceptions.
// Local times are Europe/Skopje CET (+01:00) after the US DST change on 1 Nov.
// Sources: https://www.eia.gov/petroleum/supply/weekly/schedule.php
//          https://www.eia.gov/naturalgas/weekly/supplement/
// The main WNGSR schedule moves the Christmas-week report from Thu 24 Dec to Wed 23 Dec at 12:00 ET. Dec 31 remains the standard Thursday 10:30 ET main-report slot; the separate WNGSR Supplement's no-release notice applies only to that companion publication. Suppress only the cancelled Dec 24 main-report placeholder.
// Scheduled events are NOT verified releases; Actual and Forecast stay blank.
const EIA_SCHEDULE=[
 ['2026-11-04','16:30','Crude Oil Inventories'],['2026-11-05','16:30','Natural Gas Storage'],
 ['2026-11-12','18:00','Crude Oil Inventories'],['2026-11-13','16:30','Natural Gas Storage'],
 ['2026-11-18','16:30','Crude Oil Inventories'],['2026-11-19','16:30','Natural Gas Storage'],
 ['2026-11-25','16:30','Crude Oil Inventories'],['2026-11-25','18:00','Natural Gas Storage'],
 ['2026-12-02','16:30','Crude Oil Inventories'],['2026-12-03','16:30','Natural Gas Storage'],
 ['2026-12-09','16:30','Crude Oil Inventories'],['2026-12-10','16:30','Natural Gas Storage'],
 ['2026-12-16','16:30','Crude Oil Inventories'],['2026-12-17','16:30','Natural Gas Storage'],
 ['2026-12-23','16:30','Crude Oil Inventories'],['2026-12-23','18:00','Natural Gas Storage'],
 ['2026-12-30','16:30','Crude Oil Inventories'],['2026-12-31','16:30','Natural Gas Storage'],
 ['2027-01-06','16:30','Crude Oil Inventories'],['2027-01-07','16:30','Natural Gas Storage'],
 ['2027-01-13','16:30','Crude Oil Inventories'],['2027-01-14','16:30','Natural Gas Storage'],
 // EIA shifts the WPSR for the week ending 15 Jan to Thu 21 Jan at 12:00 ET for MLK week.
 ['2027-01-21','18:00','Crude Oil Inventories'],['2027-01-21','16:30','Natural Gas Storage'],
 ['2027-01-27','16:30','Crude Oil Inventories'],['2027-01-28','16:30','Natural Gas Storage'],
 ['2027-02-03','16:30','Crude Oil Inventories'],['2027-02-04','16:30','Natural Gas Storage'],
 ['2027-02-10','16:30','Crude Oil Inventories'],['2027-02-11','16:30','Natural Gas Storage'],
 // EIA shifts the WPSR for the week ending 12 Feb to Thu 18 Feb at 12:00 ET for Presidents Day week.
 ['2027-02-18','18:00','Crude Oil Inventories'],['2027-02-18','16:30','Natural Gas Storage'],
 ['2027-02-24','16:30','Crude Oil Inventories'],['2027-02-25','16:30','Natural Gas Storage']
];
function scheduledEiaRows(){
 const now=Date.now();
 return EIA_SCHEDULE.map(([day,time,name])=>{
  const gas=name==='Natural Gas Storage';
  const date=day+'T'+time+':00+01:00';
  const past=Date.parse(date)<=now;
  return {date,timeZone:TARGET_TZ,country:'COM',currency:'COM',event:'EIA · '+name,
   category:gas?'ENERGY · GAS':'ENERGY · OIL',markets:gas?'Natural Gas':'WTI · Brent · Products',
   importance:'HIGH',source:'U.S. Energy Information Administration · official release schedule',
   sourceUrl:gas?'https://ir.eia.gov/ngs/schedule.html':'https://www.eia.gov/petroleum/supply/weekly/schedule.php',
   verificationStatus:'official-schedule',sourceUpdatedAt:null,previous:'—',forecast:'—',actual:'—',
   forecastVerificationStatus:'not-verified',label:past?'OVERDUE':'PENDING',
   releaseState:past?'overdue':'scheduled',impact:'Inventory release',
   note:'EIA official release schedule only; Actual is not confirmed until publication. Holiday exceptions applied.'};
 });
}
function reconcileEia(providerRows){
 // Week-boundary exports can overlap; keep only one row per release timestamp/title.
 // Main WNGSR: Dec 24 is moved to Dec 23 at noon ET; Dec 31 is a normal Thursday 10:30 ET release.
 // The separate supplement's Dec 31 pause does not cancel the main storage report.
 const cancelledGasDates=new Set(['2026-12-24']);
 const eligibleRows=providerRows.filter(row=>!(cancelledGasDates.has(String(row.date||'').slice(0,10))&&/natural gas storage/i.test(String(row.title||row.event||''))));
 const out=eligibleRows.filter((row,i,all)=>all.findIndex(other=>String(other.date)===String(row.date)&&String(other.event)===String(row.event))===i);
 for(const known of knownEiaRows()){
  const match=out.find(x=>String(x.date||'').slice(0,10)===known.date.slice(0,10)&&String(x.event||'').toLowerCase().includes(known.event.slice(6).toLowerCase()));
  if(!match)out.push(known);
  else if(match.releaseState!=='released'||known.verificationStatus==='verified-primary')Object.assign(match,known);
 }
 // ForexFactory weekly exports can omit future EIA reports; retain official dates.
 for(const scheduled of scheduledEiaRows()){
  const name=scheduled.event.slice(6).toLowerCase();
  const match=out.find(row=>String(row.date||'').slice(0,10)===scheduled.date.slice(0,10)&&String(row.event||'').toLowerCase().includes(name));
  if(!match)out.push(scheduled);
  else if(match.releaseState!=='released'){
   Object.assign(match,{date:scheduled.date,timeZone:TARGET_TZ,sourceUrl:scheduled.sourceUrl,
    verificationStatus:'official-schedule',releaseState:scheduled.releaseState,
    label:scheduled.label,note:scheduled.note});
  }
 }
 return out;
}

export default async function handler(req,res){res.setHeader('Cache-Control','s-maxage=60, stale-while-revalidate=180');const [a,b]=await Promise.all([ff(FF_THIS_WEEK),ff(FF_NEXT_WEEK)]);const events=[...usdaRows(),...reconcileEia(energyRows([...a.items,...b.items]))].sort((x,y)=>new Date(x.date)-new Date(y.date));const mode=commodityFeedMode(a.ok,b.ok);return res.status(200).json({mode,providerStatus:{thisWeek:a.status,nextWeek:b.status},provider:'USDA NASS + USDA ERS + USDA WASDE schedule + EIA/ForexFactory',timeZone:TARGET_TZ,events,updatedAt:new Date().toISOString(),notice:'LIVE means both weekly provider feeds responded. PARTIAL LIVE means only one weekly feed responded; the missing week is not represented as fully current. EIA inventory releases use Previous / Forecast / Actual where available. USDA NASS and ERS releases are multi-metric reports or outlooks; Forecast/Format describes the report type and no single numeric Actual is fabricated.'});}
