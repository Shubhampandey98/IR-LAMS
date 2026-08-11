import { Component } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
export interface FaqItem {
  question: string;
  answer: string;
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
  selector: "app-faq-page",
  standalone: false,
  templateUrl: "./faq-page.component.html",
  styleUrl: "./faq-page.component.scss",
})
export class FaqPageComponent {
  activeSection: FaqSection;

  sections: FaqSection[] = [
    {
      id: "video_link",
      label: "IR-LAMS Video Link",
      icon: "play_circle",
      faqs: [
        {
          question: "IR-LAMS Youtube Video Link?",
          answer: "https://youtu.be/mCiqEzOk_ME",
        },
      ],
    },
    {
      id: "nodal_officer",
      label: "Nodal Officer",
      icon: "manage_accounts",
      faqs: [
        {
          question: "How to identify who is Nodal Officer in my division ?",
          answer: `
                  1. Kindly login with Land Security Admin Loginid of your division/PU.
                  2. Go to menu under Administration --> User Management.
                  3. See the panel 'Manage Nodal Officer'. Table for Engg. department are visible.
                  4. In table Current Nodal Officer for that department was shown.`,
        },
        {
          question: "Who is eligible to becomes Nodal Officer of my division ?",
          answer: `        
                  1. Following Roles are eligible for Nodal Officer (Engg. Department) 
                  2. (a) For Divisions : DEN/Land, DEN/G, ADEN/Land, ADEN/G .
                  2. (b) For PU : DY/CE .
                  `,
        },
        {
          question: "How to change Nodal Officer of my division ?",
          answer: `        
                  
                  1. Kindly login with Land Security Admin Loginid of your division/PU.
                  2. Go to menu under Administration --> User Management.
                  3. See the panel 'Manage Nodal Officer'. Table for Engg. department are visible.
                  4. In table see the column 'Select Nodal Officer to Update'. All users eligible for becoming Nodal Officer for that department are shown in the dropdown.
                  5. Select the user from dropdown and click on update.
                  `,
        },
      ],
    },
    {
      id: "land_custodian",
      label: "Land Custodian",
      icon: "person_pin",
      faqs: [
        {
          question: "Who can declare Land Custodians?",
          answer:
            "Declaration of the Land Custodians of the divisions or PUs is to be done by Nodal Officer only.",
        },
        {
          question: "What are the steps for declaring the Land Custodian?",
          answer: `Steps for declaring the Land Custodian:-
                  1. Login with Nodal Officer's login id..
                  2.  Follow the steps mentioned in below pdf.`,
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
          question: "Who can fill the Land Holding details and how?",
          answer:
            "Only Land Custodians can fill land holdings. To know more about data filling & reviewing process kindly read the documents available under menu Help & Support --> Flow Manuals.",
        },
        {
          question: "Who will accept/reject Land Holding details and how ?",
          answer:
            "Respective ADEN will accept/reject Land Holding details. To know more about data filling & reviewing process kindly read the documents available under menu Help & Support --> Flow Manuals. ",
        },
        {
          question:
            "Land Holding data filling & reviewing process and flow manual ?",
          answer:
            "Kindly refer to the attached PDF below for step-by-step guidance.",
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
          question: "Who can fill the Vacant Land Plot details and how?",
          answer:
            "Only Land Custodians can fill vacant land plot details. To know more about data filling & reviewing process kindly read the documents available under menu Help & Support --> Flow Manuals.",
        },
        {
          question: "Who will accept/reject Vacant Land Plot details and how ?",
          answer:
            "Respective ADEN will accept/reject Vacant Land Plot details. To know more about data filling & reviewing process kindly read the documents available under menu Help & Support --> Flow Manuals.",
        },
        {
          question:
            "Vacant Land Plot data filling & reviewing process and flow manual ?",
          answer:
            "Kindly refer to the attached PDF below for step-by-step guidance.",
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
          question: "Who can fill the Encroachment details and how?",
          answer:
            "Only Land Custodians can fill encroachment details. To know more about data filling & reviewing process kindly read the documents available under menu Help & Support --> Flow Manuals.",
        },
        {
          question: "Who will accept/reject Encroachment details and how ?",
          answer:
            "Respective ADEN will accept/reject Encroachment details. To know more about data filling & reviewing process kindly read the documents available under menu Help & Support --> Flow Manuals. ",
        },
        {
          question:
            "Encroachment data filling & reviewing process and flow manual ?",
          answer:
            "Kindly refer to the attached PDF below for step-by-step guidance.",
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
          question: "How to click and upload Geo-tagged photo?",
          answer: `To capture a Geo-Tagged Photo using a mobile device, follow these steps:
                  1. Enable the Location (GPS) setting on your mobile device.
                  2. Capture a clear photo of the land plot.
                  3. Upload the photo directly from your mobile device, or transfer it to your PC/Laptop using a USB (charging) cable and then upload it.
                  4. Do not transfer the image using WhatsApp, Gmail, Telegram, or any other messaging/email application, as these services may remove the geo-location metadata. If the geo-tag information is lost, the image cannot be uploaded to the IR-LAMS portal.
                  If you face any issue, you contact us via Message Center.`,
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
