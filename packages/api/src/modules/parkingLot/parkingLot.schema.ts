import gql from 'graphql-tag';

export const parkingLotTypeDefs = gql`
  type ParkingLot {
    id: ID!
    type: String!
    status: String!
  }

  type Query {
    parkingLots: [ParkingLot!]!
    parkingLot(id: ID!): ParkingLot
    parkingLotsByStatus(status: String!): Int!
  }

  type Mutation {
    updateParkingLot(id: ID!, newStatus: String!): ParkingLot!
  }
`;

export enum ParkingLotStatus {
  AVAILABLE = 'AVAILABLE',
  OCCUPIED = 'OCCUPIED',
  RESERVED = 'RESERVED',
  MAINTENANCE = 'MAINTENANCE',
}

export enum ParkingLotType {
  FOR_MOTORCYCLES_WITHOUT_A_ROOF = 'FOR_MOTORCYCLES_WITHOUT_A_ROOF',
  FOR_MOTORCYCLES_WITH_A_ROOF = 'FOR_MOTORCYCLES_WITH_A_ROOF',
  FOR_CARS_WITHOUT_A_ROOF = 'FOR_CARS_WITHOUT_A_ROOF',
  FOR_CARS_WITH_A_ROOF = 'FOR_CARS_WITH_A_ROOF',
  FOR_TRUCKS = 'FOR_TRUCKS',
}
