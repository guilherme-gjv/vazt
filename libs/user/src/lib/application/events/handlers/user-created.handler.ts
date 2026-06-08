import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { UserCreatedEvent } from '../../../domain/events/user-created.event';
import { Inject, Injectable } from '@nestjs/common';
import {
  USER_POST_REQUEST_TOKEN,
  type IUserPostRequestService,
} from '../../../domain/services/user-post-request.service';

@EventsHandler(UserCreatedEvent)
@Injectable()
export class UserCreatedHandler implements IEventHandler<UserCreatedEvent> {
  constructor(
    @Inject(USER_POST_REQUEST_TOKEN)
    private readonly userPostRequestService: IUserPostRequestService,
  ) {}

  async handle(event: UserCreatedEvent) {
    await this.userPostRequestService.sync({
      id: event.user.id,
      email: event.user.email,
      username: event.user.name,
    });
  }
}
