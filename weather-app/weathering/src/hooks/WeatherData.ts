import { fetchWeatherApi } from "openmeteo";
import { useState, useEffect } from "react";

type Coordinates = {
	latitude: number;
	longitude: number;
};

type ForecastResponse = Awaited<ReturnType<typeof fetchWeatherApi>>[number];

function buildWeatherData(response: ForecastResponse) {
	const utcOffsetSeconds = response.utcOffsetSeconds();
	const current = response.current()!;
	const hourly = response.hourly()!;
	const daily = response.daily()!;

	const sunrise = daily.variables(6)!;
	const sunset = daily.variables(7)!;
	const moonrise = daily.variables(9)!;
	const moonset = daily.variables(10)!;
	const missingInt64 = 9223372036854775807n;

	return {
		current: {
			time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
			temperature_2m: current.variables(0)!.value(),
			relative_humidity_2m: current.variables(1)!.value(),
			apparent_temperature: current.variables(2)!.value(),
			is_day: current.variables(3)!.value(),
			wind_speed_10m: current.variables(4)!.value(),
			wind_direction_10m: current.variables(5)!.value(),
			wind_gusts_10m: current.variables(6)!.value(),
			precipitation: current.variables(7)!.value(),
			rain: current.variables(8)!.valuesArray(),
			showers: current.variables(9)!.valuesArray(),
			snowfall: current.variables(10)!.valuesArray(),
			
		},
		hourly: {
			time: Array.from(
				{ length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() },
				(_, i) =>
					new Date(
						(Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000,
					),
			),
			temperature_2m: hourly.variables(0)!.valuesArray(),
			relative_humidity_2m: hourly.variables(1)!.valuesArray(),
			dew_point_2m: hourly.variables(2)!.valuesArray(),
			apparent_temperature: hourly.variables(3)!.valuesArray(),
			precipitation_probability: hourly.variables(4)!.valuesArray(),
			precipitation: hourly.variables(5)!.valuesArray(),
			visibility: hourly.variables(6)!.valuesArray(),
			wind_speed_10m: hourly.variables(7)!.valuesArray(),
			wind_direction_10m: hourly.variables(8)!.valuesArray(),
			wind_gusts_10m: hourly.variables(9)!.valuesArray(),
			temperature_180m: hourly.variables(10)!.valuesArray(),
			uv_index: hourly.variables(11)!.valuesArray(),
			is_day: hourly.variables(12)!.valuesArray(),
			weather_code: hourly.variables(13)!.valuesArray(),
			rain: current.variables(14)!.valuesArray(),
			showers: current.variables(15)!.valuesArray(),
			snowfall: current.variables(16)!.valuesArray(),
		},
		daily: {
			time: Array.from(
				{ length: (Number(daily.timeEnd()) - Number(daily.time())) / daily.interval() },
				(_, i) =>
					new Date(
						(Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) * 1000,
					),
			),
			temperature_2m_max: daily.variables(0)!.valuesArray(),
			temperature_2m_min: daily.variables(1)!.valuesArray(),
			uv_index_max: daily.variables(2)!.valuesArray(),
			wind_speed_10m_max: daily.variables(3)!.valuesArray(),
			wind_gusts_10m_max: daily.variables(4)!.valuesArray(),
			wind_direction_10m_dominant: daily.variables(5)!.valuesArray(),
			sunrise: [...Array(sunrise.valuesInt64Length())].map(
				(_, i) =>
					new Date((Number(sunrise.valuesInt64(i)) + utcOffsetSeconds) * 1000),
			),
			sunset: [...Array(sunset.valuesInt64Length())].map(
				(_, i) =>
					new Date((Number(sunset.valuesInt64(i)) + utcOffsetSeconds) * 1000),
			),
			daylight_duration: daily.variables(8)!.valuesArray(),
			moonrise: [...Array(moonrise.valuesInt64Length())].map((_, i) => {
				const value = moonrise.valuesInt64(i)!;
				return value === missingInt64
					? null
					: new Date((Number(value) + utcOffsetSeconds) * 1000);
			}),
			moonset: [...Array(moonset.valuesInt64Length())].map((_, i) => {
				const value = moonset.valuesInt64(i)!;
				return value === missingInt64
					? null
					: new Date((Number(value) + utcOffsetSeconds) * 1000);
			}),
			moon_phase: daily.variables(11)!.valuesArray(),
			precipitation_sum: daily.variables(12)!.valuesArray(),
		},
	};
}

type WeatherData = ReturnType<typeof buildWeatherData>;

export default function useWeatherData(coordinates: Coordinates | null) {
	const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);
	const latitude = coordinates?.latitude;
	const longitude = coordinates?.longitude;

	useEffect(() => {
		if (latitude === undefined || longitude === undefined) {
			return;
		}

		const loadWeather = async () => {
			setLoading(true);
			setError(null);

			try {
				const params = {
					latitude,
					longitude,
					timezone: "auto",
					forecast_days: 14,
					daily: ["temperature_2m_max", "temperature_2m_min", "uv_index_max", "wind_speed_10m_max", "wind_gusts_10m_max", "wind_direction_10m_dominant", "sunrise", "sunset", "daylight_duration", "moonrise", "moonset", "moon_phase", "precipitation_sum"],
					hourly: ["temperature_2m", "relative_humidity_2m", "dew_point_2m", "apparent_temperature", "precipitation_probability", "precipitation", "visibility", "wind_speed_10m", "wind_direction_10m", "wind_gusts_10m", "temperature_180m", "uv_index", "is_day", "weather_code", "rain", "showers", "snowfall"],
					models: "best_match",
					current: ["temperature_2m", "relative_humidity_2m", "apparent_temperature", "is_day", "wind_speed_10m", "wind_direction_10m", "wind_gusts_10m", "precipitation", "rain", "showers", "snowfall"],
				};
				const responses = await fetchWeatherApi(
					"https://api.open-meteo.com/v1/forecast",
					params,
				);
				const response = responses[0];

				setWeatherData(buildWeatherData(response));
			} catch (requestError) {
				setError(
					requestError instanceof Error
						? requestError
						: new Error("Unable to fetch weather data"),
				);
			} finally {
				setLoading(false);
			}
		};

		void loadWeather();
	}, [latitude, longitude]);

	console.log(weatherData);

	return { weatherData, loading: coordinates === null || loading, error };
}
