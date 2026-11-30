const url = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchLocations(name: string) {
    const params = new URLSearchParams({
        name,
        count: '10',
    });
    const response = await fetch(`${url}?${params.toString()}`);

    if (!response.ok) {
        throw new Error(`Location search failed: ${response.statusText}`);
    }

    return response.json();
}
