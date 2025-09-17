/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@apollo/client/react";
import { GET_VEHICLES } from "../graphql/queries/vehicles";

export function VehiclesList() {
  const { loading, error, data } = useQuery(GET_VEHICLES);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  console.log(data)
  return (
    <ul>
      {(data as { vehicles: any[] }).vehicles.map((v: any) => (
        <li key={v.id}>{v.plate} - {v.type}</li>
      ))}
    </ul>
  );
}
