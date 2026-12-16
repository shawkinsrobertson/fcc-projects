declare module "weather-icons-react" {
	export type WeatherIconProps = {
		size?: number | string;
		color?: string;
		className?: string;
		style?: import("react").CSSProperties;
		children?: import("react").ReactNode;
	};

	export const WiCloudy: import("react").ComponentType<WeatherIconProps>;
	export const WiDayCloudy: import("react").ComponentType<WeatherIconProps>;
	export const WiDayFog: import("react").ComponentType<WeatherIconProps>;
	export const WiDaySunny: import("react").ComponentType<WeatherIconProps>;
	export const WiDaySunnyOvercast: import("react").ComponentType<WeatherIconProps>;
	export const WiFog: import("react").ComponentType<WeatherIconProps>;
	export const WiHail: import("react").ComponentType<WeatherIconProps>;
	export const WiRain: import("react").ComponentType<WeatherIconProps>;
	export const WiRainMix: import("react").ComponentType<WeatherIconProps>;
	export const WiRainWind: import("react").ComponentType<WeatherIconProps>;
	export const WiShowers: import("react").ComponentType<WeatherIconProps>;
	export const WiSleet: import("react").ComponentType<WeatherIconProps>;
	export const WiSnow: import("react").ComponentType<WeatherIconProps>;
	export const WiSnowWind: import("react").ComponentType<WeatherIconProps>;
	export const WiSnowflakeCold: import("react").ComponentType<WeatherIconProps>;
	export const WiSprinkle: import("react").ComponentType<WeatherIconProps>;
	export const WiStormShowers: import("react").ComponentType<WeatherIconProps>;
	export const WiThunderstorm: import("react").ComponentType<WeatherIconProps>;
	export const WiSunrise: import("react").ComponentType<WeatherIconProps>;
	export const WiSunset: import("react").ComponentType<WeatherIconProps>;
	export const WiMoonrise: import("react").ComponentType<WeatherIconProps>;
	export const WiMoonset: import("react").ComponentType<WeatherIconProps>;
}
