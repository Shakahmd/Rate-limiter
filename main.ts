import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // 1. Create the app instance using the Root Module (AppModule)
  const app = await NestFactory.create(AppModule);

  // 2. Start listening on a port (usually 3000)
  await app.listen(3000);
  
  console.log('Application is running on: http://localhost:3000');
}

bootstrap();