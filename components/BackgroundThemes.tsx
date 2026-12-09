// BACKGROUND THEMES - Yvonne Liang
import { THEMES } from "./ThemeOptions";
import styled from "styled-components";

// Defines the props passed into the BackgroundThemes component
interface Props {
    // Stores the currently selected theme
    theme: string;
    onThemeChange: (query: string) => void;
}
// Styles the theme selection buttons
const StyledButton = styled.button`
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
    color: #A65D73;
    border: none;
    border-radius: 5px;
    padding: 1%;
    margin: 1%;
    cursor: pointer;

    &:hover {
        background-color: #191970;
        color: white;
    }

    &:active {
        background-color: black;
        color: white;
    }
`

//Allow users to select the themes
export default function BackgroundThemes({
                                             theme,
                                             onThemeChange,
                                         }: Props) {
    return (
        <div className="theme-list">
            {THEMES.map((item) => (
                <StyledButton
                    key={item.query}
                    className={theme === item.query ? "active" : ""}
                    onClick={() => onThemeChange(item.query)}
                >
                    {item.label}
                </StyledButton>
            ))}
        </div>
    );
}
