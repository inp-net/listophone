import { CHURROS_BOT_TOKEN } from '$app/env/private';

export async function query(query: string, variables: any): Promise<any> {
	const response = await fetch('https://churros.inpt.fr/graphql', {
		method: 'POST',
		body: JSON.stringify({ query, variables }),
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${CHURROS_BOT_TOKEN}`
		}
	});
	const body = await response.json();

	if (!response.ok || 'errors' in body) {
		console.error(
			`Churros GraphQL request failed: ${response.status} ${response.statusText}`,
			body.errors
		);
		throw new Error('Churros GraphQL request failed');
	}

	return body;
}
