import { fetchWeatherApi } from "openmeteo";

//get user's location
//if user does not allow location, take user input and convert to lat and long

const params = {
	latitude: 52.52,
	longitude: 13.41,
	daily: ["temperature_2m_max", "temperature_2m_min", "uv_index_max", "wind_speed_10m_max", "wind_gusts_10m_max", "wind_direction_10m_dominant", "sunrise", "sunset", "daylight_duration", "moonrise", "moonset", "moon_phase", "precipitation_sum"],
	hourly: ["temperature_2m", "relative_humidity_2m", "dew_point_2m", "apparent_temperature", "precipitation_probability", "precipitation", "visibility", "wind_speed_10m", "wind_direction_10m", "wind_gusts_10m", "temperature_180m", "uv_index", "is_day"],
	models: "best_match",
	current: ["temperature_2m", "relative_humidity_2m", "apparent_temperature", "is_day", "wind_speed_10m", "wind_direction_10m", "wind_gusts_10m", "precipitation"],
};
const url = "https://api.open-meteo.com/v1/forecast";
const responses = await fetchWeatherApi(url, params);

// Process first location. Add a for-loop for multiple locations or weather models
const response = responses[0];

// Attributes for timezone and location
const latitude = response.latitude();
const longitude = response.longitude();
const elevation = response.elevation();
const utcOffsetSeconds = response.utcOffsetSeconds();

console.log(
	`\nCoordinates: ${Math.abs(latitude)}°${latitude < 0 ? 'S' : 'N'} ${Math.abs(longitude)}°${longitude < 0 ? 'W' : 'E'}`,
	`\nElevation: ${elevation}m asl`,
	`\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
);

const current = response.current()!;
const hourly = response.hourly()!;
const daily = response.daily()!;

// Define Int64 variables so they can be processed accordingly
const sunrise = daily.variables(6)!;
const sunset = daily.variables(7)!;
const moonrise = daily.variables(9)!;
const moonset = daily.variables(10)!;

// Days without a moonrise or moonset return this value instead of a timestamp
const missingInt64 = 9223372036854775807n;

// Note: The order of weather variables in the URL query and the indices below need to match!
const weatherData = {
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
	},
	hourly: {
		time: Array.from(
			{ length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() }, 
			(_ , i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000)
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
	},
	daily: {
		time: Array.from(
			{ length: (Number(daily.timeEnd()) - Number(daily.time())) / daily.interval() }, 
			(_ , i) => new Date((Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) * 1000)
		),
		temperature_2m_max: daily.variables(0)!.valuesArray(),
		temperature_2m_min: daily.variables(1)!.valuesArray(),
		uv_index_max: daily.variables(2)!.valuesArray(),
		wind_speed_10m_max: daily.variables(3)!.valuesArray(),
		wind_gusts_10m_max: daily.variables(4)!.valuesArray(),
		wind_direction_10m_dominant: daily.variables(5)!.valuesArray(),
		// Map Int64 values to according structure
		sunrise: [...Array(sunrise.valuesInt64Length())].map(
			(_ , i) => new Date((Number(sunrise.valuesInt64(i)) + utcOffsetSeconds) * 1000)
		),
		// Map Int64 values to according structure
		sunset: [...Array(sunset.valuesInt64Length())].map(
			(_ , i) => new Date((Number(sunset.valuesInt64(i)) + utcOffsetSeconds) * 1000)
		),
		daylight_duration: daily.variables(8)!.valuesArray(),
		// Map Int64 values to according structure
		moonrise: [...Array(moonrise.valuesInt64Length())].map(
			(_ , i) => {
				const value = moonrise.valuesInt64(i)!;
				return value === missingInt64 ? null : new Date((Number(value) + utcOffsetSeconds) * 1000);
			}
		),
		// Map Int64 values to according structure
		moonset: [...Array(moonset.valuesInt64Length())].map(
			(_ , i) => {
				const value = moonset.valuesInt64(i)!;
				return value === missingInt64 ? null : new Date((Number(value) + utcOffsetSeconds) * 1000);
			}
		),
		moon_phase: daily.variables(11)!.valuesArray(),
		precipitation_sum: daily.variables(12)!.valuesArray(),
	},
};

// The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
console.log(
	`\nCurrent time: ${weatherData.current.time}\n`,
	`\nCurrent temperature_2m: ${weatherData.current.temperature_2m}`,
	`\nCurrent relative_humidity_2m: ${weatherData.current.relative_humidity_2m}`,
	`\nCurrent apparent_temperature: ${weatherData.current.apparent_temperature}`,
	`\nCurrent is_day: ${weatherData.current.is_day}`,
	`\nCurrent wind_speed_10m: ${weatherData.current.wind_speed_10m}`,
	`\nCurrent wind_direction_10m: ${weatherData.current.wind_direction_10m}`,
	`\nCurrent wind_gusts_10m: ${weatherData.current.wind_gusts_10m}`,
	`\nCurrent precipitation: ${weatherData.current.precipitation}`,
);
console.log("\nHourly data:\n", weatherData.hourly)
console.log("\nDaily data:\n", weatherData.daily)
