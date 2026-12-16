import { createSchema } from "graphql-yoga";

const courses = [
  { id: "1", title: "Next.js 16 Basics", trainer: "Sumeet", price: 499 },
  { id: "2", title: "GraphQL for Beginners", trainer: "Sumeet", price: 399 },
];

createSchema({
  typeDefs: `
    type Course{
        id: ID!
        title: String!
        trainer: String!
        price: Int!
    }
    `,
});
