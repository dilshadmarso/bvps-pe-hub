export const schoolDays=['Monday','Tuesday','Wednesday','Thursday','Friday'];
// 2027 national primary-school term dates. School-specific exceptions are not inferred.
export const terms2027=[['2027-01-04','2027-03-12'],['2027-03-22','2027-05-28'],['2027-06-28','2027-09-03'],['2027-09-13','2027-11-19']];
export const sgDate=(date=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Singapore',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
const ms=(s:string)=>Date.parse(s+'T00:00:00Z');
export function schoolWeek(date:string){const index=terms2027.findIndex(([a,b])=>date>=a&&date<=b);if(index>=0)return {year:2027,term:index+1,week:Math.floor((ms(date)-ms(terms2027[index][0]))/604800000)+1,inTerm:true};const next=terms2027.findIndex(([a])=>date<a);return {year:2027,term:next<0?4:next+1,week:next<0?10:1,inTerm:false};}
export function weekDate(year:number,term:number,week:number,day:string){if(year!==2027||!terms2027[term-1]||week<1||week>10||!schoolDays.includes(day))return '';return new Date(ms(terms2027[term-1][0])+((week-1)*7+schoolDays.indexOf(day))*86400000).toISOString().slice(0,10);}
// MOE school holiday dates, including designated off-in-lieu dates (2027).
// https://www.moe.gov.sg/news/press-releases/20260714-school-terms-and-holidays-for-2027
// https://www.mom.gov.sg/newsroom/press-releases/2026/0618-public-holidays-for-2027
const holidays2027:Record<string,string>={'2027-01-01':'New Year’s Day','2027-02-06':'Chinese New Year','2027-02-07':'Chinese New Year','2027-02-08':'Chinese New Year holiday','2027-02-09':'School off-in-lieu','2027-03-10':'Hari Raya Puasa','2027-03-26':'Good Friday','2027-05-01':'Labour Day','2027-05-03':'School off-in-lieu','2027-05-17':'Hari Raya Haji','2027-05-20':'Vesak Day','2027-07-05':'Youth Day school holiday','2027-08-09':'National Day','2027-08-10':'School holiday','2027-09-03':'Teachers’ Day','2027-10-08':'Children’s Day','2027-10-28':'Deepavali','2027-12-25':'Christmas Day','2027-12-27':'School off-in-lieu'};
export const schoolHoliday=(date:string)=>holidays2027[date]??'';
