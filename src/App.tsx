import { useEffect, useState } from 'react';
import { Navbar, type ActiveRoute } from './components/Navbar';
import { getStationByCode } from './data/stations';
import { usePassport } from './hooks/usePassport';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { MapPage } from './pages/MapPage';
import { NewsPage } from './pages/NewsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PassportPage } from './pages/PassportPage';
import { StationPage } from './pages/StationPage';

function getCurrentHash(): string {
  const hash = window.location.hash;
  return !hash || hash === '#' ? '#/' : hash;
}

export default function App() {
  const [hash, setHash] = useState<string>(getCurrentHash);
  const {
    progress,
    recordStationScore,
    resetPassport,
    getStationRecord,
    maxScorePerStation,
    stampThresholdScore,
    totalMaxScore,
    totalStations,
  } = usePassport();

  useEffect(() => {
    const onHashChange = () => {
      setHash(getCurrentHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const normalized = hash.replace(/\/+$/, '') || '#/';
  const stationMatch = /^#\/tram\/([^/]+)$/.exec(normalized);
  const matchedStation = stationMatch ? getStationByCode(stationMatch[1]) : undefined;

  let activeRoute: ActiveRoute = 'not-found';
  if (normalized === '#/' || normalized === '#') activeRoute = 'home';
  else if (normalized === '#/gioi-thieu') activeRoute = 'about';
  else if (normalized === '#/ho-chieu') activeRoute = 'passport';
  else if (normalized === '#/ban-do') activeRoute = 'map';
  else if (normalized === '#/tin-tuc') activeRoute = 'news';
  else if (matchedStation) activeRoute = 'station';

  return (
    <div className="min-h-screen bg-[var(--surface-50)] text-[var(--ink-900)]">
      <Navbar activeRoute={activeRoute} />
      <main>
        <div key={normalized} className="animate-page-enter">
          {activeRoute === 'home' && (
            <HomePage
              progress={progress}
              totalMaxScore={totalMaxScore}
              totalStations={totalStations}
              getStationRecord={getStationRecord}
            />
          )}
          {activeRoute === 'station' && matchedStation && (
            <StationPage
              station={matchedStation}
              record={getStationRecord(matchedStation.id)}
              maxScorePerStation={maxScorePerStation}
              stampThresholdScore={stampThresholdScore}
              onRecordScore={recordStationScore}
            />
          )}
          {activeRoute === 'passport' && (
            <PassportPage
              progress={progress}
              totalMaxScore={totalMaxScore}
              totalStations={totalStations}
              maxScorePerStation={maxScorePerStation}
              getStationRecord={getStationRecord}
              onResetPassport={resetPassport}
            />
          )}
          {activeRoute === 'about' && <AboutPage />}
          {activeRoute === 'map' && <MapPage getStationRecord={getStationRecord} />}
          {activeRoute === 'news' && <NewsPage />}
          {activeRoute === 'not-found' && <NotFoundPage invalidPath={hash} />}
        </div>
      </main>
    </div>
  );
}
