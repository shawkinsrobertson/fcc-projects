import { useState } from 'react';
import SearchLocations from './components/SearchLocations';
import CurrentForecast from './components/CurrentForecast';
import useUnitPreference from './hooks/UnitPreference';
import DailyForecast from './components/DailyForecast';
import UnitToggle from './components/UnitToggle';
import { SiteHeader } from './components/SiteHeader';

export type Location = {
  name: string;
  country_code: string;
  country: string;
  admin1: string;
  admin2: string;
  latitude: number;
  longitude: number;
};

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const { unitPreference, toggleUnitPreference } = useUnitPreference();

  return (
    <>
    <SiteHeader />
    <div className="top-controls">
      <SearchLocations onSelect={setSelectedLocation} />
      <UnitToggle
        unitPreference={unitPreference}
        onToggle={toggleUnitPreference}
      />
    </div>
    <CurrentForecast location={selectedLocation} unitPreference={unitPreference}/>
    <DailyForecast location={selectedLocation} unitPreference={unitPreference}/>
    <footer className="app-footer">
      <p>Forecast data from <a href='https://open-meteo.com/'>Open-Meteo</a></p>
    </footer>
    </>
  )
}
