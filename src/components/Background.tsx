import { useState } from "react";
import styled from "styled-components";
import type { UnsplashPhoto } from "../../type";
import BackgroundGallery from "./BackgroundGallery";

const BackgroundLayer = styled.div<{ image: string | null }>`
    position: fixed;
    inset: 0;
    z-index: -1;
    background: ${({ image }) =>
        image
            ? `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url(${image}) center/cover no-repeat`
            : "linear-gradient(135deg, #f5f7fa, #c3cfe2)"};
`;

const GalleryContainer = styled.div`
    margin: 3rem auto 0;
    max-width: 960px;
    padding: 0 1.5rem;
`;

export default function Background() {
    const [selectedImage, setSelectedImage] = useState<UnsplashPhoto | null>(
        null
    );

    return (
        <>
            <BackgroundLayer image={selectedImage?.image ?? null} aria-hidden="true" />
            <GalleryContainer>
                <BackgroundGallery
                    selectedImage={selectedImage}
                    onSelect={setSelectedImage}
                />
            </GalleryContainer>
        </>
    );
}
