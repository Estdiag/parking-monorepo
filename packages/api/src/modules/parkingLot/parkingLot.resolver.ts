import { ParkingLotStatus } from "./parkingLot.schema";
import { ParkingLotsService } from "./parkingLot.service";

export const parkingLotResolvers = {
  Query: {
    parkingLots: async () => {
      return await ParkingLotsService.getAll();
    },
    parkingLot: async (_: any, { id }: { id: string }) => {
      return await ParkingLotsService.getById(id);
    },
    parkingLotsByStatus: async (_: any, { status }: { status: ParkingLotStatus }) => {
      return await ParkingLotsService.getByStatus(status);
    },
  },
  Mutation: {
    updateParkingLot: async (_: any, { id, newStatus }: { id: string;  newStatus: ParkingLotStatus }) => {
      return await ParkingLotsService.updateStatus(id, newStatus);
    },
  },
};
777