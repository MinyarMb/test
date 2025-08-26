import { BadRequestException, Injectable } from '@nestjs/common';

interface User {
  id: number;
  email: string;
  password: string; // en mémoire (pas de hash ici pour simplifier le premier test)
  name?: string;
}

@Injectable()
export class AuthService {
  private users: User[] = [];
  private id = 1;

  async register(email: string, password: string, name?: string) {
    const exists = this.users.find(u => u.email === email);
    if (exists) throw new BadRequestException('Email déjà utilisé');

    const user = { id: this.id++, email, password, name };
    this.users.push(user);

    // ne pas renvoyer le password
    return { id: user.id, email: user.email, name: user.name };
  }
}
