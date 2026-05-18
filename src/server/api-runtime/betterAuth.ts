import { toNextJsHandler } from 'better-auth/next-js';

import { auth } from '@/auth';

const betterAuthNextHandler = toNextJsHandler(auth);

export const betterAuthAPIHandler = (request: Request) => {
  if (request.method === 'GET') return betterAuthNextHandler.GET(request);
  if (request.method === 'POST') return betterAuthNextHandler.POST(request);

  return new Response(null, { status: 405 });
};
