import {describe,it,expect} from 'vitest';
import {weatherScene,sceneImages} from './weatherScene';
const day=Date.parse('2026-12-14T10:00:00+08:00'),night=Date.parse('2026-12-14T22:00:00+08:00');
describe('weather scenes',()=>{
 it('distinguishes fair, partly cloudy and cloudy',()=>{expect(weatherScene('Fair (Day)',day)).toBe('sunny');expect(weatherScene('Partly Cloudy (Day)',day)).toBe('partly');expect(weatherScene('Cloudy',day)).toBe('cloudy')});
 it('distinguishes light, heavy and thundery rain',()=>{expect(weatherScene('Light Rain',day)).toBe('rain');expect(weatherScene('Heavy Rain',day)).toBe('heavy');expect(weatherScene('Heavy Thundery Showers',day)).toBe('storm')});
 it('recognises haze and fair nights in Singapore',()=>{expect(weatherScene('Hazy',day)).toBe('haze');expect(weatherScene('Fair (Night)',day)).toBe('night');expect(weatherScene('Fair',night)).toBe('night');expect(weatherScene('Fair',day)).toBe('sunny')});
 it('does not invent sunny or rainy weather for unavailable or unsupported forecasts',()=>{expect(weatherScene('',day)).toBe('neutral');expect(weatherScene('Windy',day)).toBe('neutral');expect(sceneImages.neutral).toBeNull()});
});
