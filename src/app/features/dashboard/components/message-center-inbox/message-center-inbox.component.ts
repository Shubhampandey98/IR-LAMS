import { Component, Inject, ViewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MessageBodyDialogComponent, MessageBodyDialogData } from '../message-body-dialog/message-body-dialog.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ListOfSuggestionsDialogComponent, ListOfSuggestionsDialogData } from '../list-of-suggestions-dialog/list-of-suggestions-dialog.component';
export interface InboxMessage {
  srNo: number;
  messageNo: string;
  date: string;
  designation: string;
  loginId: string;
  messageType: string;
  divisionCode: string;
  message: string;
  resolvedStatus: string;
}
 
const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
@Component({
  selector: 'app-message-center-inbox',
  standalone: false,
  templateUrl: './message-center-inbox.component.html',
  styleUrl: './message-center-inbox.component.scss'
})
export class MessageCenterInboxComponent {
 displayedColumns: string[] = [
    'srNo', 'messageNo', 'date', 'designation',
    'messageType', 'divisionCode', 'message', 'resolvedStatus',
  ];
 
  dataSource = new MatTableDataSource<InboxMessage>([]);
  loading = false;
 
  totalElements = 0;
  pageIndex = 0;
  pageSize = 10;
 
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
 
  // ---------- Month navigation ----------
  selectedYear = new Date().getFullYear();
  selectedMonth = new Date().getMonth(); // 0-based
 monthOptions: { label: string; value: number }[] = [];
  // get monthOptions(): { label: string; value: number }[] {
  //     console.log('monthOptions', MONTHS, this.selectedYear);
  //   return MONTHS.map((m, i) => ({ label: `${m}-${this.selectedYear}`, value: i }));
  // }
 private updateMonthOptions(): void {
  this.monthOptions = MONTHS.map((m, i) => ({
    label: `${m}-${this.selectedYear}`,
    value: i
  }));
}
  get currentMonthLabel(): string {
      const month = MONTHS[this.selectedMonth] ?? '';
    return `${MONTHS[this.selectedMonth]}-${this.selectedYear}`.toUpperCase();
  }
 
  get selectedMonthDisplay(): string {
    return `${MONTHS[this.selectedMonth]}-${this.selectedYear}`;
  }
 
  get canGoPrev(): boolean {
    return true; // adjust to your min-date if needed
  }
 
  get canGoNext(): boolean {
    const now = new Date();
    return !(this.selectedYear === now.getFullYear() && this.selectedMonth === now.getMonth());
  }
 
  goToPrevMonth(): void {
    if (this.selectedMonth === 0) {
      this.selectedMonth = 11;
      this.selectedYear--;
    } else {
      this.selectedMonth--;
    }
    this.onMonthChange();
  }
 
  goToNextMonth(): void {
    if (!this.canGoNext) return;
    if (this.selectedMonth === 11) {
      this.selectedMonth = 0;
      this.selectedYear++;
    } else {
      this.selectedMonth++;
    }
    this.onMonthChange();
  }
 
  onMonthDropdownChange(monthIndex: number): void {
    this.selectedMonth = monthIndex;
    this.onMonthChange();
  }
 
  private onMonthChange(): void {
    this.pageIndex = 0;
    if (this.paginator) this.paginator.firstPage();
    this.fetchData();
  }
 
  constructor(private router: Router, private dialog: MatDialog) {}
 
  ngOnInit(): void {
    this.updateMonthOptions();
    this.fetchData();
  }
 
  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }
 
  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.fetchData();
  }
 
  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.pageIndex = 0;
    if (this.paginator) { this.paginator.pageIndex = 0; this.paginator.pageSize = size; }
    this.fetchData();
  }
 
  fetchData(): void {
    this.loading = true;
    // Replace with your actual service call:
    // this.messageService.getInbox({ month: this.selectedMonth + 1, year: this.selectedYear,
    //   pageIndex: this.pageIndex, pageSize: this.pageSize }).subscribe({
    //   next: (res) => { this.dataSource.data = res.rows; this.totalElements = res.totalCount; this.loading = false; },
    //   error: () => this.loading = false,
    // });
    setTimeout(() => {
      this.dataSource.data = [];
      
      this.loading = false;
        this.dataSource.data = [
  {
    srNo: 1,
    messageNo: "MSG-2025-000001",
    date: "06-Jul-2026",
    designation: "Senior Executive Officer - Information Technology Department",
    loginId: "shubham.pandey.it.department.001",
    messageType: "Information",
    divisionCode: "DIV-001",
    message: "This is a sample message to verify the UI alignment, text wrapping, and overall responsiveness of the Angular Material table. The message has been intentionally kept long for testing purposes.",
    resolvedStatus: "Resolved"
  },
  {
    srNo: 2,
    messageNo: "MSG-2025-000002",
    date: "05-Jul-2026",
    designation: "Deputy General Manager - Human Resources and Administration",
    loginId: "deputy.general.manager.hr.admin.2026",
    messageType: "Alert",
    divisionCode: "DIV-102",
    message: "Urgent notification regarding employee attendance records and pending document verification. Kindly review all submitted records before the end of the working day.",
    resolvedStatus: "Pending"
  },
  {
    srNo: 3,
    messageNo: "MSG-2025-000003",
    date: "04-Jul-2026",
    designation: "Chief Financial Planning and Budget Control Officer",
    loginId: "chief.financial.planning.budget.control",
    messageType: "Reminder",
    divisionCode: "DIV-205",
    message: "Reminder to submit the quarterly financial planning report with complete expenditure details, budget allocation, and supporting documentation for management review.",
    resolvedStatus: "Resolved"
  },
  {
    srNo: 4,
    messageNo: "MSG-2025-000004",
    date: "03-Jul-2026",
    designation: "Assistant Director - Software Development and Digital Transformation",
    loginId: "assistant.director.software.development.digital",
    messageType: "Warning",
    divisionCode: "DIV-310",
    message: "System maintenance is scheduled this weekend. Some online services may remain unavailable during the maintenance window. Please save your work before logging out.",
    resolvedStatus: "Pending"
  },
  {
    srNo: 5,
    messageNo: "MSG-2025-000005",
    date: "02-Jul-2026",
    designation: "Regional Operations Manager - North Zone Corporate Office",
    loginId: "regional.operations.manager.north.zone",
    messageType: "Information",
    divisionCode: "DIV-450",
    message: "The regional review meeting has been rescheduled due to administrative reasons. Updated meeting details and agenda will be shared with all participants shortly.",
    resolvedStatus: "Resolved"
  },
  {
    srNo: 6,
    messageNo: "MSG-2025-000006",
    date: "01-Jul-2026",
    designation: "Principal System Analyst and Enterprise Application Administrator",
    loginId: "principal.system.analyst.enterprise.admin",
    messageType: "Notification",
    divisionCode: "DIV-550",
    message: "Application version 3.2.1 has been successfully deployed. Users are requested to clear browser cache if they encounter any display or performance-related issues.",
    resolvedStatus: "Pending"
  }
];
this.totalElements = this.dataSource.data.length
    }, 400);
  }
 
  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }
 
  onCompose(): void {
    // open compose dialog / navigate to compose page
    this.router.navigate(['help/msgCenter/compose']);
    console.log('Compose clicked');
  }
 
  onListOfSuggestions(): void {
    console.log('List of Suggestions clicked');
    this.dialog.open(ListOfSuggestionsDialogComponent, {
    width: '920px',
    maxWidth: '95vw',
    panelClass: 'los-dialog-panel',
    autoFocus: false,
    data: <ListOfSuggestionsDialogData>{
      month: 7,    // optional — pre-filter by month (1-based)
      year: 2026,  // optional — pre-filter by year
    },
  });
  }
 
  onMessageStatics(): void {
    this.router.navigate(['help/msgCenter/statics']);
    console.log('Message Statics clicked');
  }
  openDialog(){
    this.dialog.open(MessageBodyDialogComponent, {
  width: '800px',
  maxWidth: '95vw',
  panelClass: 'mbd-dialog-panel',
  autoFocus: false,
  data: <MessageBodyDialogData>{
    message: {
      from: 'manoj237',
      division: 'SDAH',
      applicationNo: '',
      date: '03/07/2026 15:51:55',
      messageType: 'Issue',
      messageNo: 'R0000049275',
      mobNo: '9002079272',
      email: 'kmanoj8686@gmail.com',
      body: 'Sir the edit option is not available...',
      attachments: [],
    },
    chain: [], // previous reply messages
  },
});
  }
}
