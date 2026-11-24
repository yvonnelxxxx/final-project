export const THEMES = [
    { label: "Cozy", query: "cozy desk warm lighting" },
    { label: "Nature", query: "misty forest landscape" },
    { label: "Rainy", query: "rainy window coffee shop" },
    { label: "Minimal", query: "minimalist workspace aesthetic" },
    { label: "Dark Academia", query: "dark academia library" },
    { label: "Ocean", query: "calm ocean landscape" },
];

interface Props {
    theme: string;
    onThemeChange: (query: string) => void;
}

export default function BackgroundThemes({
                                             theme,
                                             onThemeChange,
                                         }: Props) {
    return (
        <div className="theme-list">
            {THEMES.map((item) => (
                <button
                    key={item.query}
                    className={theme === item.query ? "active" : ""}
                    onClick={() => onThemeChange(item.query)}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}
