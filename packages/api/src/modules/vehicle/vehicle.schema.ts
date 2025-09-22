import gql from "graphql-tag";

export const vehicleTypeDefs = gql`
  type Vehicle {
    id: ID!
    plate: String!   
    color: String
  }

  type Query {
    vehicles: [Vehicle!]!
    vehicle(id: ID!): Vehicle
  }

  type Mutation {
    createVehicle(plate: String!, color: String): Vehicle!
  }
`;
