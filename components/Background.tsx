import { useState } from "react";
import styled from "styled-components";
import type { UnsplashPhoto } from "../type";
import BackgroundGallery from "./BackgroundGallery";

const BackgroundLayer = styled.div<{ $image: string | null }>`
    position: fixed;
    inset: 0;
    z-index: -1;
    background: ${({ $image }) =>
        $image
            ? `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url(${$image}) center/cover no-repeat`
            : "linear-gradient(135deg, #f5f7fa, #c3cfe2)"};
`;

const GalleryContainer = styled.div`
    max-width: 960px;
`;

const AtmosphereButton = styled.button`
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
    color: #A65D73;
    display: block;
    margin: 1rem auto 0;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 5px;
    cursor: pointer;

    &:hover {
        background-color: #191970;
        color: white;
    }

    &:active {
        background-color: black;
        color: white;
    }
`;

export default function Background() {
    const [selectedImage, setSelectedImage] = useState<UnsplashPhoto | null>(
        null
    );
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);

    return (
        <>
            <BackgroundLayer $image={selectedImage?.image ?? null} aria-hidden="true" />
            <GalleryContainer>
                {isGalleryOpen ? (
                    <BackgroundGallery
                        selectedImage={selectedImage}
                        onSelect={(photo) => {
                            setSelectedImage(photo);
                            setIsGalleryOpen(false);
                        }}
                    />
                ) : (
                    <AtmosphereButton onClick={() => setIsGalleryOpen(true)}>
                        Atmosphere
                    </AtmosphereButton>
                )}
            </GalleryContainer>
        </>
    );
}
