import {useEffect,useState} from 'react';
import {forecast,temperature,fresh} from '../../data/environment';
export function useIntroForecast(enabled:boolean){
 const [reading,setReading]=useState<{condition:string;temperature:number|null}>({condition:'',temperature:null});
 useEffect(()=>{
  if(!enabled)return;
  const controller=new AbortController();let active=true;
  const timer=setTimeout(()=>controller.abort(),4500);
  const get=async(path:string)=>{const r=await fetch('https://api-open.data.gov.sg/v2/real-time/api/'+path,{signal:controller.signal,cache:'no-store',credentials:'omit'});if(!r.ok)throw Error('Weather unavailable');return r.json()};
  void get('two-hr-forecast').then(x=>{const f=forecast(x);if(active&&f)setReading(r=>({...r,condition:f.text}))}).catch(()=>{});
  void get('air-temperature').then(x=>{const t=temperature(x);if(active&&t&&fresh(t.at,15))setReading(r=>({...r,temperature:t.value}))}).catch(()=>{});
  return()=>{active=false;controller.abort();clearTimeout(timer)};
 },[enabled]);
 return reading;
}
