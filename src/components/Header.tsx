// Header Display Component -Lucca
import styled from "styled-components";
import Background from "./Background.tsx";

// Displays the Header and Background button inline on the topbar
const HeaderBar = styled.header` 
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 30px;
    background-color: #FDF5E6;
    border-bottom: 2px solid #D5CBBD;
    width: 100%;
    box-sizing: border-box;
`;

// Styling for the header text
const StyledTitle = styled.h1`
    margin: 0;
    font-size: calc(20px + 2vw);
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
    font-weight: bold;
    color: #A65D73;
`;

export default function Header() {
    return (
        <HeaderBar>
            <StyledTitle>Pawmodoro</StyledTitle>
            <Background/>
        </HeaderBar>
    );
}