import { AggregateRoot } from '@nestjs/cqrs';
import { v4 as uuidv4 } from 'uuid';
import { UserCreatedEvent } from '../events/user-created.event';

export type UserEntityProps = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateUserEntityProps = {
  name: string;
  email: string;
};

export class UserEntity extends AggregateRoot {
  private props: UserEntityProps;

  constructor(props: UserEntityProps) {
    super();
    this.props = props;
  }

  static create({ email, name }: CreateUserEntityProps) {
    const id = uuidv4();
    const createdAt = new Date();
    const updatedAt = new Date();
    const emailVerified = false;

    const created = new UserEntity({
      id,
      email,
      name,
      emailVerified,
      createdAt,
      updatedAt,
    });

    created.apply(new UserCreatedEvent(created));
    return created;
  }

  get id() {
    return this.props?.id;
  }

  set id(value: string) {
    if (!this.props) this.props = {} as UserEntityProps;
    this.props.id = value;
  }

  get name() {
    return this.props?.name;
  }

  set name(value: string) {
    if (!this.props) this.props = {} as UserEntityProps;
    this.props.name = value;
    this.props.updatedAt = new Date();
  }

  get email() {
    return this.props?.email;
  }

  set email(value: string) {
    if (!this.props) this.props = {} as UserEntityProps;
    this.props.email = value;
    this.props.updatedAt = new Date();
  }

  get emailVerified() {
    return this.props?.emailVerified;
  }

  set emailVerified(value: boolean) {
    if (!this.props) this.props = {} as UserEntityProps;
    this.props.emailVerified = value;
  }

  get image() {
    return this.props?.image;
  }

  set image(value: string | null | undefined) {
    if (!this.props) this.props = {} as UserEntityProps;
    this.props.image = value;
    this.props.updatedAt = new Date();
  }

  get createdAt() {
    return this.props?.createdAt;
  }

  set createdAt(value: Date) {
    if (!this.props) this.props = {} as UserEntityProps;
    this.props.createdAt = value;
  }

  get updatedAt() {
    return this.props?.updatedAt;
  }

  set updatedAt(value: Date) {
    if (!this.props) this.props = {} as UserEntityProps;
    this.props.updatedAt = value;
  }

  verifyEmail() {
    if (!this.props) this.props = {} as UserEntityProps;
    this.props.emailVerified = true;
    this.props.updatedAt = new Date();
  }

  toPlainObject() {
    return {
      ...this.props,
    };
  }
}
