import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class AuthService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async register(email: string, password: string, name?: string) {
    // Vérif email existant (optionnel: on peut aussi s'appuyer sur l'index unique)
    const exists = await this.userModel.findOne({ email }).lean();
    if (exists) throw new BadRequestException('Email déjà utilisé');

    const hash = await bcrypt.hash(password, 12); // cost 12 en dev
    try {
      const created = await this.userModel.create({ email, password: hash, name });
      return { id: created._id, email: created.email, name: created.name, createdAt: created.createdAt };
    } catch (e: any) {
      // Gestion des doublons (index unique) -> code Mongo 11000
      if (e?.code === 11000) throw new BadRequestException('Email déjà utilisé');
      throw e;
    }
  }
}
