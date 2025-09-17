type Vehicle = {
  id: string;
  plate: string;
  brand: string;
  color?: string;
};

const vehicles: Vehicle[] = [
  { id: "1", plate: "ABC123", brand: "Toyota", color: "Rojo" },
  { id: "2", plate: "XYZ789", brand: "Mazda", color: "Azul" },
];

export const VehicleService = {
  getAll: async (): Promise<Vehicle[]> => {
    return vehicles;
  },

  getById: async (id: string): Promise<Vehicle | undefined> => {
    return vehicles.find((v) => v.id === id);
  },

  create: async (plate: string, brand: string, color?: string): Promise<Vehicle> => {
    const newVehicle: Vehicle = {
      id: (vehicles.length + 1).toString(),
      plate,
      brand,
      color,
    };
    vehicles.push(newVehicle);
    return newVehicle;
  },
};
