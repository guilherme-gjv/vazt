import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { LoginCommand } from '../login.command';
import { Inject } from '@nestjs/common';
import {
  type ILoginRequestService,
  LOGIN_REQUEST_TOKEN,
} from '../../../domain/services/login-request.service';

@CommandHandler(LoginCommand)
export class LoginHandler implements ICommandHandler<LoginCommand> {
  constructor(
    @Inject(LOGIN_REQUEST_TOKEN)
    private readonly loginRequestService: ILoginRequestService,
  ) {}

  async execute(command: LoginCommand) {
    return this.loginRequestService.login(command.data.username);
  }
}
