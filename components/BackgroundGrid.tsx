// BACKGROUND GRID - Yvonne Liang

import styled from "styled-components";
import type { UnsplashPhoto } from "../type";

interface Props {
    photos: UnsplashPhoto[];
    selectedImage: UnsplashPhoto | null;
    onSelect: (photo: UnsplashPhoto) => void;
}

const PhotoGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 8px;
    width: 100%;
`;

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
