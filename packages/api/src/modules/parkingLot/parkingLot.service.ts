import { ParkingLotStatus, ParkingLotType } from './parkingLot.schema';

type ParkingLot = {
  id: string;
  type: ParkingLotType;
  status: ParkingLotStatus;
};

const parkingLots: ParkingLot[] = [
  {
    id: '1',
    type: ParkingLotType.FOR_CARS_WITH_A_ROOF,
    status: ParkingLotStatus.AVAILABLE,
  },
  {
    id: '2',
    type: ParkingLotType.FOR_CARS_WITH_A_ROOF,
    status: ParkingLotStatus.RESERVED,
  },
];

export const ParkingLotsService = {
  getAll: async (): Promise<ParkingLot[]> => {
    return parkingLots;
  },

  getById: async (id: string): Promise<ParkingLot | undefined> => {
    return parkingLots.find(v => v.id === id);
  },

  getByStatus: async (status: ParkingLotStatus): Promise<Number> => {
    const numberParkingSpaces= parkingLots.filter(v => v.status === status)
    return numberParkingSpaces.length;
  },

  updateStatus: async (
    id: string,
    newStatus: ParkingLotStatus
  ): Promise<ParkingLot> => {
    const parkingLot = parkingLots.find(v => v.id === id);    
    if (!parkingLot) {
      throw new Error('Parking lot not found');
    }
    parkingLot.status = newStatus;
    return parkingLot;
  },
};
