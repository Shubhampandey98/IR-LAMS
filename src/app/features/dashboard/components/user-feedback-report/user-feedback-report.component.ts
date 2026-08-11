import { Component, ViewChild } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { MatPaginator, PageEvent } from "@angular/material/paginator";
import { MatSort } from "@angular/material/sort";
import { MatTableDataSource } from "@angular/material/table";
export interface UserFeedbackRow {
  srNo: number;
  railway: string;
  goodCount: number;
  goodPercent: string;
  averageCount: number;
  averagePercent: string;
  poorCount: number;
  poorPercent: string;
  totalCount: number;
}
@Component({
  selector: "app-user-feedback-report",
  standalone: false,
  templateUrl: "./user-feedback-report.component.html",
  styleUrl: "./user-feedback-report.component.scss",
})
export class UserFeedbackReportComponent {
  displayedColumns: string[] = [
    "srNo",
    "railway",
    "goodCount",
    "goodPercent",
    "averageCount",
    "averagePercent",
    "poorCount",
    "poorPercent",
    "totalCount",
  ];

  // ---------- Two header rows for the grouped "Rating" header ----------
  groupHeaderColumns: string[] = [
    "srNo",
    "railway",
    "groupRating",
    "totalCount",
  ];
  subHeaderColumns: string[] = ["goodLabel", "averageLabel", "poorLabel"];
  // third row: Count / % under each rating group
  countPercentColumns: string[] = [
    "goodCount",
    "goodPercent",
    "averageCount",
    "averagePercent",
    "poorCount",
    "poorPercent",
  ];

  dataSource = new MatTableDataSource<UserFeedbackRow>([]);
  loading = false;

  // ---------- Server-side pagination state ----------
  totalElements = 0;
  pageIndex = 0;
  pageSize = 10;

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // ---------- Date filter ----------
  fromDateControl = new FormControl(
    this.defaultFromDate(),
    Validators.required,
  );
  toDateControl = new FormControl(this.defaultToDate(), Validators.required);

  constructor() {}

  ngOnInit(): void {
    this.fetchData();
  }

  ngAfterViewInit(): void {
    // dataSource.paginator is intentionally NOT linked — mat-paginator here
    // drives a server fetch (onPageChange) rather than slicing an
    // in-memory array, same pattern as the other report components.
    this.dataSource.sort = this.sort;
  }

  private defaultFromDate(): Date {
    return new Date(new Date().getFullYear(), 0, 1); // Jan 1 of current year
  }

  private defaultToDate(): Date {
    return new Date(); // today
  }

  onGo(): void {
    this.pageIndex = 0;
    this.fromDateControl.markAsTouched();
    this.toDateControl.markAsTouched();

    if (this.fromDateControl.invalid || this.toDateControl.invalid) {
      return;
    }
    if (this.paginator) {
      this.paginator.firstPage();
    }
    this.fetchData();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.fetchData();
  }

  fetchData(): void {
    this.loading = true;
    // Replace with your actual service call, passing the date range + paging:
    // const payload = {
    //   fromDate: this.fromDateControl.value,
    //   toDate: this.toDateControl.value,
    //   pageIndex: this.pageIndex,
    //   pageSize: this.pageSize,
    // };
    // this.feedbackService.getUserFeedbackReport(payload).subscribe({
    //   next: (res) => {
    //     this.dataSource.data = res.rows;
    //     this.totalElements = res.totalCount;
    //     this.loading = false;
    //   },
    //   error: () => this.loading = false,
    // });

    // Demo placeholder — remove once wired to a real API.
    setTimeout(() => {
      this.dataSource.data = [
  {
    srNo: 1,
    railway: 'Northern Railway',
    totalCount: 120,
    goodCount: 80,
    goodPercent: '66.67%',
    averageCount: 30,
    averagePercent: '25.00%',
    poorCount: 10,
    poorPercent: '8.33%'
  },
  {
    srNo: 2,
    railway: 'Western Railway',
    totalCount: 95,
    goodCount: 55,
    goodPercent: '57.89%',
    averageCount: 25,
    averagePercent: '26.32%',
    poorCount: 15,
    poorPercent: '15.79%'
  },
  {
    srNo: 3,
    railway: 'Central Railway',
    totalCount: 150,
    goodCount: 110,
    goodPercent: '73.33%',
    averageCount: 25,
    averagePercent: '16.67%',
    poorCount: 15,
    poorPercent: '10.00%'
  }
];

this.totalElements = this.dataSource.data.length;
      this.loading = false;
    }, 400);
  }
}
