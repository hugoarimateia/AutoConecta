import { env } from './config/env';
import { testDatabaseConnection } from './config/database';
import { createApp } from './app';

process.env.TZ = env.TZ;

async function bootstrap() {
  const dbConnected = await testDatabaseConnection();
  if (!dbConnected) {
    console.error('[API] Falha ao conectar ao banco PostgreSQL.');
    console.error('[API] Verifique DATABASE_URL no .env ou inicie o Supabase/PostgreSQL local.');
    process.exit(1);
  }

  const app = createApp();
  app.listen(env.PORT, () => {
    console.log(`[API] AutoConecta rodando em http://localhost:${env.PORT}`);
    console.log(`[API] Health check: http://localhost:${env.PORT}/api/health`);
    console.log(`[API] Ambiente: ${env.APP_ENV} | Modo demonstrativo: ${env.DEMO_MODE ? 'ATIVO' : 'INATIVO'}`);
  });
}

bootstrap().catch((err) => {
  console.error('[API] Erro fatal na inicialização:', err);
  process.exit(1);
});
