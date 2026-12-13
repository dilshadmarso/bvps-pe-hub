import {usePreferences} from '../../data/preferences';
import { useState } from 'react';
import {useHub, weekLessons, nextLesson, DataControls, DaySelector} from '../../data/hubData';
import {VenueExplorer} from './VenueExplorer';
import {PersonalSchedule,Workload} from './PersonalSchedule';
import {schoolHoliday,weekDate} from '../../data/calendar';

export type VenueScope = 'next' | 'day' | 'week' | 'all';

const labels: Record<VenueScope, string> = {
  next: 'My Next Venue',
  day: 'My Day',
  week: 'My Week',
  all: 'Venue Planner',
};

export function VenueFlow({
  teacher,
  initialScope = 'next',
  onClose,onSow,
}: {
  teacher: string;
  initialScope?: VenueScope;
  onClose: () => void; onSow?:(level:string)=>void;
}) {
  const [scope, setScope] = useState<VenueScope>(initialScope);
  const h=useHub();const [prefs]=usePreferences();
  const today=h.day; const now=h.now;
  const next=h.live&&schoolHoliday(weekDate(h.year,h.term,h.week,today))?null:nextLesson(h.data,teacher,today,now);
  const allWeek=weekLessons(h.data,teacher).filter(l=>!h.live||!schoolHoliday(weekDate(h.year,h.term,h.week,l.day)));
  const lessons=scope==='next'?(next?[next]:[]):scope==='day'?allWeek.filter(l=>l.day===today):scope==='week'?allWeek:[];

  return (
    <div className={"venue-flow"+(scope==='week'?' full-week':'')}>
      <header className="venue-flow__header">
        <button onClick={onClose}>← Back to Home</button>
        <div>
          <p className="eyebrow">Venues</p>
          <h2>{labels[scope]}</h2>
        </div>
      </header>

      {scope==='week'?<details className="week-controls"><summary>Term {h.term} · Week {h.week} · Change week</summary><DataControls/></details>:<DataControls/>}
      {scope==='week'&&(h.error||h.data.warnings.length>0)&&<p role="alert" className="availability-warning">{h.error||'Timetable requires review. Open Change week for details.'}</p>}
      <div className="scope-tabs">
        {(['next', 'day', 'week', 'all'] as VenueScope[]).map((item) => (
          <button
            className={scope === item ? 'active' : ''}
            onClick={() => {setScope(item);if(history.state?.peRoute)history.replaceState({...history.state,peRoute:{...history.state.peRoute,venue:item}},'')}}
            key={item}
          >
            {labels[item]}
          </button>
        ))}
      </div>

      {scope!=='all'&&scope!=='week'&&<DaySelector/>}
      {scope==='all'?<VenueExplorer initialMode="daily"/>:<>
      {!lessons.length&&<p className="empty-state">{h.data.venueReady?'No lessons listed':'Timetable unavailable'}</p>}
      {h.data.venueReady&&<PersonalSchedule key={scope} lessons={lessons} weekly={scope==='week'} day={today} now={h.isToday?now:undefined} onSow={onSow}/>} {scope==='week'&&h.data.venueReady&&prefs.workload&&<details className="workload-expand"><summary>Weekly workload</summary><Workload lessons={allWeek}/></details>}</>}

    </div>
  );
}
