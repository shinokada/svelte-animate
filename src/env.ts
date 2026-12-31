import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({ ANALYTICS_ID_APP_TWO: { static: true } });
