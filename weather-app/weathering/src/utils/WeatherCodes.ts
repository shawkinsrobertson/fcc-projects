import type { ComponentType } from "react";
import {
	WiCloudy,
	WiDayCloudy,
	WiDayFog,
	WiDaySunny,
	WiDaySunnyOvercast,
	WiFog,
	WiHail,
	WiRain,
	WiRainMix,
	WiRainWind,
	WiShowers,
	WiSleet,
	WiSnow,
	WiSnowWind,
	WiSnowflakeCold,
	WiSprinkle,
	WiStormShowers,
	WiThunderstorm,
} from "weather-icons-react";

export type WeatherIcon = ComponentType<{
	size?: number | string;
	color?: string;
	className?: string;
}>;

export type WeatherCode = {
	code: number;
	description: string;
	icon: WeatherIcon;
};

export const weatherCodes: WeatherCode[] = [
	{ code: 0, description: "Clear sky", icon: WiDaySunny },
	{ code: 1, description: "Mainly clear", icon: WiDaySunnyOvercast },
	{ code: 2, description: "Partly cloudy", icon: WiDayCloudy },
	{ code: 3, description: "Overcast", icon: WiCloudy },
	{ code: 45, description: "Fog", icon: WiDayFog },
	{ code: 48, description: "Depositing rime fog", icon: WiFog },
	{ code: 51, description: "Light drizzle", icon: WiSprinkle },
	{ code: 53, description: "Moderate drizzle", icon: WiSprinkle },
	{ code: 55, description: "Dense drizzle", icon: WiSprinkle },
	{ code: 56, description: "Light freezing drizzle", icon: WiSleet },
	{ code: 57, description: "Dense freezing drizzle", icon: WiSleet },
	{ code: 61, description: "Slight rain", icon: WiRain },
	{ code: 63, description: "Moderate rain", icon: WiRain },
	{ code: 65, description: "Heavy rain", icon: WiRainWind },
	{ code: 66, description: "Light freezing rain", icon: WiRainMix },
	{ code: 67, description: "Heavy freezing rain", icon: WiRainMix },
	{ code: 71, description: "Slight snowfall", icon: WiSnow },
	{ code: 73, description: "Moderate snowfall", icon: WiSnow },
	{ code: 75, description: "Heavy snowfall", icon: WiSnowWind },
	{ code: 77, description: "Snow grains", icon: WiSnowflakeCold },
	{ code: 80, description: "Slight rain showers", icon: WiShowers },
	{ code: 81, description: "Moderate rain showers", icon: WiShowers },
	{ code: 82, description: "Violent rain showers", icon: WiStormShowers },
	{ code: 85, description: "Slight snow showers", icon: WiSnow },
	{ code: 86, description: "Heavy snow showers", icon: WiSnowWind },
	{ code: 95, description: "Thunderstorm", icon: WiThunderstorm },
	{ code: 96, description: "Thunderstorm with slight hail", icon: WiHail },
	{ code: 97, description: "Heavy thunderstorm", icon: WiThunderstorm },
	{ code: 99, description: "Thunderstorm with heavy hail", icon: WiHail },
];