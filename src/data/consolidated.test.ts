import {describe,it,expect} from 'vitest';
import {scheduledWorkload,isSharedVenue,category} from './commitments';
import {currentPeriod,defaultPeriod} from './periodSelection';
import type {ScheduleLesson} from './types';
import {defaults,readPreferences} from './preferences';
const lesson:ScheduleLesson={id:'a',week:'B',day:'Monday',start:'07:30',end:'08:00',teacher:'T1',className:'3 RE',venue:'Classroom'};
describe('consolidated personal testing changes',()=>{
 it('counts all scheduled commitments, including classroom PE and swimming',()=>{const xs=[lesson,{...lesson,venue:'Swim',id:'b'},...['Flexi','Prayers','BLOCKED','Unclassified','TTT','P3 SC'].map((className,i)=>({...lesson,id:'c'+i,className,venue:'',category:category(className,'')}))];expect(scheduledWorkload(xs)[0]).toEqual({day:'Monday',pe:2,teaching:1,duties:1,other:4});});
 it('keeps shared venue names dynamic but excludes non-shared locations',()=>{for(const v of ['Classroom',' classroom ','Swim','Swimming programme','Fitness Corner',''])expect(isSharedVenue(v)).toBe(false);expect(isSharedVenue('Hall')).toBe(true);expect(isSharedVenue('New Shared Court')).toBe(true)});
 it('uses period boundaries for live time and a planning default otherwise',()=>{expect(currentPeriod('10:37',true)).toBe('10:30');expect(currentPeriod('11:00',true)).toBe('11:00');expect(currentPeriod('13:30',true)).toBeUndefined();expect(defaultPeriod('10:37',false)).toBe('07:30');expect(defaultPeriod('13:15',true,60)).toBe('12:30')});
 it('validates stored preferences',()=>{localStorage.clear();expect(readPreferences()).toEqual(defaults);localStorage.setItem('bvps-pe-hub.preferences','{"theme":"light","filter":"invalid","quote":false}');expect(readPreferences()).toEqual({...defaults,theme:'light',quote:false});localStorage.clear()});
});
