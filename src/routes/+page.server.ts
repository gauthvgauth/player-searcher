import { getInitialPlayers } from '$lib/server';

/** @type {import('./$types').PageServerLoad} */
export const load = (() => {
    const players = getInitialPlayers();

    return {
        players
    };
});