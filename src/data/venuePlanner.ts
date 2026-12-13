import type {HubData} from './hubData';
import {isSharedVenue} from './commitments';
import {mergeLessons} from './schedule';
export const slots=Array.from({length:12},(_,i)=>formatTime(450+i*30));
export function formatTime(m:number){return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;}
export function addMinutes(t:string,n:number){const [h,m]=t.split(':').map(Number);return formatTime(h*60+m+n);}
export function allocation(data:HubData,venue:string,day:string,start:string,end:string){
 if(!isSharedVenue(venue))return {lessons:[],closures:[],otherBookings:[],count:0,status:'unknown',uncertain:true,label:'Not a shared venue'};
 const hit=(x:{day:string;start:string;end:string;venue:string})=>x.day===day&&x.start<end&&start<x.end;
 const lessons=mergeLessons(data.lessons).filter(x=>x.venue===venue&&hit(x));
 const bookings=data.bookings.filter(x=>x.venue===venue&&hit(x));
 const closures=bookings.filter(x=>x.type==='venue_closure');
 const otherBookings=bookings.filter(x=>x.type!=='venue_closure');
 const count=new Set(lessons.map(x=>x.className)).size;
 const uncertain=!data.venueReady||data.lessons.length===0||data.warnings.length>0||data.lessons.some(x=>!x.venue&&hit(x))||start<'07:30'||end>'13:30'||end<=start;
 const status=closures.length?'closed':count||otherBookings.length?'allocated':uncertain?'unknown':'unallocated';
 return {lessons,closures,otherBookings,count,status,uncertain,label:status==='closed'?'Closed':status==='unknown'?'Unknown':status==='unallocated'?'Unallocated':count?`${count} ${count===1?'class':'classes'}`:'Booked'};
}
export function nextUnallocated(data:HubData,venue:string,day:string,start:string,duration:number){return slots.find(t=>t>=start&&allocation(data,venue,day,t,addMinutes(t,duration)).status==='unallocated')??null;}
