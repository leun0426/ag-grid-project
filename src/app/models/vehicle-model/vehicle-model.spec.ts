import { VehicleModel } from '@app/models/vehicle-model/vehicle-model';
import { describe, it, expect } from 'vitest';

describe('VehicleModel Shape Verification', () => {
  
  it('should structurally conform to a valid VehicleModel object', () => {
    // Define a record explicitly typed to your model interface
    const validVehicle: VehicleModel = {
      year: 2024,
      make: 'Tesla',
      model: 'Model Y',
      drivetrain: 'AWD',
      engine: 'Electric',
      doors: 4
    };

    // Assert individual field types match runtime data expectations
    expect(typeof validVehicle.year).toBe('number');
    expect(typeof validVehicle.make).toBe('string');
    expect(typeof validVehicle.model).toBe('string');
    expect(typeof validVehicle.drivetrain).toBe('string');
    expect(typeof validVehicle.engine).toBe('string');
    expect(typeof validVehicle.doors).toBe('number');
  });

  it('should handle optional or missing structural attributes safely', () => {
    // Helper function to test if a raw data row satisfies model requirements
    const validateIncomingRow = (data: any): boolean => {
      return !!(data && data.Year && data.Make && data.Model);
    };

    const badRow = { Make: 'Unknown Car', Doors: 'Two' };
    expect(validateIncomingRow(badRow)).toBe(false);
  });
});
