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
export const schoolHoliday=(date:string)=>schoolClosures[date]??holidays2027[date]??'';

// Optional school-specific closure dates; add only dates confirmed by the school.
export const schoolClosures:Record<string,string>={};
export type DayStatus={kind:'school'|'weekend'|'holiday'|'break'|'unknown';title:string;nextDate:string;daysUntil:number|null};
export function schoolDayStatus(date:string):DayStatus {
 const first=terms2027[0][0], last=terms2027[3][1];
 const supported=date>='2026-12-01'&&date<='2027-12-31';
 const holiday=schoolHoliday(date);
 const inTerm=terms2027.some(([a,b])=>date>=a&&date<=b);
 const weekday=(d:string)=>{const n=new Date(ms(d)).getUTCDay();return n!==0&&n!==6;};
 const isSchool=(d:string)=>terms2027.some(([a,b])=>d>=a&&d<=b)&&weekday(d)&&!schoolHoliday(d);
 let nextDate='';
 if(supported&&date<=last)for(let t=ms(date);t<=ms(last);t+=86400000){const d=new Date(t).toISOString().slice(0,10);if(isSchool(d)){nextDate=d;break;}}
 const result=(kind:DayStatus['kind'],title:string):DayStatus=>({kind,title,nextDate,daysUntil:nextDate?Math.round((ms(nextDate)-ms(date))/86400000):null});
 if(!supported)return result('unknown','School calendar not yet configured');
 if(holiday)return result('holiday',holiday);
 if(date<first||date>last)return result('break','Year-end school holidays');
 if(!inTerm)return result('break',date<terms2027[1][0]?'March school holidays':date<terms2027[2][0]?'June school holidays':'September school holidays');
 if(!weekday(date))return result('weekend','Weekend');
 return result('school','School day');
}
export const displayDate=(date:string)=>new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(ms(date)));
