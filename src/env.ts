import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_LISTE0_UID: { public: true, schema: (input) => input },
	PUBLIC_LISTE1_UID: { public: true, schema: (input) => input },
	CHURROS_BOT_TOKEN: { schema: (input) => input }
});
