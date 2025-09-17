import { VehicleService } from "./vehicle.service";

export const vehicleResolvers = {
  Query: {
    vehicles: async () => {
      return await VehicleService.getAll();
    },
    vehicle: async (_: any, { id }: { id: string }) => {
      return await VehicleService.getById(id);
    },
  },
  Mutation: {
    createVehicle: async (_: any, { plate, brand, color }: { plate: string; brand: string; color?: string }) => {
      return await VehicleService.create(plate, brand, color);
    },
  },
};
