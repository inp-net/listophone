import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_LISTE0_UID, PUBLIC_LISTE1_UID } from '$app/env/public';
import { Listophone } from '#lib/utils/listophone.ts';
import type { Liste } from '#lib/utils/types.ts';
import { randint } from '#lib/utils/utils.ts';

export const load: PageServerLoad = async () => {
	if (!PUBLIC_LISTE0_UID || !PUBLIC_LISTE1_UID) {
		error(500, 'PUBLIC_LISTE0_UID and PUBLIC_LISTE1_UID must be configured');
	}

	const listophone = Listophone.getInstance([PUBLIC_LISTE0_UID, PUBLIC_LISTE1_UID]);

	const listes: [Liste, Liste] = [
		await listophone.getListe(PUBLIC_LISTE0_UID),
		await listophone.getListe(PUBLIC_LISTE1_UID)
	];

	listes[0].color ||= '#1d4ed8';
	listes[1].color ||= '#b91c1c';

	const selectedListeId = randint(0, 1);
	const selectedMemberId = randint(0, listes[selectedListeId].members.length - 1);

	return { listes, selectedListeId, selectedMemberId };
};
