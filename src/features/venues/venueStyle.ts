import type {CSSProperties} from 'react';
import {kind,colours} from '../../data/commitments';
import type {ScheduleLesson} from '../../data/types';
import {venueColour} from './venueColours';
export function commitmentAccent(l:ScheduleLesson){return kind(l)==='PE'?(l.venueColour||venueColour[l.venue]||colours.PE):colours[kind(l)];}
export function venueStyle(colour:string):CSSProperties{return {'--venue-accent':colour,borderLeftColor:colour} as CSSProperties;}
