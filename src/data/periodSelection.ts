import {slots,addMinutes} from './venuePlanner';
export function currentPeriod(now:string,isToday:boolean){return isToday?slots.find(t=>t<=now&&now<addMinutes(t,30)):undefined;}
export function defaultPeriod(now:string,isToday:boolean,duration=30){const slot=currentPeriod(now,isToday);return slot&&addMinutes(slot,duration)<='13:30'?slot:slot?slots.filter(t=>addMinutes(t,duration)<='13:30').at(-1)??'07:30':'07:30';}

export function previewDay(day:string,now:string,isToday:boolean,days:string[],isHoliday:(day:string)=>boolean){return isToday&&now>='13:30'?(days.slice(days.indexOf(day)+1).find(d=>!isHoliday(d))||day):day;}
