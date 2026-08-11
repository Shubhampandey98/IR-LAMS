import { Component, ElementRef, Input, NgZone, ViewChild } from '@angular/core';
import { ProductionUnit } from '../../../../core/models/dashboard.model';

interface ZoneLabel {
  code: string;
  x: number;
  y: number;
}

/**
 * Renders the "Indian Railways" panel: header, a stylised low-poly map
 * standing in for the real zone-wise GIS layer, and the production
 * units strip. The map is an illustrative abstraction (not a
 * geographically accurate boundary dataset) — swap the <svg> body for
 * a real GeoJSON-driven map once that data source is available.
 */
@Component({
    selector: 'app-india-zone-map',
    templateUrl: './india-zone-map.component.html',
    styleUrls: ['./india-zone-map.component.scss'],
    standalone: false
})
export class IndiaZoneMapComponent {
  @Input() productionUnits: ProductionUnit[] = [];

  @ViewChild('svgMap', { static: true })
  svgMap!: ElementRef<HTMLObjectElement>;

  selectedZone = '';
constructor(private ngZone: NgZone) {}
ngAfterViewInit(): void {

  this.svgMap.nativeElement.addEventListener('load', () => {

    const svgDoc =
      this.svgMap.nativeElement.contentDocument;

    if (!svgDoc) {
      return;
    }

    const zones =
      svgDoc.querySelectorAll('.zoneboundaries');

    // Default Active Zone
    const defaultZone =
    //   svgDoc.querySelector('[data-id=]');

    // defaultZone?.classList.add('active-zone');

    zones.forEach((zone: any) => {

      zone.style.cursor = 'pointer';

      zone.addEventListener('click', () => {

        zones.forEach((z: any) =>
          z.classList.remove('active-zone')
        );

        zone.classList.add('active-zone');

        this.ngZone.run(() => {

          this.selectedZone =
            zone.getAttribute('data-id') || '';

          console.log('Selected Zone:', this.selectedZone);

        });

      });

    });

    const style = svgDoc.createElementNS(
      'http://www.w3.org/2000/svg',
      'style'
    );

    style.textContent = `
      .zoneboundaries{
          fill:#6b7280 !important;
          stroke:#ffffff !important;
          stroke-width:2 !important;
          cursor:pointer;
          transition:all .3s ease;
      }

      .zoneboundaries:hover{
          fill:#0ea5e9 !important;
      }

      .active-zone{
          fill:#f59e0b !important;
          stroke:#ffffff !important;
          stroke-width:3 !important;
      }
    `;

    svgDoc.documentElement.appendChild(style);

  });

}
}
