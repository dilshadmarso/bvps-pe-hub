import {useEffect,useState} from 'react';
import {quoteFor,quoteLabel,type QuoteFrequency} from '../../data/quotes';
export function DailyQuote({frequency,loading=false}:{frequency:QuoteFrequency;loading?:boolean}){
 const [date,setDate]=useState(()=>new Date());
 useEffect(()=>{const tick=()=>setDate(new Date());const timer=setInterval(tick,30000);window.addEventListener('focus',tick);document.addEventListener('visibilitychange',tick);return()=>{clearInterval(timer);window.removeEventListener('focus',tick);document.removeEventListener('visibilitychange',tick)}},[]);
 return <aside className={'daily-quote quote-panel'+(loading?' loading-quote':'')}><small>{quoteLabel(frequency)}</small><p>“{quoteFor(frequency,date)}”</p></aside>;
}
