import type {ScheduleLesson} from './types';
import {mergeLessons,minutes} from './schedule';
import {schoolDays} from './calendar';
export type Category='PE'|'Swimming'|'Other Teaching'|'School Programmes'|'Professional Duties'|'Student Duties'|'Other Commitments';
export const colours:Record<Category,string>={'PE':'#94a3b8','Swimming':'#00ffff','Other Teaching':'#2dd4bf','School Programmes':'#f87171','Professional Duties':'#a78bfa','Student Duties':'#60a5fa','Other Commitments':'#94a3b8'};
export const isSwim=(v:string)=>/^(swim|swimming)( programme)?$/i.test(v.trim());
export const isSharedVenue=(v:string)=>!!v.trim()&&!isSwim(v)&&! /^(classroom|fitness corner)$/i.test(v.trim());
export function category(text:string,venue:string,isLesson=false):Category {const t=text.trim();if(/\b(TTT|Mentoring|CMT|HLEC|SDT|meetings?|briefings?)\b/i.test(t))return 'Professional Duties';if(/recess[\s-]*check[\s-]*in|\bduty\b|\bduties\b|\bdismissal\b/i.test(t))return 'Student Duties';if(/\b(Assembly|FTGP|LFL)\b/i.test(t))return 'School Programmes';if(/\b(Flexi|Prayers?|BLOCKED)\b/i.test(t))return 'Other Commitments';if(/\b(MA|SC|SCI|EL|PAL|relief)\b/i.test(t)&&!isLesson)return 'Other Teaching';if(isSwim(venue))return 'Swimming';return isLesson?'PE':'Other Commitments';}
export const kind=(l:ScheduleLesson):Category=>l.category??category(l.className,l.venue,true);
export const isPE=(l:ScheduleLesson)=>['PE','Swimming'].includes(kind(l));
export const periods=(l:ScheduleLesson)=>Math.max(0,minutes(l.start,l.end)/30);
export const pePeriods=(ls:ScheduleLesson[])=>ls.filter(isPE).reduce((n,l)=>n+periods(l),0);
export function personal(lessons:ScheduleLesson[],other:ScheduleLesson[],teacher:string){return mergeLessons([...lessons,...other].filter(l=>l.teacher===teacher));}
export function workload(ls:ScheduleLesson[]){return schoolDays.map(day=>({day,periods:pePeriods(ls.filter(l=>l.day===day))}));}

export function scheduledWorkload(ls:ScheduleLesson[]){return schoolDays.map(day=>{const entries=ls.filter(l=>l.day===day);const sum=(pred:(l:ScheduleLesson)=>boolean)=>entries.filter(pred).reduce((n,l)=>n+periods(l),0);return {day,pe:sum(isPE),teaching:sum(l=>kind(l)==='Other Teaching'),duties:sum(l=>['School Programmes','Professional Duties','Student Duties'].includes(kind(l))),other:sum(l=>kind(l)==='Other Commitments')}})}
