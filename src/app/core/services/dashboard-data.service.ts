import { Injectable } from '@angular/core';
import {
  LandAssetSummary,
  NavMenu,
  ProductionUnit,
  ZoneAssetBreakdown
} from '../models/dashboard.model';

/**
 * Stands in for a real API while there is no backend wired up.
 * Replace each getter's body with an HttpClient call, e.g.
 *   this.http.get<LandAssetSummary>(`${environment.apiBaseUrl}/dashboard/summary`)
 * once the IR-LAMS reporting API is available — every consumer of this
 * service only depends on the shape, not where the data comes from.
 */
@Injectable({ providedIn: 'root' })
export class DashboardDataService {
  getSummary(): LandAssetSummary {
    return {
      landHoldingHectare: 468118.0585,
      vacantPlotHectare: 19594.38344,
      encroachedLandHectare: 1001.7953
    };
  }

  getZoneBreakdown(): ZoneAssetBreakdown[] {
    return [
      { code: 'CR', landHoldings: 34675.2, vacantPlot: 14534.0, encroachedLand: 7455.2 },
      { code: 'ECOR', landHoldings: 19814.4, vacantPlot: 830.4, encroachedLand: 42.4 },
      { code: 'ECR', landHoldings: 39628.8, vacantPlot: 1660.6, encroachedLand: 84.8 },
      { code: 'ER', landHoldings: 12384.0, vacantPlot: 519.0, encroachedLand: 26.5 },
      { code: 'MRK', landHoldings: 19814.4, vacantPlot: 830.4, encroachedLand: 42.4 },
      { code: 'NCR', landHoldings: 24768.0, vacantPlot: 1037.8, encroachedLand: 53.0 },
      { code: 'NER', landHoldings: 22291.2, vacantPlot: 934.0, encroachedLand: 47.7 },
      { code: 'NFR', landHoldings: 49536.0, vacantPlot: 2075.6, encroachedLand: 106.0 },
      { code: 'NR', landHoldings: 54489.6, vacantPlot: 2283.1, encroachedLand: 116.6 },
      { code: 'NWR', landHoldings: 22291.2, vacantPlot: 934.0, encroachedLand: 47.7 },
      { code: 'SCOR', landHoldings: 18576.0, vacantPlot: 778.3, encroachedLand: 39.8 },
      { code: 'SCR', landHoldings: 21052.8, vacantPlot: 882.1, encroachedLand: 45.1 },
      { code: 'SECR', landHoldings: 23529.6, vacantPlot: 985.9, encroachedLand: 50.4 },
      { code: 'SER', landHoldings: 26006.4, vacantPlot: 1090.0, encroachedLand: 55.7 },
      { code: 'SR', landHoldings: 22291.2, vacantPlot: 934.0, encroachedLand: 47.7 },
      { code: 'SWR', landHoldings: 16099.2, vacantPlot: 674.6, encroachedLand: 34.5 },
      { code: 'WCR', landHoldings: 11145.6, vacantPlot: 467.0, encroachedLand: 23.9 },
      { code: 'WR', landHoldings: 29721.6, vacantPlot: 1245.5, encroachedLand: 63.6 },
      { code: 'BLW', landHoldings: 0, vacantPlot: 0, encroachedLand: 0 },
      { code: 'CLW', landHoldings: 0, vacantPlot: 0, encroachedLand: 0 },
      { code: 'DMW', landHoldings: 8.5, vacantPlot: 1.2, encroachedLand: 0 },
      { code: 'ICF', landHoldings: 0, vacantPlot: 0, encroachedLand: 0 },
      { code: 'MCF', landHoldings: 4.0, vacantPlot: 0, encroachedLand: 0 },
      { code: 'RCF', landHoldings: 0, vacantPlot: 0, encroachedLand: 0 },
      { code: 'RDSO', landHoldings: 0, vacantPlot: 0, encroachedLand: 0 },
      { code: 'RWF', landHoldings: 0, vacantPlot: 0, encroachedLand: 0 },
      { code: 'RWP', landHoldings: 0, vacantPlot: 0, encroachedLand: 0 }
    ];
  }

  getProductionUnits(): ProductionUnit[] {
    return [
      { code: 'BLW', color: '#1fb6a4' },
      { code: 'CLW', color: '#f5a623' },
      { code: 'DMW', color: '#e8368f' },
      { code: 'ICF', color: '#2f8fe0' },
      { code: 'MCF', color: '#8a63d2' },
      { code: 'RCF', color: '#6b7280' },
      { code: 'RWF', color: '#1fb6a4' },
      { code: 'RWP', color: '#f5a623' },
      { code: 'RDSO', color: '#e8368f' }
    ];
  }

  getNavMenus(): NavMenu[] {
    return [
      {
        label: 'Reports',
        icon: 'reports',
        items: [
          { label: 'Land Custodians',
            children: [
            { label: 'Inactive Custodians Report' },
          ]
          },
          { label: 'Land Holdings' ,
            children:[
              {label:'Land Holding Status'},
              {label:'Land Holding Summary'}
            ]
          },
          { label: 'Vacant Plot',
            children:[
              {label:'Vacant Plot'},
              {label:'Vacant Plot Status'},
              {label:'Vacant Plot Summary'}
            ]
           },
          { label: 'Enrochament',
             children:[
              {label:'Enrochament Status'},
              {label:'Monthely Enrochament'},
              {label:'Enrochament Summary'}
            ]
           },
           {
            label:'User Feedback Report'
           }
        ]
      },
      // {
      //   label: 'Profile',
      //   icon: 'profile',
      //   items: [
      //     { label: 'Update Password' },
      //     { label: 'Update Profile' }
      //   ]
      // },
      {
        label: 'Admin Masters',
        icon: 'admin',
        items: [
          { label: 'Role Permissions' },
        ]
      },
      {
        label: 'Important Downloads',
        icon: 'downloads',
        items: [
          { label: 'Guidelines for identification of vacant railway land under LAMS' },
        ]
      },
      {
        label: 'Help & Support',
        icon: 'support',
        items: [
          { label: 'FAQs' },
          { label: 'Flow Manuals' },
          { label: 'Message Center' }
        ]
      }
    ];
  }
}
