import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const link = new HttpLink({
  uri: "http://localhost:4000/graphql", // tu backend
});

export const client = new ApolloClient({
  link,
  cache: new InMemoryCache(),
});
