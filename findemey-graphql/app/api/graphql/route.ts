import { createSchema, createYoga } from "graphql-yoga";
// data
const coursesData = [
  {
    id: "1",
    title: "Next.js 16 Basics",
    trainer: "Sumeet",
    price: 499,
    trainerId: 10,
  },
  {
    id: "2",
    title: "GraphQL for Beginners",
    trainer: "Sumeet",
    price: 399,
    trainerId: 11,
  },
];

const trainersData = [
  {
    id: 10,
    name: "Sumeet",
    isMCT: true,
    followers: 1000,
  },
  {
    id: 11,
    name: "Aniket",
    isMCT: false,
    followers: 10000,
  },
];

//schema + resolvers
const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type Course {
      id: ID!
      title: String!
      price: Int!
      trainer: Trainer
    }
    type Trainer {
      id: ID!
      name: String!
      isMCT: Boolean
      followers: Int
    }
    type Query {
      courses: [Course]!
      course(id: ID!): Course
      trainers: [Trainer]!
      trainer(id: ID!): Trainer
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
      trainers: () => trainersData,
      trainer: (_, args: { id: number }) =>
        trainersData.find(t => t.id === args.id),
    },
    Course: {
      trainer: parent => {
        return trainersData.find(t => t.id === parent.trainerId);
      },
    },
    Mutation: {
      addCourse: (
        _,
        args: { title: string; trainer: string; price: number },
      ) => {
        const newCourse = { id: String(coursesData.length + 1), ...args };
        //coursesData.push(newCourse);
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
