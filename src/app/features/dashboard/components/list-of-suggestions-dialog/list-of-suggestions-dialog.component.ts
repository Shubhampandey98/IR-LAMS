import { Component, Inject, ViewChild } from '@angular/core';
import { MessageBodyDialogComponent, MessageBodyDialogData } from '../message-body-dialog/message-body-dialog.component';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
export interface SuggestionRow {
  srNo: number;
  messageNo: string;
  senderName: string;
  message: string;
  // Full message detail — used to open MessageBodyDialogComponent on edit click
  detail?: MessageBodyDialogData;
}
 
export interface ListOfSuggestionsDialogData {
  // optional pre-filters (e.g. month/year from the inbox context)
  month?: number;
  year?: number;
}
 
@Component({
  selector: 'app-list-of-suggestions-dialog',
  standalone:false,
  templateUrl: './list-of-suggestions-dialog.component.html',
  styleUrl: './list-of-suggestions-dialog.component.scss',
})
export class ListOfSuggestionsDialogComponent {
displayedColumns: string[] = ['srNo', 'messageNo', 'senderName', 'message', 'messageChain'];
 
  dataSource = new MatTableDataSource<SuggestionRow>([]);
  loading = false;
 
  totalElements = 0;
  pageIndex = 0;
  pageSize = 5;
 
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
 
  constructor(
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<ListOfSuggestionsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ListOfSuggestionsDialogData
  ) {}
 
  ngOnInit(): void {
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
    if (this.paginator) {
      this.paginator.pageIndex = 0;
      this.paginator.pageSize = size;
    }
    this.fetchData();
  }
 
  fetchData(): void {
    this.loading = true;
    // Replace with your actual service call:
    // this.messageService.getSuggestions({
    //   month: this.data?.month, year: this.data?.year,
    //   pageIndex: this.pageIndex, pageSize: this.pageSize,
    // }).subscribe({
    //   next: (res) => { this.dataSource.data = res.rows; this.totalElements = res.totalCount; this.loading = false; },
    //   error: () => this.loading = false,
    // });
    setTimeout(() => {
      this.dataSource.data = [
        {
    srNo: 1,
    messageNo: 'MSG001',
    senderName: 'Rahul Sharma',
    message: 'Please review the pending application.',
  },
  {
    srNo: 2,
    messageNo: 'MSG002',
    senderName: 'Priya Singh',
    message: 'Documents have been uploaded successfully.',
  },
  {
    srNo: 3,
    messageNo: 'MSG003',
    senderName: 'Amit Kumar',
    message: 'Kindly approve the request at the earliest.',
  }
      ];
      this.totalElements = this.dataSource.data.length;
      this.loading = false;
    }, 400);
  }
 
  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
    if(this.dataSource.data.length === 0){
      this.loading =false
    }
  }
 
  onViewChain(row: SuggestionRow): void {
    this.dialog.open(MessageBodyDialogComponent, {
      width: '800px',
      maxWidth: '95vw',
      panelClass: 'mbd-dialog-panel',
      autoFocus: false,
      data: row.detail ?? <MessageBodyDialogData>{
        message: {
          from: row.senderName,
          division: '',
          applicationNo: '',
          date: '',
          messageType: 'Suggestion',
          messageNo: row.messageNo,
          mobNo: '',
          email: '',
          body: row.message,
          attachments: [],
        },
        chain: [],
      },
    });
  }
 
  exportPdf(): void {
    console.warn('exportPdf: wire up jspdf/jspdf-autotable to enable this.');
  }
 
  exportExcel(): void {
    console.warn('exportExcel: wire up the xlsx package to enable this.');
  }
 
  close(): void {
    this.dialogRef.close();
  }
 
  min(a: number, b: number): number {
    return Math.min(a, b);
  }
}
