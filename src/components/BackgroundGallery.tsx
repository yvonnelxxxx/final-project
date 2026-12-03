// BACKGROUND GALLERY - Yvonne Liang
import { useEffect, useState } from "react";
import type { UnsplashPhoto, UnsplashSearchResponse } from "../../type";
import { toPhoto } from "../../type";
import styled from "styled-components";
import BackgroundThemes from "./BackgroundThemes";
import { THEMES } from "./ThemeOptions";
import BackgroundGrid from "./BackgroundGrid";

interface Props {
    selectedImage: UnsplashPhoto | null;
    onSelect: (photo: UnsplashPhoto) => void;
}
const StyledDiv = styled.div`
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
    color: #525252;
    font-size: calc(2px + 1vw);
    background-color: #FDF5E6;
    border-radius: 5px;
    padding: 1%;
`
export default function BackgroundGallery({
                                              selectedImage,
                                              onSelect,
                                          }: Props) {
    const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
    const [theme, setTheme] = useState(THEMES[0].query);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch images whenever the selected theme changes
    useEffect(() => {
        const controller = new AbortController();

        async function fetchPhotos() {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(
                    `/api/backgrounds?query=${encodeURIComponent(theme)}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch backgrounds");
                }

                const contentType = response.headers.get("content-type") ?? "";

                if (!contentType.includes("application/json")) {
                    throw new Error(
                        "Backgrounds are unavailable. Start the API server or configure the /api/backgrounds route."
                    );
                }

                const data: UnsplashSearchResponse = await response.json();

                setPhotos(data.results.slice(0, 8).map(toPhoto));
            } catch (err) {
                if (err instanceof Error && err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        fetchPhotos();
        return () => controller.abort();
    }, [theme]);

    return (
        <StyledDiv>
            <h3>Atmosphere</h3>
            <p>Choose a background that helps you focus.</p>
            {/* Theme selection */}
            <BackgroundThemes
                theme={theme}
                onThemeChange={setTheme}
            />
            {/* Loading state */}
            {loading && <p>Loading backgrounds...</p>}
            {/* Error state */}
            {error && <p className="error">{error}</p>}
            {/* Image gallery */}
            {!loading && !error && (
                <>
                    <BackgroundGrid
                        photos={photos}
                        selectedImage={selectedImage}
                        onSelect={onSelect}
                    />

                    {photos.length === 0 && (
                        <p>No backgrounds found.</p>
                    )}
                </>
            )}
        </StyledDiv>
    );
}
