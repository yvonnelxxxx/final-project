// BACKGROUND GALLERY - Yvonne Liang
import { useEffect, useState } from "react";
import type { UnsplashPhoto, UnsplashSearchResponse } from "../type";
import { toPhoto } from "../type";
import styled from "styled-components";
import BackgroundThemes from "./BackgroundThemes";
import { THEMES } from "./ThemeOptions";
import BackgroundGrid from "./BackgroundGrid";
// Defines the props passed into the BackgroundGallery component
interface Props {
    selectedImage: UnsplashPhoto | null;
    onSelect: (photo: UnsplashPhoto) => void;
}
// Styles the main gallery container
const StyledDiv = styled.div`
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
    color: #525252;
    font-size: calc(2px + 1vw);
    background-color: #FDF5E6;
    border-radius: 5px;
    padding: 1%;
`
// BackgroundGallery component allows users to browse and select background images based on different themes
export default function BackgroundGallery({
                                              selectedImage,
                                              onSelect,
                                          }: Props) {
    // Stores the list of background photos retrieved from the API
    const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
    // Stores the currently selected theme
    const [theme, setTheme] = useState(THEMES[0].query);
    // Tracks whether background images are currently being loaded
    const [loading, setLoading] = useState(false);
    // Stores an error message if the API request fails
    const [error, setError] = useState("");

    // Fetch images whenever the selected theme changes
    useEffect(() => {
        const controller = new AbortController();
        // Asynchronously requests background images from the API
        async function fetchPhotos() {
            setLoading(true);
            setError("");

            try {
                // GET request to the backgrounds API using the selected theme as the search query
                const response = await fetch(
                    `/api/backgrounds?query=${encodeURIComponent(theme)}`,
                    { signal: controller.signal }
                );
                // Checks whether the API request was successful
                if (!response.ok) {
                    throw new Error("Failed to fetch backgrounds");
                }
                // Checks that the API response contains JSON data
                const contentType = response.headers.get("content-type") ?? "";

                if (!contentType.includes("application/json")) {
                    throw new Error(
                        "Backgrounds are unavailable. Start the API server or configure the /api/backgrounds route."
                    );
                }
                // Converts the API response into the expected UnsplashSearchResponse
                const data: UnsplashSearchResponse = await response.json();

                // Limits the results to the first 8 photos
                setPhotos(data.results.slice(0, 8).map(toPhoto));
            } catch (err) {
                // Displays an error message if the request fails
                if (err instanceof Error && err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                // Stops the loading indicator only if the request has not been cancelled
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        // Starts fetching background images for the selected theme
        fetchPhotos();
        // Cancels the active request when the theme changes or the component is removed.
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
