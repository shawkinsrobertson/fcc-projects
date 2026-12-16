import './UnitToggle.css';

type Props = {
    unitPreference: "metric" | "imperial";
    onToggle: () => void;
};

export default function UnitToggle({ unitPreference, onToggle }: Props) {
    return (
        <button
            type="button"
            className="unit-toggle"
            onClick={onToggle}
            aria-label={`Switch to ${unitPreference === "metric" ? "imperial" : "metric"} units`}
            title={`Switch to ${unitPreference === "metric" ? "imperial" : "metric"} units`}
        >
            <span className={unitPreference === "metric" ? "active" : ""}>Metric</span>
            <span className={unitPreference === "imperial" ? "active" : ""}>Imperial</span>
        </button>
    );
}