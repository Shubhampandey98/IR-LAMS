export interface LandAssetSummary {
  landHoldingHectare: number;
  vacantPlotHectare: number;
  encroachedLandHectare: number;
}

export interface ZoneAssetBreakdown {
  code: string;
  landHoldings: number;
  vacantPlot: number;
  encroachedLand: number;
}

export interface ProductionUnit {
  code: string;
  color: string;
}

export interface NavMenuItem {
  label: string;
  children?: NavMenuItem[];
}

export type NavIcon = 'reports' | 'profile' | 'admin' | 'downloads' | 'support';

export interface NavMenu {
  label: string;
  icon: NavIcon;
  items: NavMenuItem[];
}
