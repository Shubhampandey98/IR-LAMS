import { Component } from '@angular/core';
import {
  LandAssetSummary,
  ProductionUnit,
  ZoneAssetBreakdown
} from '../../core/models/dashboard.model';
import { DashboardDataService } from '../../core/services/dashboard-data.service';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: false
})
export class DashboardComponent {
  readonly summary: LandAssetSummary = this.data.getSummary();
  readonly zoneBreakdown: ZoneAssetBreakdown[] = this.data.getZoneBreakdown();
  readonly productionUnits: ProductionUnit[] = this.data.getProductionUnits();

  constructor(private readonly data: DashboardDataService) {}

  openAppLauncher(): void {
    window.alert('App launcher is not configured in this demo build.');
  }
}
