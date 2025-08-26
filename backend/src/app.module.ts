import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // lit backend/.env
    MongooseModule.forRoot(process.env.MONGODB_URI ?? ''), // connexion Mongo
    AuthModule,
  ],
})
export class AppModule {}
