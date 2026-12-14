import { Accessibility as AccessibilityIcon, Contrast, Type } from "lucide-react";
import WindowWrapper from "#constants/hoc/WindowWrapper.jsx";
import { WindowControls } from "#components/index.js";

const preferences = [
    {
        key: "highContrast",
        title: "High contrast",
        description: "Strengthen text and interface contrast.",
        icon: Contrast,
    },
    {
        key: "reducedMotion",
        title: "Reduce motion",
        description: "Minimize decorative transitions and animations.",
        icon: AccessibilityIcon,
    },
    {
        key: "largerText",
        title: "Larger text",
        description: "Increase the interface text size.",
        icon: Type,
    },
];

const Accessibility = ({ preferences: settings, onChange }) => (
    <>
        <div id="window-header">
            <WindowControls target="accessibility" />
            <h2>Accessibility</h2>
        </div>
        <section className="accessibility-window">
            <p className="eyebrow"><AccessibilityIcon size={14} /> MAKE THIS SPACE YOURS</p>
            <h3>Comfort settings</h3>
            <p className="accessibility-description">These preferences apply to the whole portfolio for this visit.</p>
            <div className="accessibility-options">
                {preferences.map(({ key, title, description, icon: Icon }) => (
                    <label key={key} className="accessibility-option">
                        <span className="accessibility-option-icon"><Icon size={18} /></span>
                        <span className="accessibility-option-copy">
                            <strong>{title}</strong>
                            <span>{description}</span>
                        </span>
                        <input
                            type="checkbox"
                            checked={settings[key]}
                            onChange={(event) => onChange((current) => ({
                                ...current,
                                [key]: event.target.checked,
                            }))}
                        />
                    </label>
                ))}
            </div>
            <p className="accessibility-note">The desktop apps use keyboard-accessible buttons and labels. Press Tab to move through controls and Enter or Space to activate them.</p>
        </section>
    </>
);

export default WindowWrapper(Accessibility, "accessibility");
