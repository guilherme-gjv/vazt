import UploadHttpLink from 'apollo-upload-client/UploadHttpLink.mjs';
import {
  registerApolloClient,
  ApolloClient,
  InMemoryCache,
} from '@apollo/client-integration-nextjs';
import { disableFragmentWarnings } from 'graphql-tag';

disableFragmentWarnings();

export const { getClient, query, PreloadQuery } = registerApolloClient(() => {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new UploadHttpLink({
      uri: `${process.env.NEXT_PUBLIC_WEB_BASE_URL}/graphql`,
      credentials: 'include',
    }),
  });
});
