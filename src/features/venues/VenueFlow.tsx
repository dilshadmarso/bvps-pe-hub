import { useState } from 'react';
import {useHub, dayLessons, weekLessons, nextLesson, DataControls, DaySelector} from '../../data/hubData';
import {VenueAvailability} from './VenueAvailability';
import { VenueCard } from './VenueCard';

export type VenueScope = 'next' | 'day' | 'week' | 'all';

const labels: Record<VenueScope, string> = {
  next: 'My Next Venue',
  day: 'My Day',
  week: 'My Week',
  all: 'All Venues',
};

export function VenueFlow({
  teacher,
  initialScope = 'next',
  onClose,
}: {
  teacher: string;
  initialScope?: VenueScope;
  onClose: () => void;
}) {
  const [scope, setScope] = useState<VenueScope>(initialScope);
  const h=useHub();
  const today=h.day; const now=h.now;
  const [time,setTime]=useState('');
  const next=nextLesson(h.data,teacher,today,now);
  const lessons=scope==='next'?(next?[next]:[]):scope==='day'?dayLessons(h.data,teacher,today):scope==='week'?weekLessons(h.data,teacher):[];

  return (
    <div className="venue-flow">
      <header className="venue-flow__header">
        <button onClick={onClose}>← Home</button>
        <div>
          <p className="eyebrow">Venues</p>
          <h2>{labels[scope]}</h2>
        </div>
      </header>

      <DataControls/>
      <div className="scope-tabs">
        {(['next', 'day', 'week', 'all'] as VenueScope[]).map((item) => (
          <button
            className={scope === item ? 'active' : ''}
            onClick={() => setScope(item)}
            key={item}
          >
            {labels[item]}
          </button>
        ))}
      </div>

      <DaySelector/>
      {scope==='all'?<section className="dashboard-block"><label className="venue-time">Check time <input type="time" value={time||now} onChange={e=>setTime(e.target.value)}/></label><VenueAvailability day={today} time={time||now}/></section>:<>
      {!lessons.length&&<p className="empty-state">{h.data.venueReady?'No lessons listed':'Timetable unavailable'}</p>}
      <div className="venue-list">{lessons.map(lesson=><VenueCard key={lesson.id} lesson={lesson}/>)}</div></>}

    </div>
  );
}
