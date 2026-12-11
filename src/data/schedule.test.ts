import {describe,it,expect} from 'vitest';
import {mergeLessons,durationLabel} from './schedule';
import {schoolWeek,weekDate,sgDate} from './calendar';
import type {ScheduleLesson} from './types';
const a:ScheduleLesson={id:'a',week:'B',day:'Monday',start:'08:30',end:'09:00',teacher:'T1',className:'3 RE',venue:'Hall'};
const b:ScheduleLesson={...a,id:'b',start:'09:00',end:'09:30'};
describe('lesson blocks',()=>{it('merges contiguous periods without mutating input',()=>{const r=mergeLessons([b,a]);expect(r).toHaveLength(1);expect(r[0].end).toBe('09:30');expect(durationLabel(r[0])).toBe('60 min · 2 periods');expect(a.end).toBe('09:00')});it('does not merge distinct venues, teachers, classes, days or gaps',()=>{for(const c of [{venue:'Court'},{teacher:'T2'},{className:'3 CA'},{day:'Tuesday'},{start:'09:30',end:'10:00'},{week:'A' as const}])expect(mergeLessons([a,{...b,...c}])).toHaveLength(2)});it('merges three contiguous slots',()=>{expect(mergeLessons([a,b,{...b,id:'c',start:'09:30',end:'10:00'}])[0].end).toBe('10:00')})});
describe('2027 calendar',()=>{it('finds term and week',()=>{expect(schoolWeek('2027-01-11')).toEqual({year:2027,term:1,week:2,inTerm:true});expect(schoolWeek('2027-09-13').term).toBe(4)});it('uses planning view during breaks',()=>{expect(schoolWeek('2027-03-15')).toEqual({year:2027,term:2,week:1,inTerm:false});expect(schoolWeek('2026-12-11').inTerm).toBe(false)});it('uses Singapore dates',()=>{expect(sgDate(new Date('2027-01-03T16:00:00Z'))).toBe('2027-01-04');expect(weekDate(2027,1,2,'Wednesday')).toBe('2027-01-13')})});
