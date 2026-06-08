import React from 'react';

import { UnauthorizedError } from '../modules/errors/unauthorized-error';

export default function Unauthorized() {
  return <UnauthorizedError />;
}
