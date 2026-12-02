// BACKGROUND - Yvonne Liang
interface ApiRequest {
    query: {
        query?: string | string[];
    };
}

interface ApiResponse {
    status(statusCode: number): ApiResponse;
    json(body: unknown): void;
}

export default async function handler(
    request: ApiRequest,
    response: ApiResponse
) {
    const query = Array.isArray(request.query.query)
        ? request.query.query[0]
        : request.query.query;
    const key = process.env.UNSPLASH_ACCESS_KEY;
    //error handling
    if (!query || !key) {
        return response.status(400).json({ error: "Missing query or API key" });
    }
    try {
        //fetch for result
        const result = await fetch(
            `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=4&orientation=landscape`,
            { headers: { Authorization: `Client-ID ${key}` } }// API returns 6 background image result
        );

        if (!result.ok) throw new Error();
        response.status(200).json(await result.json());
    } catch {
        response.status(502).json({ error: "Failed to fetch backgrounds" });
    }
}
