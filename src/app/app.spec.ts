import { TestBed } from '@angular/core/testing';
import { App } from '@app/app';
import { VehicleService } from '@app/services/vehicle-service/vehicle-service';
import { VehicleModel } from '@app/models/vehicle-model/vehicle-model';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('App', () => {
  let mockVehicleService: any;

  const mockVehicles: VehicleModel[] = [
    { Year: 2024, Make: 'Tesla', Model: 'Model 3', Drivetrain: 'AWD', Engine: 'Electric', Doors: 4 } as any,
    { Year: 2023, Make: 'Ford', Model: 'F-150', Drivetrain: '4WD', Engine: 'V6 Gas', Doors: 4 } as any
  ];
  
  beforeEach(async () => {
    mockVehicleService = {
      loadAndParseVehicles: vi.fn().mockResolvedValue(mockVehicles)
    };
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: VehicleService, useValue: mockVehicleService }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Updated to use standard async/await instead of fakeAsync/tick
  it('should manage the loading modal lifecycle and populate data signals', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    fixture.detectChanges();

    await Promise.resolve();
    fixture.detectChanges()

    expect(app.showModal()).toBe(false);
    expect(app.vehiclesList()).toEqual(mockVehicles);
    expect(app.vehiclesList().length).toBe(2);
    expect(mockVehicleService.loadAndParseVehicles).toHaveBeenCalledTimes(1);
  });

  it('should accurately compute a three-tiered hierarchical tree data path for AG Grid', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    const sampleRow = { Year: 2026, Model: 'Rivian R1T', Drivetrain: 'Quad-Motor' };
    const path = app.getDataPath(sampleRow);

    expect(path).toEqual(['2026', 'Rivian R1T', 'Quad-Motor']);
  });

  it('should have treeData enabled and custom column structures defined', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app.treeData).toBe(true);
    expect(app.colDefs.length).toBe(3);
    expect(app.autoGroupColumnDef.headerName).toBe('Vehicle Maker and Model');
  });
});
