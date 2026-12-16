import { locationSearch } from "../hooks/LocationSearch";
import { useState } from 'react';
import type { Location } from '../App';
import './SearchLocations.css';

type Props = {
    onSelect: (location: Location) => void;
};

export default function SearchLocations({ onSelect }: Props) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Location[]>([]);
    const [hasSearched, setHasSearched] = useState(false);

    async function handleSearch() {
        const data = await locationSearch(query);
        setResults(data.results ?? []);
        setHasSearched(true);
    };

    function handleSelect(location: Location) {
        onSelect(location);
        setResults([]);
        setHasSearched(false);
    }

    return (
        <>
        <section id='search'>
            <div className='search-controls'>
                <input 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='search for a location'
                />
                <button type="button" className="search-button" onClick={handleSearch}>Search</button>
            </div>
            {results.length > 0 && (
                <ul className='search-results'>
                    {results.map((location) => (
                        <li key={`${location.name}-${location.latitude}-${location.longitude}`}>
                            <button
                                type="button"
                                className="location-result"
                                onClick={() => handleSelect(location)}
                            >
                                <span>{location.name}, {location.admin1}</span>
                                <span>{location.admin2}, {location.country}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            {hasSearched && results.length === 0 && (
                <div className='search-empty' role='status'>
                    <p>No locations found. Try adjusting your search:</p>
                    <ul>
                        <li>Enter at least two characters. </li>
                        <li>Add a country or state/region after a comma such as “Paris, France” or “Los Angeles, California”.</li>
                    </ul>
                </div>
            )}
        </section>
        </>
    );
}
