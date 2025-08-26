import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Autoriser les appels du front (http://localhost:3001)
  app.enableCors({
    origin: ['http://localhost:3001'],
    methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
    allowedHeaders: ['Content-Type','Authorization'],
  }); // Doc: enableCors() dans Nest. https://docs.nestjs.com/security/cors

  await app.listen(3000);
  console.log('API running on http://localhost:3000');
}
bootstrap();
