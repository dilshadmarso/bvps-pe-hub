import type {ScheduleLesson} from './types';
import {schoolDays} from './calendar';
export function mergeLessons(input:ScheduleLesson[]):ScheduleLesson[]{const sorted=[...input].sort((a,b)=>schoolDays.indexOf(a.day)-schoolDays.indexOf(b.day)||a.teacher.localeCompare(b.teacher)||a.start.localeCompare(b.start));const out:ScheduleLesson[]=[];for(const l of sorted){const prev=out.at(-1);if(prev&&prev.day===l.day&&prev.week===l.week&&prev.teacher===l.teacher&&prev.className===l.className&&prev.venue&&prev.venue===l.venue&&prev.end===l.start){prev.end=l.end;}else out.push({...l});}return out.sort((a,b)=>schoolDays.indexOf(a.day)-schoolDays.indexOf(b.day)||a.start.localeCompare(b.start));}
export function minutes(start:string,end:string){const m=(s:string)=>{const [h,n]=s.split(':').map(Number);return h*60+n};return m(end)-m(start);}
export function durationLabel(l:ScheduleLesson){const n=minutes(l.start,l.end);return `${n} min${n>0&&n%30===0?` · ${n/30} ${n===30?'period':'periods'}`:''}`;}
