import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { VehicleModel } from "@app/models/vehicle-model/vehicle-model";
import Papa from 'papaparse';

@Injectable({
  providedIn: 'root'
})

export class VehicleService {
  private csvUrl = 'resources/vehicles-last-decade.csv';

  public loadAndParseVehicles(): Promise<VehicleModel[]> {
    return new Promise((resolve, reject) => {
      Papa.parse<VehicleModel>(this.csvUrl, {
        download: true,
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          console.log(results)
          resolve(results.data);
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
}