import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

// Importa tu schema y resolver
import { vehicleTypeDefs } from "./modules/vehicle/vehicle.schema";
import { vehicleResolvers } from "./modules/vehicle/vehicle.resolver";

async function startServer() {
  // 1. Crear el servidor Apollo
  const server = new ApolloServer({
    typeDefs: vehicleTypeDefs,
    resolvers: vehicleResolvers,
  });

  // 2. Iniciar en standalone mode
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }, // puerto donde correrá tu API
  });

  console.log(`🚀 Servidor corriendo en: ${url}`);
}

startServer();
