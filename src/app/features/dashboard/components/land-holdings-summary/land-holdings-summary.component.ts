import { ENTER, COMMA } from '@angular/cdk/keycodes';
import { Component, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatChipInputEvent } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { LandHoldingsSummaryDetailsComponent } from '../land-holdings-summary-details/land-holdings-summary-details.component';
export interface LandHolding {
  srNo: number;
  rly: string;
  div:string;
  custodian: string;
  financialYear: string;
  trackStructure: number;
  plantation: number;
  commercialLicensing: number;
  underEncroachment: number;
  excludingEncroachedLand: number;
  otherUsages: number;
  landHoldings: number;
  mutation: number;
}

interface SelectOption {
  value: string;
  label: string;
}
@Component({
  selector: 'app-land-holdings-summary',
  standalone: false,
  templateUrl: './land-holdings-summary.component.html',
  styleUrl: './land-holdings-summary.component.scss'
})
export class LandHoldingsSummaryComponent {
 displayedColumns: string[] = [
    "srNo",
    "rly",
    "custodian",
    "financialYear",
    "trackStructure",
    "plantation",
    "commercialLicensing",
    "underEncroachment",
    "excludingEncroachedLand",
    "otherUsages",
    "landHoldings",
    "mutation",
    "info",
  ];

  // ---------- Two header rows for the grouped headers ----------
  groupHeaderColumns: string[] = [
    "srNo",
    "rly",
    "custodian",
    "financialYear",
    "groupTotalUnder",
    "groupVacantLand",
    "otherUsages",
    "groupTotal",
    "info",
  ];
  subHeaderColumns: string[] = [
    "trackStructure",
    "plantation",
    "commercialLicensing",
    "underEncroachment",
    "excludingEncroachedLand",
    "landHoldings",
    "mutation",
  ];

  dataSource = new MatTableDataSource<LandHolding>([]);
  loading = false;

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // ---------- Filter form state ----------
  readonly separatorKeysCodes = [ENTER, COMMA];

  railwayOptions: SelectOption[] = [
    { value: "ALL", label: "All Railways" },
    { value: "CR", label: "Central Railway" },
    { value: "NR", label: "Northern Railway" },
    { value: "WR", label: "Western Railway" },
    { value: "ER", label: "Eastern Railway" },
    { value: "SR", label: "Southern Railway" },
  ];
  custodianOptions: SelectOption[] = [
    { value: "ALL", label: "All SSE" },
    { value: "SSE_DVL", label: "SSE/DVL Incharge" },
    { value: "SSE_NK", label: "SSE/NK Incharge" },
    { value: "SSE_MMR", label: "SSE/MMR Incharge" },
  ];
  divisionOptions: SelectOption[] = [
    { value: "ALL", label: "ALL Division" },
    { value: "BSL", label: "BSL" },
    { value: "NGP", label: "NGP" },
    { value: "PUNE", label: "PUNE" },
  ];
  financialYearOptions: SelectOption[] = [
    { value: "ALL", label: "All" },
    { value: "2025-2026", label: "2025-2026" },
    { value: "2024-2025", label: "2024-2025" },
  ];

  selectedRailways: SelectOption[] = []; // defaults to "All Railways"
  selectedDivision: SelectOption[] = [];
  selectedCustodians: SelectOption[] = []; // defaults to "All SSE"
  divisionControl = new FormControl("ALL");
  financialYearControl = new FormControl("ALL");

  railwayInputControl = new FormControl("");
  divisionInputControl = new FormControl("");
  custodianInputControl = new FormControl("");
  selectedOption:any = 'railway';
   railwayError = false;
  divisionError=false;
  constructor(private dialog: MatDialog,private router: Router) {}

  ngOnInit(): void {
    this.fetchData();
    this.updateColumns();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  // ---------- Chip helpers (Railway / Custodian) ----------
  private addChip(
    list: SelectOption[],
    options: SelectOption[],
    rawValue: string,
    inputControl: FormControl,
  ): void {
    const value = rawValue.trim();
    if (!value) return;
    console.log("Selected:", value);

    const match = options.find(
      (o) => o.label.toLowerCase() === value.toLowerCase(),
    );
    if (!match) {
      inputControl.setValue("");
      return; // ignore free text that doesn't match a known option
    }

    if (match.value === "ALL") {
      list.length = 0;
      list.push(match);
    } else {
      // Selecting a specific option clears the "All" chip if present.
      const withoutAll = list.filter((o) => o.value !== "ALL");
      if (!withoutAll.some((o) => o.value === match.value)) {
        withoutAll.push(match);
      }
      list.length = 0;
      list.push(...withoutAll);
    }
    inputControl.setValue("");
    console.log("Selected Railways:", this.selectedRailways);
  }

  addRailwayChip(event: MatChipInputEvent): void {
    this.addChip(
      this.selectedRailways,
      this.railwayOptions,
      event.value,
      this.railwayInputControl,
    );
    event.chipInput?.clear();
  }
  addDivisionChip(event: MatChipInputEvent): void {
    this.addChip(
      this.selectedDivision,
      this.divisionOptions,
      event.value,
      this.divisionInputControl,
    );
    event.chipInput?.clear();
  }

  addCustodianChip(event: MatChipInputEvent): void {
    this.addChip(
      this.selectedCustodians,
      this.custodianOptions,
      event.value,
      this.custodianInputControl,
    );
    event.chipInput?.clear();
  }
  onRailwaySelected(event: MatAutocompleteSelectedEvent) {
    console.log(event.option.value);
    this.railwayError = false;
    this.addChip(
      this.selectedRailways,
      this.railwayOptions,
      event.option.value,
      this.railwayInputControl,
    );
  }
  onDivisionSelected(event: MatAutocompleteSelectedEvent) {
    console.log(event.option.value);
     this.divisionError = false;
    this.addChip(
      this.selectedDivision,
      this.divisionOptions,
      event.option.value,
      this.divisionInputControl,
    );
  }
  onCustodianSelected(event: MatAutocompleteSelectedEvent) {
    console.log(event.option.value);
    this.addChip(
      this.selectedCustodians,
      this.custodianOptions,
      event.option.value,
      this.custodianInputControl,
    );
  }

  removeRailwayChip(option: SelectOption): void {
    this.selectedRailways = this.selectedRailways.filter(
      (o) => o.value !== option.value,
    );
    if (this.selectedRailways.length === 0) {
      this.selectedRailways = [];
    }
  }
  removeDivisionChip(option: SelectOption): void {
    this.selectedDivision = this.selectedDivision.filter(
      (o) => o.value !== option.value,
    );
    if (this.selectedDivision.length === 0) {
      this.selectedDivision = [];
    }
  }
  removeCustodianChip(option: SelectOption): void {
    this.selectedCustodians = this.selectedCustodians.filter(
      (o) => o.value !== option.value,
    );
    if (this.selectedCustodians.length === 0) {
      this.selectedCustodians = [];
    }
  }

  // ---------- Filter / fetch ----------
  onGo(): void {
    if (this.selectedRailways.length === 0) {
    this.railwayError = true;
  }
   if (this.selectedDivision.length === 0) {
    this.divisionError = true;
    return
  }
    this.fetchData();
  }

  fetchData(): void {
    this.loading = true;
    // Replace with your actual service call, passing the current filters:
    // const payload = {
    //   railways: this.selectedRailways.map(r => r.value),
    //   division: this.divisionControl.value,
    //   custodians: this.selectedCustodians.map(c => c.value),
    //   financialYear: this.financialYearControl.value,
    // };
    // this.landService.getLandHoldingsStatus(payload).subscribe({
    //   next: (rows) => { this.dataSource.data = rows; this.loading = false; },
    //   error: () => this.loading = false,
    // });

    // Demo placeholder — remove once wired to a real API.
    setTimeout(() => {
      this.dataSource.data = [
        {
          srNo: 1,
          rly: "Northern Railway",
            div: "Delhi",
          custodian: "Engineering",
          financialYear: "2025-26",
          trackStructure: 120.5,
          plantation: 15.2,
          commercialLicensing: 8.7,
          underEncroachment: 3.4,
          excludingEncroachedLand: 117.1,
          otherUsages: 10.6,
          landHoldings: 154.8,
          mutation: 1,
        },
        {
          srNo: 2,
          rly: "Northern Railway",
            div: "Delhi",
          custodian: "Engineering",
          financialYear: "2025-26",
          trackStructure: 120.5,
          plantation: 15.2,
          commercialLicensing: 8.7,
          underEncroachment: 3.4,
          excludingEncroachedLand: 117.1,
          otherUsages: 10.6,
          landHoldings: 154.8,
          mutation: 1,
        },
        {
          srNo: 3,
          rly: "Northern Railway",
            div: "Delhi",
          custodian: "Engineering",
          financialYear: "2025-26",
          trackStructure: 120.5,
          plantation: 15.2,
          commercialLicensing: 8.7,
          underEncroachment: 3.4,
          excludingEncroachedLand: 117.1,
          otherUsages: 10.6,
          landHoldings: 154.8,
          mutation: 1,
        },
        {
          srNo: 4,
          rly: "Northern Railway",
            div: "Delhi",
          custodian: "Engineering",
          financialYear: "2025-26",
          trackStructure: 120.5,
          plantation: 15.2,
          commercialLicensing: 8.7,
          underEncroachment: 3.4,
          excludingEncroachedLand: 117.1,
          otherUsages: 10.6,
          landHoldings: 154.8,
          mutation: 1,
        },
      ];
      this.loading = false;
    }, 400);
  }

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  onPageSizeChange(size: number): void {
    if (this.paginator) {
      this.paginator.pageSize = size;
      this.paginator.firstPage();
    }
  }

  // onViewHoldingDetails(row: LandHolding): void {
  //   // Hook this up to your details dialog / route, e.g.:
  //   // this.dialog.open(HoldingDetailsDialogComponent, { data: row });
  //   console.log("View holding details for", row);
  //   this.router.navigate(['/land/land_holding_summary_report_details']);
  // }

  // ---------- Export actions ----------
  exportCsv(): void {
    const rows = this.dataSource.filteredData;
    const header = [
      "Sr No",
      "Rly",
      "Div",
      "Custodian",
      "Financial Year",
      "Track & Structure",
      "Plantation/Afforestation/Cultivation",
      "Commercial Licensing",
      "Under Encroachment",
      "Excluding Encroached Land",
      "Other Usages",
      "Land Holdings",
      "Mutation",
    ];
    const lines = rows.map((r) =>
      [
        r.srNo,
        r.rly,
        r.custodian,
        r.financialYear,
        r.trackStructure,
        r.plantation,
        r.commercialLicensing,
        r.underEncroachment,
        r.excludingEncroachedLand,
        r.otherUsages,
        r.landHoldings,
        r.mutation,
      ].join(","),
    );
    const csv = [header.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "land-holdings-status.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  copyToClipboard(): void {
    const rows = this.dataSource.filteredData;
    const text = rows
      .map(
        (r) =>
          `${r.srNo}\t${r.rly}\t${r.custodian}\t${r.financialYear}\t${r.landHoldings}\t${r.mutation}`,
      )
      .join("\n");
    navigator.clipboard?.writeText(text);
  }

  printTable(): void {
    window.print();
  }

  exportPdf(): void {
    // Requires a PDF library (e.g. jspdf + jspdf-autotable) — not bundled by
    // default. Install it and implement here if PDF export is needed.
    console.warn("exportPdf: wire up jspdf/jspdf-autotable to enable this.");
  }

  exportExcel(): void {
    // Requires a spreadsheet library (e.g. xlsx / SheetJS) — not bundled by
    // default. Install it and implement here if Excel export is needed.
    console.warn("exportExcel: wire up the xlsx package to enable this.");
  }
    onViewHoldingDetails(row?:any): void {
      const dialogRef = this.dialog.open(LandHoldingsSummaryDetailsComponent, {
        width: '2000px',
        maxWidth: '95vw',
        height:'90vh',
        panelClass: 'password-dialog-panel',
        autoFocus: false,
        data: <LandHoldingsSummaryDetailsComponent>{},
      });
   
      dialogRef.afterClosed().subscribe((result) => {
        // result = true if password updated, undefined if cancelled
      });
    }
  updateColumns() {
  if (this.selectedOption === 'division') {
    this.displayedColumns = [
      "srNo",
      "rly",
      "div",
      "custodian",
      "financialYear",
      "trackStructure",
      "plantation",
      "commercialLicensing",
      "underEncroachment",
      "excludingEncroachedLand",
      "otherUsages",
      "landHoldings",
      "mutation",
      "info",
    ];

    this.groupHeaderColumns = [
      "srNo",
      "rly",
      "div",
      "custodian",
      "financialYear",
      "groupTotalUnder",
      "groupVacantLand",
      "otherUsages",
      "groupTotal",
      "info",
    ];
  } else {
    this.displayedColumns = [
      "srNo",
      "rly",
      "custodian",
      "financialYear",
      "trackStructure",
      "plantation",
      "commercialLicensing",
      "underEncroachment",
      "excludingEncroachedLand",
      "otherUsages",
      "landHoldings",
      "mutation",
      "info",
    ];

    this.groupHeaderColumns = [
      "srNo",
      "rly",
      "custodian",
      "financialYear",
      "groupTotalUnder",
      "groupVacantLand",
      "otherUsages",
      "groupTotal",
      "info",
    ];
      this.dataSource.data = [
        {
          srNo: 1,
          rly: "Northern Railway",
           div: "Delhi",
          custodian: "Engineering",
          financialYear: "2025-26",
          trackStructure: 120.5,
          plantation: 15.2,
          commercialLicensing: 8.7,
          underEncroachment: 3.4,
          excludingEncroachedLand: 117.1,
          otherUsages: 10.6,
          landHoldings: 154.8,
          mutation: 1,
        },
        {
          srNo: 2,
          rly: "Northern Railway",
            div: "Delhi",
          custodian: "Engineering",
          financialYear: "2025-26",
          trackStructure: 120.5,
          plantation: 15.2,
          commercialLicensing: 8.7,
          underEncroachment: 3.4,
          excludingEncroachedLand: 117.1,
          otherUsages: 10.6,
          landHoldings: 154.8,
          mutation: 1,
        },
        {
          srNo: 3,
          rly: "Northern Railway",
            div: "Delhi",
          custodian: "Engineering",
          financialYear: "2025-26",
          trackStructure: 120.5,
          plantation: 15.2,
          commercialLicensing: 8.7,
          underEncroachment: 3.4,
          excludingEncroachedLand: 117.1,
          otherUsages: 10.6,
          landHoldings: 154.8,
          mutation: 1,
        },
        {
          srNo: 4,
          rly: "Northern Railway",
            div: "Delhi",
          custodian: "Engineering",
          financialYear: "2025-26",
          trackStructure: 120.5,
          plantation: 15.2,
          commercialLicensing: 8.7,
          underEncroachment: 3.4,
          excludingEncroachedLand: 117.1,
          otherUsages: 10.6,
          landHoldings: 154.8,
          mutation: 1,
        },
      ];
  }
}
}
