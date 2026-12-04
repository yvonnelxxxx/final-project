// TYPES - Yvonne Liang
export interface UnsplashPhoto {
    id: string;
    image: string;
    thumbnail: string;
    description: string | null;
    photographer: string;
    photographerUrl: string;
    photoUrl: string;
    downloadLocation: string;
}

export interface UnsplashSearchResult {
    id: string;
    description: string | null;
    alt_description: string | null;
    urls: {
        full: string;
        small: string;
    };
    user: {
        name: string;
        links: {
            html: string;
        };
    };
    links: {
        html: string;
        download_location: string;
    };
}

export interface UnsplashSearchResponse {
    results: UnsplashSearchResult[];
}

export function toPhoto(
    result: UnsplashSearchResult
): UnsplashPhoto {
    return {
        id: result.id,
        image: result.urls.full,
        thumbnail: result.urls.small,
        description:
            result.description ?? result.alt_description,
        photographer: result.user.name,
        photographerUrl: result.user.links.html,
        photoUrl: result.links.html,
        downloadLocation: result.links.download_location,
    };
}