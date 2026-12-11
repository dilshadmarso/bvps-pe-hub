export const schoolDays=['Monday','Tuesday','Wednesday','Thursday','Friday'];
// 2027 national primary-school term dates. School-specific exceptions are not inferred.
export const terms2027=[['2027-01-04','2027-03-12'],['2027-03-22','2027-05-28'],['2027-06-28','2027-09-03'],['2027-09-13','2027-11-19']];
export const sgDate=(date=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Singapore',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
const ms=(s:string)=>Date.parse(s+'T00:00:00Z');
export function schoolWeek(date:string){const index=terms2027.findIndex(([a,b])=>date>=a&&date<=b);if(index>=0)return {year:2027,term:index+1,week:Math.floor((ms(date)-ms(terms2027[index][0]))/604800000)+1,inTerm:true};const next=terms2027.findIndex(([a])=>date<a);return {year:2027,term:next<0?4:next+1,week:next<0?10:1,inTerm:false};}
export function weekDate(year:number,term:number,week:number,day:string){if(year!==2027||!terms2027[term-1]||week<1||week>10||!schoolDays.includes(day))return '';return new Date(ms(terms2027[term-1][0])+((week-1)*7+schoolDays.indexOf(day))*86400000).toISOString().slice(0,10);}
