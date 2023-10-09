import { search } from '$lib/server'

/** @type {import('./$types').RequestHandler} */
export function GET({ url }) {
    // console.log(url);
	const term = String(url.searchParams.get('search') ?? '');

    let players = search(term);
	return new Response(JSON.stringify(players));
}