import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
export interface LandHoldingBreakupRow {
  srNo: number;
  state: string;
  area: number;
  mutation: number;
}
 
export interface LandHoldingDetailsData {
  // ---------- Custodian and Accepting Authority Details ----------
  railway: string;               // 'Central Railway (CR)'
  division: string;               // 'Bhusawal (BSL)'
  financialYear: string;          // '2025-2026'
  custodian: string;               // 'SSE/DVL Incharge' — badge
  acceptedBy: string;              // 'ADEN/MMR' — badge
  acceptedOn: string;              // '28/04/2026 11:41:25'
  custodianRemarks: string;        // 'Sir submitted pls'
  authorizerRemarks: string;       // 'Accepted'
 
  // ---------- Total (Track & Structure) ----------
  trackAndYard: number;
  structuresAndBuilding: number;
  totalTrackStructure: number;
 
  // ---------- Plantation/Afforestation/Cultivation ----------
  departmental: number;
  forestDepttOtherGovtBodies: number;
  commercialPlantation: number;
  gmfSchemeForRailwayEmployees: number;
  totalPlantation: number;
 
  // ---------- Commercial Licensing for Railway Related Activities ----------
  oilDepotsBulkInstallations: number;
  privateSiding: number;
  privateFreightTerminals: number;
  shops: number;
  otherCommercialPlots: number;
  totalCommercialLicensing: number;
 
  // ---------- Other Usages ----------
  areaLeasedAt99PercentMarketValue: number;
  areaUnderPisciculture: number;
  areaUnderKvsOtherSchools: number;
  areaUnderReligiousStructures: number;
  landLicensedToConcor: number;
  landEntrustedToRlda: number;
  landEntrustedToDfccil: number;
  anyOtherLandNotIncluded: number;
 
  // ---------- Vacant Land ----------
  vacantLandUnderEncroachment: number;
  vacantLandExcludingEncroachedLand: number;
  totalVacantLand: number;
 
  // ---------- Grand total ----------
  totalLandHolding: number;
 
  // ---------- Breakup of Land Holding and Mutation ----------
  breakupRows: LandHoldingBreakupRow[];
  breakupTotalArea: number;
  breakupTotalMutation: number;
}
@Component({
  selector: 'app-land-holding-details',
  standalone: false,
  templateUrl: './land-holding-details.component.html',
  styleUrl: './land-holding-details.component.scss'
})
export class LandHoldingDetailsComponent {
breakupColumns: string[] = ['srNo', 'state', 'area', 'mutation'];
 
  constructor(
    public dialogRef: MatDialogRef<LandHoldingDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: LandHoldingDetailsData
  ) {}
 
  close(): void {
    this.dialogRef.close();
  }
}
