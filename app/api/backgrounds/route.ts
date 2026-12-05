//UNSPLASH API CONNECTION - Yvonne Liang
import type { NextRequest } from 'next/server';
import type { UnsplashSearchResult } from '@/type';

const DEFAULT_QUERY = 'forest';

export async function GET(request: NextRequest) {
    const query = request.nextUrl.searchParams.get('query')?.trim();
    const accessKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!accessKey) {
        return Response.json(
            { error: 'Unsplash access key is not configured.' },
            { status: 500 },
        );
    }

    try {
        const unsplashUrl = new URL('https://api.unsplash.com/search/photos');
        unsplashUrl.searchParams.set('query', query || DEFAULT_QUERY);
        unsplashUrl.searchParams.set('orientation', 'landscape');
        unsplashUrl.searchParams.set('per_page', '8');

        const response = await fetch(unsplashUrl, {
            headers: { Authorization: `Client-ID ${accessKey}` },
        });

        if (!response.ok) {
            return Response.json(
                { error: 'Failed to fetch backgrounds from Unsplash.' },
                { status: response.status },
            );
        }

        const data: { results: UnsplashSearchResult[] } = await response.json();

        return Response.json({ results: data.results });
    } catch {
        return Response.json(
            { error: 'Unable to fetch backgrounds right now.' },
            { status: 502 },
        );
    }
}
