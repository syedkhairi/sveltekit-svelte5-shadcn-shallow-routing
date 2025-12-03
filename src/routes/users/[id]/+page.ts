import type { PageLoad } from './$types';
import type { User } from '$lib/types';

export const load = (async ({ params }) => {
    async function getUser(id: string) {
		const res = await fetch(`https://dummyjson.com/users/${id}`);
		const data = await res.json();
		return data as User;
	}

	return {
		user: await getUser(params.id)
	};
}) satisfies PageLoad;