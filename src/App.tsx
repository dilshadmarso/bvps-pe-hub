import {DailyQuote} from './components/navigation/DailyQuote';
import {AppUpdate} from './components/navigation/AppUpdate';
import {usePreferences,applyPreferences} from './data/preferences';
import { useState, useEffect, useCallback } from 'react';
import { HubProvider, useHub, DataControls } from './data/hubData';

import { BottomNav, type AppTab } from './components/navigation/BottomNav';

import { HomePage } from './features/home/HomePage';
import { SowPage } from './features/sow/SowPage';
import { AssessmentPage } from './features/assessment/AssessmentPage';
import { AppsPage } from './features/apps/AppsPage';
import { MorePage } from './features/more/MorePage';

import { TeacherPicker } from './features/profile/TeacherPicker';
import {
  getTeacherProfile,
  setTeacherProfile,
} from './features/profile/teacherProfile';

import {useIntroForecast} from './features/weather/useIntroForecast';
import { WeatherIntro } from './features/weather/WeatherIntro';
import { VenueFlow, type VenueScope } from './features/venues/VenueFlow';
import { weather } from './data/mockData';

import './styles/cinematic.css';
import './styles/weather-intro.css';

export default function App() { return <HubProvider><AppContent/><AppUpdate/></HubProvider>; }
function AppContent() {
  const hub = useHub();
  const [prefs]=usePreferences();
  useEffect(()=>applyPreferences(prefs),[prefs]);
  type Route={tab:AppTab;venue:VenueScope|null;level:string;origin?:VenueScope|'home'};
  const initial:Route={tab:'home',venue:null,level:''};
  const [route,setRoute]=useState<Route>(initial);
  const {tab:activeTab,venue:showVenues,level:sowLevel}=route;
  const [teacher, setTeacher] = useState(() => getTeacherProfile());
  useEffect(()=>{history.replaceState({...history.state,peRoute:initial,peSowDetail:null},'');const pop=()=>{setRoute(history.state?.peRoute||initial);requestAnimationFrame(()=>window.scrollTo(0,history.state?.peScroll||0))};window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[]);
  const navigate=(next:Route)=>{history.replaceState({...history.state,peScroll:window.scrollY},'');history.pushState({peRoute:next,peScroll:0,peSowDetail:null},'');setRoute(next);window.scrollTo(0,0)};
  const setActiveTab=(tab:AppTab)=>navigate({tab,venue:null,level:''});
  const openVenue=(venue:VenueScope)=>navigate({tab:'home',venue,level:''});
  const closeVenue=()=>history.back();
  const openSow=(level:string)=>navigate({tab:'sow',venue:null,level,origin:history.state?.peRoute?.venue||showVenues||'home'});

  // Preserve the cinematic intro while the saved profile and data load.
  const [introDone, setIntroDone] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(
    () => localStorage.getItem('bvps-pe-hub.reduceMotion') === '1'
  );

  const systemReducedMotion=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const introWeather=useIntroForecast(hub.live&&!introDone&&!reducedMotion&&!systemReducedMotion);
  const finishIntro=useCallback(()=>setIntroDone(true),[]);
  useEffect(() => { document.documentElement.dataset.reduceMotion = reducedMotion ? 'true' : 'false'; }, [reducedMotion]);

  const chooseTeacher = (value: string) => {
    setTeacherProfile(value);
    setTeacher(value);
  };

  const changeReducedMotion = (value: boolean) => {
    setReducedMotion(value);
    localStorage.setItem('bvps-pe-hub.reduceMotion', value ? '1' : '0');
  };

  // Intro comes first, even before first-time teacher selection.
  if (!introDone) {
    return (
      <WeatherIntro
        weather={hub.live?introWeather:weather}
        live={hub.live}
        reducedMotion={reducedMotion||systemReducedMotion}
        onComplete={finishIntro}
      />
    );
  }

  const knownTeacher=hub.data.teachers.some(t=>t.initials===teacher);
  if ((!teacher && !hub.data.teachers.length && hub.live) || (teacher && !knownTeacher && (hub.loading || !hub.data.teachers.length || !hub.data.venueReady))) {
    return <div className="minimal-startup"><section className="minimal-startup-content">{hub.loading&&<span className="startup-spinner" aria-hidden="true"/>}<p role="status">{hub.loading?'Loading…':'Teacher list unavailable'}</p>{!hub.loading&&<><button className="back-link" onClick={hub.refresh}>Try again</button><DataControls calendar={false}/></>}{prefs.quote&&<DailyQuote frequency={prefs.quoteFrequency} loading/>}</section></div>;
  }
  if (!teacher || !knownTeacher) {
    return <><DataControls calendar={false}/><TeacherPicker onSelect={chooseTeacher} /></>;
  }

  if (showVenues) {
    return (
      <VenueFlow
        teacher={teacher}
        initialScope={showVenues}
        onClose={closeVenue} onSow={openSow}
      />
    );
  }

  return (
    <div className="app-frame">
      <div className="app-content">
        {activeTab!=='home'&&<DataControls calendar={activeTab==='sow'}/>}
        {activeTab === 'home' && (
          <HomePage
            teacher={teacher}
            onOpenVenues={openVenue} onSow={openSow} onApps={()=>setActiveTab('apps')}
          />
        )}

        {activeTab === 'sow' && <>{route.origin&&<button className="back-link origin-back" onClick={()=>history.back()}>← Back to {route.origin==='week'?'My Week':route.origin==='day'?'My Day':route.origin==='all'?'Venue Planner':'Home'}</button>}<SowPage key={sowLevel} teacher={teacher} initialLevel={sowLevel} /></>}
        {activeTab === 'assessment' && <AssessmentPage />}
        {activeTab === 'apps' && <AppsPage />}

        {activeTab === 'more' && (
          <MorePage
            teacher={teacher}
            onTeacherChange={chooseTeacher}
            reducedMotion={reducedMotion}
            onReducedMotion={changeReducedMotion}
          />
        )}
      </div>

      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}
