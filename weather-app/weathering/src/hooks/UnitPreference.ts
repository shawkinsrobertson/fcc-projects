import { useState } from "react";

export default function useUnitPreference() {
    const [unitPreference, setUnitPreference] = useState<"metric" | "imperial">(() => {
        const storedPreference = localStorage.getItem("unitPreference");
        if (storedPreference === "metric" || storedPreference === "imperial") {
            return storedPreference;
        }
        return "metric";
    });

    const toggleUnitPreference = () => {
        const newPreference = unitPreference === "metric" ? "imperial" : "metric";
        setUnitPreference(newPreference);
        localStorage.setItem("unitPreference", newPreference);
    };

    return { unitPreference, toggleUnitPreference };
}