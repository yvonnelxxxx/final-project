// BACKGROUND GRID - Yvonne Liang

import styled from "styled-components";
import type { UnsplashPhoto } from "../type";

// Defines the props passed into the BackgroundGrid component
interface Props {
    // Array of background photos retrieved from the API
    photos: UnsplashPhoto[];
    // The background image currently selected by the user
    selectedImage: UnsplashPhoto | null;
    // Callback function: passes the clicked photo back to the parent component
    onSelect: (photo: UnsplashPhoto) => void;
}

// Responsive grid layout for displaying background photos
const PhotoGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 8px;
    width: 100%;
`;

// Styles each photo as a clickable button
const PhotoCard = styled.button`
    display: block;
    padding: 0;
    border: none;
    background: none;

    img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
    }
`;

//Display background images and allow users to select+display
export default function BackgroundGrid({
                                           photos,
                                           onSelect,
                                       }: Props) {
    return (
        <PhotoGrid>
            {photos.map((photo) => (
                <PhotoCard
                    key={photo.id}
                    onClick={() => onSelect(photo)}
                >
                    <img
                        src={photo.thumbnail}
                        alt={photo.description ?? "Pomodoro background"}
                        loading="lazy"
                    />
                </PhotoCard>
            ))}
        </PhotoGrid>
    );
}
