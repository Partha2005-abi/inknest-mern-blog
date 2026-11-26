const apiBaseUrl = import.meta.env.VITE_BACKEND_URL || ''

async function parseResponse(res) {
    if (!res.ok) throw new Error(`Request failed (${res.status})`)
    return res.json()
}

export const getPosts = async (queryParams) => {
    const res = await fetch(`${apiBaseUrl}/posts?${new URLSearchParams(queryParams)}`)
    return parseResponse(res)
}

export const createPost = async (post) => {
    const res = await fetch(`${apiBaseUrl}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
    })
    return parseResponse(res)
}
