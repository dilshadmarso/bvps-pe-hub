import {describe,it,expect} from 'vitest';
import {quoteFor,quotes} from './quotes';
const at=(s:string)=>new Date(s);
describe('Singapore quote rotation',()=>{
 it('keeps a quote stable throughout the Singapore day',()=>{expect(quoteFor('daily',at('2026-12-14T16:00:00Z'))).toBe(quoteFor('daily',at('2026-12-15T15:59:59Z')))});
 it('changes at Singapore midnight',()=>{expect(quoteFor('daily',at('2026-12-15T15:59:59Z'))).not.toBe(quoteFor('daily',at('2026-12-15T16:00:00Z')))});
 it('changes weekly on Monday Singapore time',()=>{expect(quoteFor('weekly',at('2026-12-13T15:59:59Z'))).not.toBe(quoteFor('weekly',at('2026-12-13T16:00:00Z')));expect(quoteFor('weekly',at('2026-12-13T16:00:00Z'))).toBe(quoteFor('weekly',at('2026-12-20T15:59:59Z')))});
 it('uses stable three day groups',()=>{const values=Array.from({length:9},(_,i)=>quoteFor('three-days',new Date(Date.UTC(2026,11,10+i))));expect(new Set(values).size).toBeGreaterThanOrEqual(3);expect(new Set(values).size).toBeLessThanOrEqual(4)});
 it('contains distinct original short reflections',()=>{expect(new Set(quotes).size).toBe(quotes.length);expect(quotes.length).toBe(42)});
});
