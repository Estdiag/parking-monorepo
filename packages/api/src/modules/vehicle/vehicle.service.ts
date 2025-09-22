type Vehicle = {
  id: string;
  plate: string;  
  color?: string;
};

const vehicles: Vehicle[] = [
  { id: "1", plate: "ABC123",  color: "Rojo" },
  { id: "2", plate: "XYZ789", color: "Azul" },
];

export const VehicleService = {
  getAll: async (): Promise<Vehicle[]> => {
    return vehicles;
  },

  getById: async (id: string): Promise<Vehicle | undefined> => {
    return vehicles.find((v) => v.id === id);
  },

  create: async (plate: string, color?: string): Promise<Vehicle> => {
    const newVehicle: Vehicle = {
      id: (vehicles.length + 1).toString(),
      plate,     
      color,
    };
    vehicles.push(newVehicle);
    return newVehicle;
  },
};
