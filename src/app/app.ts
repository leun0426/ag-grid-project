import { Component, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VehicleService } from '@app/services/vehicle-service/vehicle-service';
import { VehicleModel } from '@app/models/vehicle-model/vehicle-model';
import { LoadingModal } from './components/loading-modal-component/loading-modal-component';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GetDataPath } from 'ag-grid-community';
import { ModuleRegistry } from 'ag-grid-community';
import { AllEnterpriseModule } from 'ag-grid-enterprise';

ModuleRegistry.registerModules([AllEnterpriseModule]);

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoadingModal, AgGridAngular],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public vehiclesList: WritableSignal<VehicleModel[]> = signal<VehicleModel[]>([]);
  public showModal: WritableSignal<boolean> = signal<boolean>(false);
  public treeData = true;

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
    this.loadVehicles()
  }

  public getDataPath: GetDataPath = (data: any) => {
    return [
      String(data.Year),      
      String(data.Model),
      String(data.Drivetrain)
    ];
  };

  public autoGroupColumnDef: ColDef = {
    headerName: 'Vehicle Maker and Model',
    minWidth: 250,
    cellRendererParams: {
      suppressCount: false,
    }
  };

  public colDefs: ColDef[] = [
    { field: 'Make', filter: true, flex: 1 },
    { field: 'Engine', filter: true, flex: 1 },
    { field: 'Doors', filter: true, flex: 1 }
  ];

  async loadVehicles() {
    try {
      this.showModal.set(true);
      const parsedData = await this.vehicleService.loadAndParseVehicles();
      this.vehiclesList.set(parsedData);
    } catch (error) {
      
    } finally {
      this.showModal.set(false);
      console.log(this.vehiclesList())
    }
  }
}
