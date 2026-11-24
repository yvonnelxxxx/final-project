
import { useEffect, useState } from "react";
import type { UnsplashPhoto, UnsplashSearchResponse } from "../../type";
import { toPhoto } from "../../type";

import BackgroundThemes, { THEMES } from "./BackgroundThemes";
import BackgroundGrid from "./BackgroundGrid";

interface Props {
    selectedImage: UnsplashPhoto | null;
    onSelect: (photo: UnsplashPhoto) => void;
}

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

                const data: UnsplashSearchResponse = await response.json();

                setPhotos(data.results.map(toPhoto));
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
        <section className="background-gallery">
            <h2>Choose your atmosphere</h2>
            <p>Find a background that helps you focus.</p>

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
        </section>
    );
}