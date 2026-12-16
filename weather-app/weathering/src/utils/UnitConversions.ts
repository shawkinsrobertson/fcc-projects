export function celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9 / 5) + 32;
}

export function kphToMph(kph: number): number {
    return kph * 0.621371;
}

export function secondsToHrMin(day: number | undefined, seconds?: Float32Array | null): string {
    if (day === undefined || !seconds?.length) return 'N/A';
    const totalSeconds = seconds[day];
    const hours = Math.trunc(totalSeconds / 3600);
    const minutes = Math.trunc((totalSeconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
}

export function determineMoonPhase(yesterday: number, today: number): string {
    let transition;
    let otherPhase;
    if(yesterday === undefined || today === undefined) return 'N/A';
    if(today === 0) return `new`;
    if(today === 1) return `full`;
    if(today === 0.25) return 'first quarter';
    if(today === 0.75) return 'last quarter';
    if(today < 0.25 && today > 0) {
        otherPhase = 'crescent';
    } else if(today > 0.5 && today < 1) {
        otherPhase = 'gibbeous';
    };

    if(yesterday < today) {
        transition = 'waxing';
    } else {
        transition = 'waning'
    };
    return `${transition} ${otherPhase}`;
}

export function mmToInches(mm: number): number {
    return mm * 0.0393701;
};

export function formatPrecipitation(mm: number, unitPreference: "metric" | "imperial"): string {
    const value = unitPreference === "imperial" ? mmToInches(mm) : mm;
    const unit = unitPreference === "imperial" ? "in" : "mm";
    return `${round(value, 2)} ${unit}`;
}

export function round(value: number, decimals = 0): number {
    const factor = 10 ** decimals;
    return Math.round(value * factor) / factor;
}

export function formatTemperature(celsius: number, unitPreference: "metric" | "imperial"): string {
    const value = unitPreference === "imperial" ? celsiusToFahrenheit(celsius) : celsius;
    const unit = unitPreference === "imperial" ? "f" : "c";
    return `${round(value)}°${unit.toUpperCase()}`;
}

export function formatWindSpeed(kph: number, unitPreference: "metric" | "imperial"): string {
    const value = unitPreference === "imperial" ? kphToMph(kph) : kph;
    const unit = unitPreference === "imperial" ? "mph" : "kph";
    return `${round(value)} ${unit}`;
}