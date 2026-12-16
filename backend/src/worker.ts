import { httpServerHandler } from 'cloudflare:node';
import { env as cloudflareEnv } from 'cloudflare:workers';
import { createApp } from './app';
import { registerRuntimeEnvResolver, type WorkerBindings } from './config/runtime';

registerRuntimeEnvResolver(() => cloudflareEnv as unknown as WorkerBindings);

const app = createApp();
app.listen(8080);

const expressHandler = httpServerHandler({ port: 8080 });

export default {
  async fetch(
    request: Request,
    env: WorkerBindings,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return expressHandler.fetch(request, env, ctx);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Assets binding indisponível.', { status: 500 });
  },
};
