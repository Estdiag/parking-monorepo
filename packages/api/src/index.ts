import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

// Importa tu schema y resolver
import { vehicleTypeDefs } from "./modules/vehicle/vehicle.schema";
import { vehicleResolvers } from "./modules/vehicle/vehicle.resolver";
import { parkingLotTypeDefs } from "./modules/parkingLot/parkingLot.schema";
import { parkingLotResolvers } from "./modules/parkingLot/parkingLot.resolver";

async function startServer() {
  // 1. Crear el servidor Apollo
  const server = new ApolloServer({
    typeDefs: [vehicleTypeDefs, parkingLotTypeDefs],
    resolvers: [vehicleResolvers, parkingLotResolvers],
  });

  // 2. Iniciar en standalone mode
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }, // puerto donde correrá tu API
  });

  console.log(`🚀 Servidor corriendo en: ${url}`);
}

startServer();
