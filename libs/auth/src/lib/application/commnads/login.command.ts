import { ICommand } from '@nestjs/cqrs';
import { LoginDto } from '../dtos/login.dto';

export class LoginCommand implements ICommand {
  constructor(public readonly data: LoginDto) {}
}
