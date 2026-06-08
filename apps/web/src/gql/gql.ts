/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query RssPosts_Query {\n    posts(first: 1000) {\n      edges {\n        node {\n          databaseId\n          title\n          date\n          modified\n          excerpt\n          content\n          author {\n            node {\n              name\n              email\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.RssPosts_QueryDocument,
    "\n  query MyPosts_Query {\n    me {\n      posts {\n        edges {\n          node {\n            ...PostListItem_PostFragment\n          }\n        }\n      }\n    }\n  }\n": typeof types.MyPosts_QueryDocument,
    "\n  query OgImage_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      title\n      featuredImage {\n        node {\n          sourceUrl\n        }\n      }\n    }\n  }\n": typeof types.OgImage_QueryDocument,
    "\n  query GetPosts($first: Int!, $after: String) {\n    ...PostsFeedContent_QueryFragment\n  }\n": typeof types.GetPostsDocument,
    "\n  query SitemapPosts_Query {\n    posts(first: 1000) {\n      edges {\n        node {\n          databaseId\n          modified\n        }\n      }\n    }\n  }\n": typeof types.SitemapPosts_QueryDocument,
    "\n  fragment AvatarWithFallback_UserFragment on User {\n    name\n    image\n  }\n": typeof types.AvatarWithFallback_UserFragmentFragmentDoc,
    "\n  fragment PostSnippet_PostFragment on Post {\n    content\n  }\n": typeof types.PostSnippet_PostFragmentFragmentDoc,
    "\n  fragment AuthorCardFooter_UserFragment on User {\n    databaseId\n    name\n    ...AvatarWithFallback_UserFragment\n  }\n": typeof types.AuthorCardFooter_UserFragmentFragmentDoc,
    "\n  fragment PostAuthorCard_UserFragment on User {\n    databaseId\n    name\n    email\n\n    ...AvatarWithFallback_UserFragment\n  }\n": typeof types.PostAuthorCard_UserFragmentFragmentDoc,
    "\n  fragment PostCard_PostFragment on Post {\n    databaseId\n    title\n    featuredImage {\n      node {\n        sourceUrl\n        altText\n      }\n    }\n    author {\n      node {\n        ...AuthorCardFooter_UserFragment\n      }\n    }\n    ...PostSnippet_PostFragment\n  }\n": typeof types.PostCard_PostFragmentFragmentDoc,
    "\n  fragment PostContent_PostFragment on Post {\n    content\n  }\n": typeof types.PostContent_PostFragmentFragmentDoc,
    "\n  fragment PostHero_PostFragment on Post {\n    title\n    date\n    dateGmt\n    readingTime\n\n    categories {\n      nodes {\n        databaseId\n        name\n      }\n    }\n\n    tags {\n      nodes {\n        databaseId\n        name\n      }\n    }\n\n    featuredImage {\n      node {\n        sourceUrl\n        altText\n      }\n    }\n\n    author {\n      node {\n        databaseId\n        ...AvatarWithFallback_UserFragment\n        email\n        name\n      }\n    }\n  }\n": typeof types.PostHero_PostFragmentFragmentDoc,
    "\n  fragment RelatedPosts_PostFragment on Post {\n    databaseId\n    categories {\n      nodes {\n        posts(first: 3) {\n          nodes {\n            databaseId\n            ...PostCard_PostFragment\n          }\n        }\n      }\n    }\n  }\n": typeof types.RelatedPosts_PostFragmentFragmentDoc,
    "\n  mutation CreatePost($input: CreatePostInput!) {\n    createPost(input: $input) {\n      post {\n        id\n      }\n    }\n  }\n": typeof types.CreatePostDocument,
    "\n  fragment PostsFeedContent_QueryFragment on Query {\n    posts(first: $first, after: $after) {\n      ...PostPageInfo_QueryFragment\n      edges {\n        node {\n          ...PostListItem_PostFragment\n        }\n      }\n    }\n  }\n": typeof types.PostsFeedContent_QueryFragmentFragmentDoc,
    "\n  fragment PostListItem_PostFragment on Post {\n    databaseId\n    ...PostCard_PostFragment\n  }\n": typeof types.PostListItem_PostFragmentFragmentDoc,
    "\n  fragment PostPageInfo_QueryFragment on RootQueryToPostConnection {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n  }\n": typeof types.PostPageInfo_QueryFragmentFragmentDoc,
    "\n  fragment ViewPostSection_PostFragment on Post {\n    ...PostContent_PostFragment\n    ...PostHero_PostFragment\n    ...RelatedPosts_PostFragment\n\n    author {\n      node {\n        ...PostAuthorCard_UserFragment\n      }\n    }\n  }\n": typeof types.ViewPostSection_PostFragmentFragmentDoc,
    "\n  query GetPostsByCategory($id: ID!, $first: Int!, $after: String) {\n    category(id: $id, idType: DATABASE_ID) {\n      ...CategoryTemplate_CategoryFragment\n      posts(first: $first, after: $after) {\n        ...CategoryTemplate_PostsFragment\n      }\n    }\n  }\n": typeof types.GetPostsByCategoryDocument,
    "\n  query ViewPostTemplate_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      ...ViewPostSection_PostFragment\n    }\n  }\n": typeof types.ViewPostTemplate_QueryDocument,
    "\n  query PostMetadata_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      title\n      excerpt\n    }\n  }\n": typeof types.PostMetadata_QueryDocument,
    "\n  query AuthorTemplate_Query($authorId: Int!) {\n    users(where: { include: [$authorId] }) {\n      nodes {\n        name\n        email\n        description\n        ...AvatarWithFallback_UserFragment\n        posts {\n          nodes {\n            databaseId\n            ...PostCard_PostFragment\n          }\n        }\n      }\n    }\n  }\n": typeof types.AuthorTemplate_QueryDocument,
    "\n  fragment CategoryTemplate_CategoryFragment on Category {\n    name\n  }\n": typeof types.CategoryTemplate_CategoryFragmentFragmentDoc,
    "\n  fragment CategoryTemplate_PostsFragment on CategoryToPostConnection {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    edges {\n      node {\n        ...PostListItem_PostFragment\n      }\n    }\n  }\n": typeof types.CategoryTemplate_PostsFragmentFragmentDoc,
    "\n  fragment PostsListTemplate_QueryFragment on Query {\n    posts(first: $first, after: $after) {\n      ...PostPageInfo_QueryFragment\n      edges {\n        node {\n          ...PostListItem_PostFragment\n        }\n      }\n    }\n  }\n": typeof types.PostsListTemplate_QueryFragmentFragmentDoc,
};
const documents: Documents = {
    "\n  query RssPosts_Query {\n    posts(first: 1000) {\n      edges {\n        node {\n          databaseId\n          title\n          date\n          modified\n          excerpt\n          content\n          author {\n            node {\n              name\n              email\n            }\n          }\n        }\n      }\n    }\n  }\n": types.RssPosts_QueryDocument,
    "\n  query MyPosts_Query {\n    me {\n      posts {\n        edges {\n          node {\n            ...PostListItem_PostFragment\n          }\n        }\n      }\n    }\n  }\n": types.MyPosts_QueryDocument,
    "\n  query OgImage_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      title\n      featuredImage {\n        node {\n          sourceUrl\n        }\n      }\n    }\n  }\n": types.OgImage_QueryDocument,
    "\n  query GetPosts($first: Int!, $after: String) {\n    ...PostsFeedContent_QueryFragment\n  }\n": types.GetPostsDocument,
    "\n  query SitemapPosts_Query {\n    posts(first: 1000) {\n      edges {\n        node {\n          databaseId\n          modified\n        }\n      }\n    }\n  }\n": types.SitemapPosts_QueryDocument,
    "\n  fragment AvatarWithFallback_UserFragment on User {\n    name\n    image\n  }\n": types.AvatarWithFallback_UserFragmentFragmentDoc,
    "\n  fragment PostSnippet_PostFragment on Post {\n    content\n  }\n": types.PostSnippet_PostFragmentFragmentDoc,
    "\n  fragment AuthorCardFooter_UserFragment on User {\n    databaseId\n    name\n    ...AvatarWithFallback_UserFragment\n  }\n": types.AuthorCardFooter_UserFragmentFragmentDoc,
    "\n  fragment PostAuthorCard_UserFragment on User {\n    databaseId\n    name\n    email\n\n    ...AvatarWithFallback_UserFragment\n  }\n": types.PostAuthorCard_UserFragmentFragmentDoc,
    "\n  fragment PostCard_PostFragment on Post {\n    databaseId\n    title\n    featuredImage {\n      node {\n        sourceUrl\n        altText\n      }\n    }\n    author {\n      node {\n        ...AuthorCardFooter_UserFragment\n      }\n    }\n    ...PostSnippet_PostFragment\n  }\n": types.PostCard_PostFragmentFragmentDoc,
    "\n  fragment PostContent_PostFragment on Post {\n    content\n  }\n": types.PostContent_PostFragmentFragmentDoc,
    "\n  fragment PostHero_PostFragment on Post {\n    title\n    date\n    dateGmt\n    readingTime\n\n    categories {\n      nodes {\n        databaseId\n        name\n      }\n    }\n\n    tags {\n      nodes {\n        databaseId\n        name\n      }\n    }\n\n    featuredImage {\n      node {\n        sourceUrl\n        altText\n      }\n    }\n\n    author {\n      node {\n        databaseId\n        ...AvatarWithFallback_UserFragment\n        email\n        name\n      }\n    }\n  }\n": types.PostHero_PostFragmentFragmentDoc,
    "\n  fragment RelatedPosts_PostFragment on Post {\n    databaseId\n    categories {\n      nodes {\n        posts(first: 3) {\n          nodes {\n            databaseId\n            ...PostCard_PostFragment\n          }\n        }\n      }\n    }\n  }\n": types.RelatedPosts_PostFragmentFragmentDoc,
    "\n  mutation CreatePost($input: CreatePostInput!) {\n    createPost(input: $input) {\n      post {\n        id\n      }\n    }\n  }\n": types.CreatePostDocument,
    "\n  fragment PostsFeedContent_QueryFragment on Query {\n    posts(first: $first, after: $after) {\n      ...PostPageInfo_QueryFragment\n      edges {\n        node {\n          ...PostListItem_PostFragment\n        }\n      }\n    }\n  }\n": types.PostsFeedContent_QueryFragmentFragmentDoc,
    "\n  fragment PostListItem_PostFragment on Post {\n    databaseId\n    ...PostCard_PostFragment\n  }\n": types.PostListItem_PostFragmentFragmentDoc,
    "\n  fragment PostPageInfo_QueryFragment on RootQueryToPostConnection {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n  }\n": types.PostPageInfo_QueryFragmentFragmentDoc,
    "\n  fragment ViewPostSection_PostFragment on Post {\n    ...PostContent_PostFragment\n    ...PostHero_PostFragment\n    ...RelatedPosts_PostFragment\n\n    author {\n      node {\n        ...PostAuthorCard_UserFragment\n      }\n    }\n  }\n": types.ViewPostSection_PostFragmentFragmentDoc,
    "\n  query GetPostsByCategory($id: ID!, $first: Int!, $after: String) {\n    category(id: $id, idType: DATABASE_ID) {\n      ...CategoryTemplate_CategoryFragment\n      posts(first: $first, after: $after) {\n        ...CategoryTemplate_PostsFragment\n      }\n    }\n  }\n": types.GetPostsByCategoryDocument,
    "\n  query ViewPostTemplate_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      ...ViewPostSection_PostFragment\n    }\n  }\n": types.ViewPostTemplate_QueryDocument,
    "\n  query PostMetadata_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      title\n      excerpt\n    }\n  }\n": types.PostMetadata_QueryDocument,
    "\n  query AuthorTemplate_Query($authorId: Int!) {\n    users(where: { include: [$authorId] }) {\n      nodes {\n        name\n        email\n        description\n        ...AvatarWithFallback_UserFragment\n        posts {\n          nodes {\n            databaseId\n            ...PostCard_PostFragment\n          }\n        }\n      }\n    }\n  }\n": types.AuthorTemplate_QueryDocument,
    "\n  fragment CategoryTemplate_CategoryFragment on Category {\n    name\n  }\n": types.CategoryTemplate_CategoryFragmentFragmentDoc,
    "\n  fragment CategoryTemplate_PostsFragment on CategoryToPostConnection {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    edges {\n      node {\n        ...PostListItem_PostFragment\n      }\n    }\n  }\n": types.CategoryTemplate_PostsFragmentFragmentDoc,
    "\n  fragment PostsListTemplate_QueryFragment on Query {\n    posts(first: $first, after: $after) {\n      ...PostPageInfo_QueryFragment\n      edges {\n        node {\n          ...PostListItem_PostFragment\n        }\n      }\n    }\n  }\n": types.PostsListTemplate_QueryFragmentFragmentDoc,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query RssPosts_Query {\n    posts(first: 1000) {\n      edges {\n        node {\n          databaseId\n          title\n          date\n          modified\n          excerpt\n          content\n          author {\n            node {\n              name\n              email\n            }\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query RssPosts_Query {\n    posts(first: 1000) {\n      edges {\n        node {\n          databaseId\n          title\n          date\n          modified\n          excerpt\n          content\n          author {\n            node {\n              name\n              email\n            }\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query MyPosts_Query {\n    me {\n      posts {\n        edges {\n          node {\n            ...PostListItem_PostFragment\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query MyPosts_Query {\n    me {\n      posts {\n        edges {\n          node {\n            ...PostListItem_PostFragment\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query OgImage_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      title\n      featuredImage {\n        node {\n          sourceUrl\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query OgImage_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      title\n      featuredImage {\n        node {\n          sourceUrl\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPosts($first: Int!, $after: String) {\n    ...PostsFeedContent_QueryFragment\n  }\n"): (typeof documents)["\n  query GetPosts($first: Int!, $after: String) {\n    ...PostsFeedContent_QueryFragment\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SitemapPosts_Query {\n    posts(first: 1000) {\n      edges {\n        node {\n          databaseId\n          modified\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query SitemapPosts_Query {\n    posts(first: 1000) {\n      edges {\n        node {\n          databaseId\n          modified\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AvatarWithFallback_UserFragment on User {\n    name\n    image\n  }\n"): (typeof documents)["\n  fragment AvatarWithFallback_UserFragment on User {\n    name\n    image\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostSnippet_PostFragment on Post {\n    content\n  }\n"): (typeof documents)["\n  fragment PostSnippet_PostFragment on Post {\n    content\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AuthorCardFooter_UserFragment on User {\n    databaseId\n    name\n    ...AvatarWithFallback_UserFragment\n  }\n"): (typeof documents)["\n  fragment AuthorCardFooter_UserFragment on User {\n    databaseId\n    name\n    ...AvatarWithFallback_UserFragment\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostAuthorCard_UserFragment on User {\n    databaseId\n    name\n    email\n\n    ...AvatarWithFallback_UserFragment\n  }\n"): (typeof documents)["\n  fragment PostAuthorCard_UserFragment on User {\n    databaseId\n    name\n    email\n\n    ...AvatarWithFallback_UserFragment\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostCard_PostFragment on Post {\n    databaseId\n    title\n    featuredImage {\n      node {\n        sourceUrl\n        altText\n      }\n    }\n    author {\n      node {\n        ...AuthorCardFooter_UserFragment\n      }\n    }\n    ...PostSnippet_PostFragment\n  }\n"): (typeof documents)["\n  fragment PostCard_PostFragment on Post {\n    databaseId\n    title\n    featuredImage {\n      node {\n        sourceUrl\n        altText\n      }\n    }\n    author {\n      node {\n        ...AuthorCardFooter_UserFragment\n      }\n    }\n    ...PostSnippet_PostFragment\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostContent_PostFragment on Post {\n    content\n  }\n"): (typeof documents)["\n  fragment PostContent_PostFragment on Post {\n    content\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostHero_PostFragment on Post {\n    title\n    date\n    dateGmt\n    readingTime\n\n    categories {\n      nodes {\n        databaseId\n        name\n      }\n    }\n\n    tags {\n      nodes {\n        databaseId\n        name\n      }\n    }\n\n    featuredImage {\n      node {\n        sourceUrl\n        altText\n      }\n    }\n\n    author {\n      node {\n        databaseId\n        ...AvatarWithFallback_UserFragment\n        email\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment PostHero_PostFragment on Post {\n    title\n    date\n    dateGmt\n    readingTime\n\n    categories {\n      nodes {\n        databaseId\n        name\n      }\n    }\n\n    tags {\n      nodes {\n        databaseId\n        name\n      }\n    }\n\n    featuredImage {\n      node {\n        sourceUrl\n        altText\n      }\n    }\n\n    author {\n      node {\n        databaseId\n        ...AvatarWithFallback_UserFragment\n        email\n        name\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment RelatedPosts_PostFragment on Post {\n    databaseId\n    categories {\n      nodes {\n        posts(first: 3) {\n          nodes {\n            databaseId\n            ...PostCard_PostFragment\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment RelatedPosts_PostFragment on Post {\n    databaseId\n    categories {\n      nodes {\n        posts(first: 3) {\n          nodes {\n            databaseId\n            ...PostCard_PostFragment\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreatePost($input: CreatePostInput!) {\n    createPost(input: $input) {\n      post {\n        id\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreatePost($input: CreatePostInput!) {\n    createPost(input: $input) {\n      post {\n        id\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostsFeedContent_QueryFragment on Query {\n    posts(first: $first, after: $after) {\n      ...PostPageInfo_QueryFragment\n      edges {\n        node {\n          ...PostListItem_PostFragment\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment PostsFeedContent_QueryFragment on Query {\n    posts(first: $first, after: $after) {\n      ...PostPageInfo_QueryFragment\n      edges {\n        node {\n          ...PostListItem_PostFragment\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostListItem_PostFragment on Post {\n    databaseId\n    ...PostCard_PostFragment\n  }\n"): (typeof documents)["\n  fragment PostListItem_PostFragment on Post {\n    databaseId\n    ...PostCard_PostFragment\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostPageInfo_QueryFragment on RootQueryToPostConnection {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n  }\n"): (typeof documents)["\n  fragment PostPageInfo_QueryFragment on RootQueryToPostConnection {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ViewPostSection_PostFragment on Post {\n    ...PostContent_PostFragment\n    ...PostHero_PostFragment\n    ...RelatedPosts_PostFragment\n\n    author {\n      node {\n        ...PostAuthorCard_UserFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment ViewPostSection_PostFragment on Post {\n    ...PostContent_PostFragment\n    ...PostHero_PostFragment\n    ...RelatedPosts_PostFragment\n\n    author {\n      node {\n        ...PostAuthorCard_UserFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPostsByCategory($id: ID!, $first: Int!, $after: String) {\n    category(id: $id, idType: DATABASE_ID) {\n      ...CategoryTemplate_CategoryFragment\n      posts(first: $first, after: $after) {\n        ...CategoryTemplate_PostsFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPostsByCategory($id: ID!, $first: Int!, $after: String) {\n    category(id: $id, idType: DATABASE_ID) {\n      ...CategoryTemplate_CategoryFragment\n      posts(first: $first, after: $after) {\n        ...CategoryTemplate_PostsFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ViewPostTemplate_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      ...ViewPostSection_PostFragment\n    }\n  }\n"): (typeof documents)["\n  query ViewPostTemplate_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      ...ViewPostSection_PostFragment\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query PostMetadata_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      title\n      excerpt\n    }\n  }\n"): (typeof documents)["\n  query PostMetadata_Query($id: ID!) {\n    post(id: $id, idType: DATABASE_ID) {\n      title\n      excerpt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AuthorTemplate_Query($authorId: Int!) {\n    users(where: { include: [$authorId] }) {\n      nodes {\n        name\n        email\n        description\n        ...AvatarWithFallback_UserFragment\n        posts {\n          nodes {\n            databaseId\n            ...PostCard_PostFragment\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query AuthorTemplate_Query($authorId: Int!) {\n    users(where: { include: [$authorId] }) {\n      nodes {\n        name\n        email\n        description\n        ...AvatarWithFallback_UserFragment\n        posts {\n          nodes {\n            databaseId\n            ...PostCard_PostFragment\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CategoryTemplate_CategoryFragment on Category {\n    name\n  }\n"): (typeof documents)["\n  fragment CategoryTemplate_CategoryFragment on Category {\n    name\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CategoryTemplate_PostsFragment on CategoryToPostConnection {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    edges {\n      node {\n        ...PostListItem_PostFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment CategoryTemplate_PostsFragment on CategoryToPostConnection {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    edges {\n      node {\n        ...PostListItem_PostFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PostsListTemplate_QueryFragment on Query {\n    posts(first: $first, after: $after) {\n      ...PostPageInfo_QueryFragment\n      edges {\n        node {\n          ...PostListItem_PostFragment\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment PostsListTemplate_QueryFragment on Query {\n    posts(first: $first, after: $after) {\n      ...PostPageInfo_QueryFragment\n      edges {\n        node {\n          ...PostListItem_PostFragment\n        }\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;