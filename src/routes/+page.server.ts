import type { PageServerLoad } from './$types';
import { env } from '$env/dynamic/public';
import { Listophone } from '$lib/utils/listophone';
import type { Liste } from '$lib/utils/types';
import { randint } from '$lib/utils/utils';

export const load: PageServerLoad = async ({}) => {
	if (env.PUBLIC_LISTE0_UID != undefined && env.PUBLIC_LISTE1_UID != undefined) {
		const listophone = Listophone.getInstance([env.PUBLIC_LISTE0_UID, env.PUBLIC_LISTE1_UID]);
		
			const listes: [Liste, Liste] = [
		await listophone.getListe(env.PUBLIC_LISTE0_UID),
		await listophone.getListe(env.PUBLIC_LISTE1_UID)
		];

		listes[0].color ||= '#1d4ed8';
    	listes[1].color ||= '#b91c1c';

		const selectedListeId = randint(0, 1);
		const selectedMemberId = randint(0, listes[selectedListeId].members.length - 1);

		return {
			listes: listes,
			selectedListeId: selectedListeId,
			selectedMemberId: selectedMemberId
		};

	} else {
		throw Error("PUBLIC_LISTE0_UID or PUBLIC_LISTE1_UID is undefined");
	}
};
