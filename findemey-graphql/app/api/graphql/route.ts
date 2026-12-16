import { createSchema, createYoga } from "graphql-yoga";
// data
const coursesData = [
  { id: "1", title: "Next.js 16 Basics", trainer: "Sumeet", price: 499 },
  { id: "2", title: "GraphQL for Beginners", trainer: "Sumeet", price: 399 },
];

//schema + reslvers
const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type Course {
      id: ID!
      title: String!
      trainer: String!
      price: Int!
    }
    type Query {
      courses: [Course]!
      course(id: ID!): Course
    }
    type Mutation {
      addCourse(title: String!, trainer: String!, price: Int!): Course!
    }
  `,
  resolvers: {
    Query: {
      courses: () => coursesData,
      course: (_, args: { id: string }) =>
        coursesData.find(c => c.id === args.id),
    },
    Mutation: {
      addCourse: (
        _,
        args: { title: string; trainer: string; price: number },
      ) => {
        const newCourse = { id: String(coursesData.length + 1), ...args };
        coursesData.push(newCourse);
        return newCourse;
      },
    },
  },
});

// Create GraphQl Yoga Server here
const { handleRequest } = createYoga({
  schema,
  graphqlEndpoint: "/api/graphql",
  fetchAPI: { Response },
});

export async function GET(request: Request) {
  return handleRequest(request, {});
}

export async function POST(request: Request) {
  return handleRequest(request, {});
}
