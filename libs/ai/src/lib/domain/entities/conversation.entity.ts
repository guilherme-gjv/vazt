import { v4 as uuidv4 } from 'uuid';

export type MessageRole = 'user' | 'assistant';

export type MessageProps = {
  id: string;
  parentId: string | null;
  role: MessageRole;
  content: string;
  createdAt: Date;
  createdPostId?: string;
  createdCategoryId?: string;
};

export type ConversationEntityProps = {
  id: string;
  userId: string;
  messages: MessageProps[];
  createdAt: Date;
  updatedAt: Date;
};

export type CreateConversationEntityProps = {
  userId: string;
};

export class ConversationEntity {
  private props: ConversationEntityProps;

  constructor(props?: ConversationEntityProps) {
    if (props) this.props = props;
  }

  static create({ userId }: CreateConversationEntityProps) {
    return new ConversationEntity({
      id: uuidv4(),
      userId,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  addMessage(
    role: MessageRole,
    content: string,
    parentId: string | null = null,
  ): MessageProps {
    if (!this.props) this.props = {} as ConversationEntityProps;
    const message: MessageProps = {
      id: uuidv4(),
      parentId,
      role,
      content,
      createdAt: new Date(),
    };
    this.props.messages = [...(this.props.messages || []), message];
    this.props.updatedAt = new Date();
    return message;
  }

  get id() {
    return this.props?.id;
  }
  set id(value: string) {
    if (!this.props) this.props = {} as ConversationEntityProps;
    this.props.id = value;
  }

  get userId() {
    return this.props?.userId;
  }
  set userId(value: string) {
    if (!this.props) this.props = {} as ConversationEntityProps;
    this.props.userId = value;
  }

  get messages() {
    return this.props?.messages ?? [];
  }
  set messages(value: MessageProps[]) {
    if (!this.props) this.props = {} as ConversationEntityProps;
    this.props.messages = value ?? [];
  }

  get createdAt() {
    return this.props?.createdAt;
  }
  set createdAt(value: Date) {
    if (!this.props) this.props = {} as ConversationEntityProps;
    this.props.createdAt = value;
  }

  get updatedAt() {
    return this.props?.updatedAt;
  }
  set updatedAt(value: Date) {
    if (!this.props) this.props = {} as ConversationEntityProps;
    this.props.updatedAt = value;
  }

  toPlainObject() {
    return {
      id: this.id,
      userId: this.userId,
      messages: this.messages,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
