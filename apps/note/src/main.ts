import { NestFactory } from '@nestjs/core';
import { NoteModule } from './note.module';

async function bootstrap() {
  console.log('3001');
  const app = await NestFactory.create(NoteModule);
  await app.listen(process.env.port ?? 3001);
}
bootstrap();
