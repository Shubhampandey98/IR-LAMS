import { Component } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
export interface FaqItem {
  documents?: FaqDocument[];
}
export interface FaqDocument {
  name: string;
  url: string;
  type?: "pdf" | "doc" | "docx" | "xls" | "xlsx";
  safeUrl?: SafeResourceUrl;
}
export interface FaqSection {
  id: string;
  label: string;
  icon: string;
  faqs: FaqItem[];
  documents?: FaqDocument[];
}
@Component({
  selector: "app-flow-manual",
  standalone: false,
  templateUrl: "./flow-manual.component.html",
  styleUrl: "./flow-manual.component.scss",
})
export class FlowManualComponent {
  activeSection: FaqSection;

  sections: FaqSection[] = [
    {
      id: "all",
      label: "All",
      icon: "manage_accounts",
      faqs: [
        {
          documents: [
            {
              name: "LAND HOLDING.pdf",
              url: "assets/document/ALL_PROCESSES.pdf",
              type: "pdf",
            },
          ],
        },
      ],
    },
    {
      id: "land_custodian",
      label: "Land Custodian",
      icon: "person_pin",
      faqs: [
        {
          documents: [
            {
              name: "LAND CUSTODIAN.pdf",
              url: "assets/document/LAND_CUSTODIAN.pdf",
              type: "pdf",
            },
          ],
        },
      ],
    },
    {
      id: "land_holding",
      label: "Land Holding",
      icon: "map",
      faqs: [
        {
          documents: [
            {
              name: "LAND HOLDING.pdf",
              url: "assets/document/LAND_HOLDING.pdf",
              type: "pdf",
            },
          ],
        },
      ],
    },
    {
      id: "vacant_land_plot",
      label: "Vacant Land Plot",
      icon: "crop_square",
      faqs: [
        {
          documents: [
            {
              name: "VACANT LAND PLOT.pdf",
              url: "assets/document/VACANT_LAND_PLOT.pdf",
              type: "pdf",
            },
          ],
        },
      ],
    },
    {
      id: "encroachment",
      label: "Encroachment",
      icon: "warning",
      faqs: [
        {
          documents: [
            {
              name: "ENCROACHMENT MASTER.pdf",
              url: "assets/document/ENCROACHMENT_MASTER.pdf",
              type: "pdf",
            },
          ],
        },
      ],
    },
    {
      id: "geo_tagged_images",
      label: "Geo-Tagged Images",
      icon: "add_a_photo",
      faqs: [
        {
          documents: [
            {
              name: "GEO TAGGED PHOTO.pdf",
              url: "assets/document/GEO_TAGGED_PHOTO.pdf",
              type: "pdf",
            },
          ],
        },
      ],
    },
  ];

  constructor(private sanitizer: DomSanitizer) {
    this.activeSection = this.sections[0];
  }
  ngOnInit() {
    this.sections.forEach((section) => {
      section.faqs.forEach((faq) => {
        faq.documents?.forEach((doc: any) => {
          doc.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(doc.url);
        });
      });
    });
  }

  selectSection(section: FaqSection): void {
    this.activeSection = section;
  }
  getSafeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
