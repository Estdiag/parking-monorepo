import { gql } from "@apollo/client";

export const GET_VEHICLES = gql`
  query GetVehicles {
    vehicles {
      id
      plate
      brand
      color      
    }
  }
`;
