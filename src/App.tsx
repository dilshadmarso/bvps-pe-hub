import { useState } from 'react';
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

import { WeatherIntro } from './features/weather/WeatherIntro';
import { VenueFlow, type VenueScope } from './features/venues/VenueFlow';
import { weather } from './data/mockData';

import './styles/cinematic.css';
import './styles/weather-intro.css';

export default function App() { return <HubProvider><AppContent/></HubProvider>; }
function AppContent() {
  const hub = useHub();
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [teacher, setTeacher] = useState(() => getTeacherProfile());
  const [showVenues, setShowVenues] = useState<VenueScope|null>(null);

  // Development behaviour: cinematic intro plays on every page refresh.
  const [introDone, setIntroDone] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(
    () => localStorage.getItem('bvps-pe-hub.reduceMotion') === '1'
  );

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
        weather={weather}
        reducedMotion={reducedMotion}
        onComplete={() => setIntroDone(true)}
      />
    );
  }

  if (!teacher || !hub.data.teachers.some(t=>t.initials===teacher)) {
    return <><DataControls/><TeacherPicker onSelect={chooseTeacher} /></>;
  }

  if (showVenues) {
    return (
      <VenueFlow
        teacher={teacher}
        initialScope={showVenues}
        onClose={() => setShowVenues(null)}
      />
    );
  }

  return (
    <div className="app-frame">
      <div className="app-content">
        <DataControls/>
        {activeTab === 'home' && (
          <HomePage
            teacher={teacher}
            onOpenVenues={setShowVenues}
          />
        )}

        {activeTab === 'sow' && <SowPage teacher={teacher} />}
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
