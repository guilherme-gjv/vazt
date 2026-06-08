import { defineEntity, InferEntity, p } from '@mikro-orm/core';
import { v4 as uuidv4 } from 'uuid';

export const VerificationSchema = defineEntity({
  name: 'Verification',
  tableName: 'verification',
  properties: {
    id: p
      .string()
      .primary()
      .onCreate(() => uuidv4()),
    identifier: p.string().type('text'),
    value: p.string().type('text'),
    expiresAt: p.datetime(),
    createdAt: p.datetime().onCreate(() => new Date()),
    updatedAt: p.datetime().onUpdate(() => new Date()),
  },
});

export type IVerification = InferEntity<typeof VerificationSchema>;

export class VerificationEntity extends VerificationSchema.class {}
VerificationSchema.setClass(VerificationEntity);
