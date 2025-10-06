import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 👇 habilitar CORS para el front en Vite
  app.enableCors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: false,
  });

  const port = Number(process.env.PORT || 3000);
  await app.listen(port);
  console.log(`API listening on http://127.0.0.1:${port}`);
}
bootstrap();
