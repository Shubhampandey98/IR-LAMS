import { Component, Input } from '@angular/core';
import { ZoneAssetBreakdown } from '../../../../core/models/dashboard.model';

interface Tick {
  value: number;
  y: number;
  label: string;
}

interface BarGroup {
  code: string;
  labelX: number;
  land: { x: number; y: number; h: number };
  vacant: { x: number; y: number; h: number };
  encroached: { x: number; y: number; h: number };
}

const LEFT_MARGIN = 46;
const TOP_MARGIN = 10;
const PLOT_HEIGHT = 230;
const BOTTOM_MARGIN = 64;
const RIGHT_MARGIN = 12;
const SLOT_WIDTH = 40;
const BAR_WIDTH = 9;
const BAR_GAP = 2;
const GROUP_OFFSET = (SLOT_WIDTH - (BAR_WIDTH * 3 + BAR_GAP * 2)) / 2;

@Component({
    selector: 'app-land-asset-chart',
    templateUrl: './land-asset-chart.component.html',
    styleUrls: ['./land-asset-chart.component.scss'],
    standalone: false
})
export class LandAssetChartComponent {
  private zones: ZoneAssetBreakdown[] = [];

  readonly leftMargin = LEFT_MARGIN;
  readonly topMargin = TOP_MARGIN;
  readonly plotHeight = PLOT_HEIGHT;
  readonly slotWidth = SLOT_WIDTH;
  readonly barWidth = BAR_WIDTH;

  niceMax = 10000;
  ticks: Tick[] = [];
  bars: BarGroup[] = [];

  @Input() set data(value: ZoneAssetBreakdown[]) {
    this.zones = value ?? [];
    this.recompute();
  }

  get plotWidth(): number {
    return this.zones.length * SLOT_WIDTH;
  }

  get chartWidth(): number {
    return LEFT_MARGIN + this.plotWidth + RIGHT_MARGIN;
  }

  get chartHeight(): number {
    return TOP_MARGIN + PLOT_HEIGHT + BOTTOM_MARGIN;
  }

  get baselineY(): number {
    return TOP_MARGIN + PLOT_HEIGHT;
  }

  private recompute(): void {
    const landMax = Math.max(1, ...this.zones.map((z) => z.landHoldings));
    this.niceMax = Math.ceil(landMax / 10000) * 10000 || 10000;

    this.ticks = [0, 0.25, 0.5, 0.75, 1].map((fraction) => {
      const value = this.niceMax * fraction;
      return {
        value,
        y: TOP_MARGIN + PLOT_HEIGHT - fraction * PLOT_HEIGHT,
        label: value >= 1000 ? `${Math.round(value / 1000)}K` : `${Math.round(value)}`
      };
    });

    this.bars = this.zones.map((zone, index) => {
      const groupX = LEFT_MARGIN + index * SLOT_WIDTH + GROUP_OFFSET;
      const land = this.barRect(zone.landHoldings, groupX);
      const vacant = this.barRect(zone.vacantPlot, groupX + BAR_WIDTH + BAR_GAP);
      const encroached = this.barRect(zone.encroachedLand, groupX + (BAR_WIDTH + BAR_GAP) * 2);
      const landholding= zone.landHoldings;
      const vacantPlot =zone.vacantPlot;
      const encroachedLand = zone.encroachedLand
      return {
        code: zone.code,
        labelX: LEFT_MARGIN + index * SLOT_WIDTH + SLOT_WIDTH / 2,
        land,
        vacant,
        encroached,
        encroachedLand,
        vacantPlot,
        landholding
      };
    });
  }

  private barRect(value: number, x: number): { x: number; y: number; h: number } {
    const h = value > 0 ? Math.max((value / this.niceMax) * PLOT_HEIGHT, 1.5) : 0;
    return { x, y: this.baselineY - h, h };
  }
  onHover() {
  console.log('hover working');
}
getLandTooltip(bar: any): string {
  return `Hectare Land Holding: ${bar.landholding}k`;
}
getVacantTooltip(bar: any): string {
  return `Hectare Vacant Plot: ${bar.vacantPlot}`;
}

getEncroachedTooltip(bar: any): string {
  return `Hectare Encroached Land: ${bar.encroachedLand}`;
}
}
