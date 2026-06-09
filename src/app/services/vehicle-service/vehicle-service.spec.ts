import { TestBed } from '@angular/core/testing';
import { VehicleService } from '@app/services/vehicle-service/vehicle-service';
import { VehicleModel } from '@app/models/vehicle-model/vehicle-model';
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import Papa from 'papaparse';

describe('VehicleService', () => {
  let service: VehicleService;
  const originalParse = Papa.parse;

  const mockParsedVehicles: VehicleModel[] = [
    { Year: 2024, Make: 'Tesla', Model: 'Model 3', Drivetrain: 'AWD', Engine: 'Electric', Doors: 4 } as any,
    { Year: 2023, Make: 'Ford', Model: 'F-150', Drivetrain: '4WD', Engine: 'V6', Doors: 4 } as any
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [VehicleService]
    });
    service = TestBed.inject(VehicleService);
  });

  afterEach(() => {
    Papa.parse = originalParse;
  });

  it('should be created successfully', () => {
    expect(service).toBeTruthy();
  });

  it('should resolve with mapped vehicle array on successful CSV parsing', async () => {
    const mockParseFn = vi.fn((_url: any, config: any) => {
      if (config && config.complete) {
        config.complete({
          data: mockParsedVehicles,
          errors: [],
          meta: { delimiter: ',', linebreak: '\n', aborted: false, truncated: false, cursor: 120 }
        });
      }
    });

    Papa.parse = mockParseFn as any;

    const result = await service.loadAndParseVehicles();

    expect(mockParseFn).toHaveBeenCalledWith('resources/vehicles-last-decade.csv', expect.objectContaining({
      download: true,
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true
    }));
    expect(result).toEqual(mockParsedVehicles);
    expect(result.length).toBe(2);
  });

  it('should reject with an error message when parsing fails', async () => {
    const mockError = new Error('Network error or invalid CSV formatting');

    const mockParseFn = vi.fn((_url: any, config: any) => {
      if (config && config.error) {
        config.error(mockError);
      }
    });

    Papa.parse = mockParseFn as any;

    await expect(service.loadAndParseVehicles()).rejects.toThrow('Network error or invalid CSV formatting');
  });
});
