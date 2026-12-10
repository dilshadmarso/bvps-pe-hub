import { useMemo, useState } from 'react';
import {useHub, dayLessons, weekLessons, nextLesson, availableVenues, DataControls, overlaps} from '../../data/hubData';
import type { ScheduleLesson } from '../../data/types';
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
  const [day,setDay]=useState(today); const [time,setTime]=useState(now);
  const available=availableVenues(h.data,day,time,time+'~');

  const lessons = useMemo<ScheduleLesson[]>(() => {
    if (scope === 'next') {
      const next = nextLesson(h.data,teacher,today,now);
      return next ? [next] : [];
    }

    if (scope === 'day') return dayLessons(h.data,teacher,today);
    if (scope === 'week') return weekLessons(h.data,teacher);
    return h.data.lessons.filter(x=>x.day===day&&overlaps(x.start,x.end,time,time+'~'));
  }, [scope, teacher,h.data,today,now,day,time]);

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

      {scope==='all'&&<section className="data-controls"><label>Day <select value={day} onChange={e=>setDay(e.target.value)}>{[...new Set([today,'Monday','Tuesday','Wednesday','Thursday','Friday'])].map(d=><option key={d}>{d}</option>)}</select></label> <label>Time <input type="time" value={time} onChange={e=>setTime(e.target.value)}/></label><p>{available===null?'Availability not confirmed':available.length?'Unallocated: '+available.join(', '):'No unallocated venues'}</p>{h.data.bookings.filter(b=>b.day===day&&overlaps(b.start,b.end,time,time+'~')).map((b,i)=><p key={i}>{b.venue} unavailable · {b.start}–{b.end} · {b.reason||b.text}</p>)}</section>}
      {!lessons.length&&<p className="empty-state">{h.data.venueReady?'No lessons listed':'Timetable unavailable'}</p>}
      <div className={scope === 'all' ? 'venue-row-scroll' : 'venue-list'}>
        {lessons.map((lesson) => (
          <VenueCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
