import {describe,it,expect} from 'vitest';
import {schoolDayStatus,schoolClosures} from './calendar';
describe('school holiday dashboard',()=>{
 it('shows the year-end holiday countdown',()=>expect(schoolDayStatus('2026-12-13')).toEqual({kind:'break',title:'Year-end school holidays',nextDate:'2027-01-04',daysUntil:22}));
 it('returns to school mode on 4 January',()=>expect(schoolDayStatus('2027-01-04').kind).toBe('school'));
 it('previews the next school day on weekends',()=>expect(schoolDayStatus('2027-01-09').nextDate).toBe('2027-01-11'));
 it('recognises term breaks',()=>{for(const [date,title] of [['2027-03-15','March school holidays'],['2027-06-10','June school holidays'],['2027-09-06','September school holidays']])expect(schoolDayStatus(date).title).toBe(title)});
 it('skips known public holidays and school closures',()=>{expect(schoolDayStatus('2027-08-09').nextDate).toBe('2027-08-11');schoolClosures['2027-01-04']='School closure';try{expect(schoolDayStatus('2027-01-04').nextDate).toBe('2027-01-05')}finally{delete schoolClosures['2027-01-04']}});
 it('does not invent 2028 dates',()=>{expect(schoolDayStatus('2027-12-13').nextDate).toBe('');expect(schoolDayStatus('2028-01-03').kind).toBe('unknown')});
});
