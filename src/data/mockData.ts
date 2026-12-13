import type { AssessmentItem, PeNote, ScheduleLesson, SowItem, Teacher, VenueName, WeatherSnapshot } from './types';
export const teachers:Teacher[]=[
 {initials:'T1',name:'Demo Teacher 1',levels:['P1','P4','P5','P6']},{initials:'T2',name:'Demo Teacher 2',levels:['P2','P4','P5']},{initials:'T3',name:'Demo Teacher 3',levels:['P2','P3','P6']},{initials:'T4',name:'Demo Teacher 4',levels:['P1','P2','P5']},{initials:'T6',name:'Demo Teacher 6',levels:['P4']},{initials:'T5',name:'Demo Teacher 5',levels:['P1','P3','P4']}
];
export const schedule:ScheduleLesson[]=[
 {id:'1',week:'B',day:'Monday',start:'08:00',end:'08:30',teacher:'T1',className:'5 RT',venue:'Basketball Court'},
 {id:'2',week:'B',day:'Monday',start:'08:30',end:'09:00',teacher:'T1',className:'6 RT',venue:'Hall'},
 {id:'3',week:'B',day:'Monday',start:'10:00',end:'10:30',teacher:'T2',className:'4 TE',venue:'Hall'},
 {id:'4',week:'B',day:'Monday',start:'10:30',end:'11:00',teacher:'T1',className:'1 HA',venue:'Hall'},
 {id:'5',week:'B',day:'Monday',start:'10:30',end:'11:00',teacher:'T6',className:'4 RT',venue:'Netball Court'},
 {id:'6',week:'B',day:'Monday',start:'11:00',end:'11:30',teacher:'T1',className:'4 RY',venue:'Hall'},
 {id:'7',week:'B',day:'Monday',start:'11:00',end:'11:30',teacher:'T2',className:'2 GR',venue:'Hall'},
 {id:'8',week:'B',day:'Monday',start:'11:00',end:'11:30',teacher:'T4',className:'5 RY',venue:'Basketball Court'},
 {id:'9',week:'B',day:'Monday',start:'12:00',end:'12:30',teacher:'T1',className:'1 CA',venue:'Netball Court'},
 {id:'10',week:'B',day:'Tuesday',start:'07:30',end:'08:00',teacher:'T1',className:'1 HA',venue:'Hall'},
 {id:'11',week:'B',day:'Tuesday',start:'08:30',end:'09:00',teacher:'T1',className:'6 RT',venue:'Basketball Court'},
 {id:'12',week:'B',day:'Wednesday',start:'09:30',end:'10:00',teacher:'T1',className:'5 RT',venue:'Netball Court'},
 {id:'13',week:'B',day:'Thursday',start:'10:30',end:'11:00',teacher:'T1',className:'4 RY',venue:'Courtyard'},
 {id:'14',week:'B',day:'Friday',start:'12:00',end:'12:30',teacher:'T1',className:'1 CA',venue:'Meeting Deck'},
];
export const weather:WeatherSnapshot={condition:'rain',temperature:29,psi:42,psiLabel:'Good',lightning:'None nearby'};
export const notes:PeNote[]=[{id:'n1',text:'Hall unavailable 12:30–1:30 pm for school programme.'},{id:'n2',text:'Remember to return shared PE equipment after use.'}];
export const sow:SowItem[]=[
 {id:'s1',level:'P1',week:4,periods:2,learningArea:'Games & Sports',activity:'Explore travelling with control while responding to simple spatial cues and working safely with a partner.'},
 {id:'s2',level:'P4',week:4,periods:2,learningArea:'Games & Sports',activity:'Apply movement concepts in a small-sided invasion game. Create space, support teammates and make appropriate passing decisions.'},
 {id:'s3',level:'P4',week:4,periods:1,learningArea:'Gymnastics',activity:'Link balances, travelling actions and transitions into a short sequence with control and body tension.'},
 {id:'s4',level:'P5',week:4,periods:2,learningArea:'Athletics',activity:'Practise an overarm throw using withdraw, slide, rotate, elbow leads and follow-through cues.'},
 {id:'s5',level:'P6',week:4,periods:1,learningArea:'Outdoor Education',activity:'Use Look–Think–Do to identify hazards and make responsible decisions during an outdoor task.'}
];
export const assessments:AssessmentItem[]=[
 {id:'a1',title:'Overarm Throw',level:'P5',description:'Technique rubric for athletics throwing.',criteria:['Withdraw','Slide','Rotate','Elbow leads','Follow-through']},
 {id:'a2',title:'Games Decision Making',level:'P4',description:'Observation rubric for game play.',criteria:['Creates space','Supports teammate','Selects appropriate option']}
];
export const allVenues:VenueName[]=['Hall','Basketball Court','Netball Court','Courtyard','Hopscotch','Meeting Deck','Classroom'];
const toMinutes=(t:string)=>{const [h,m]=t.split(':').map(Number);return h*60+m};
export function getTeacherDay(initials:string,day:string){return schedule.filter(x=>x.teacher===initials&&x.day===day).sort((a,b)=>toMinutes(a.start)-toMinutes(b.start));}
export function getTeacherWeek(initials:string){return schedule.filter(x=>x.teacher===initials).sort((a,b)=>['Monday','Tuesday','Wednesday','Thursday','Friday'].indexOf(a.day)-['Monday','Tuesday','Wednesday','Thursday','Friday'].indexOf(b.day)||toMinutes(a.start)-toMinutes(b.start));}
export function getNextLesson(initials:string,day:string,now:string){const nowM=toMinutes(now);return getTeacherDay(initials,day).find(x=>toMinutes(x.start)>=nowM)??null;}
export function getAvailableVenues(day:string,time:string){const used=new Set(schedule.filter(x=>x.day===day&&x.start===time).map(x=>x.venue));return allVenues.filter(v=>v!=='Classroom'&&!used.has(v));}
export function getAllAt(day:string,time:string){return schedule.filter(x=>x.day===day&&x.start===time);}
export function getSowForLevel(level:string,week=4){return sow.filter(x=>x.level===level&&x.week===week);}
