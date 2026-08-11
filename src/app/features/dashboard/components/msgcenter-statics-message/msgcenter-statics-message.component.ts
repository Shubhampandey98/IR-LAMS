import { Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
export interface LandCustodian {
  srNo: number;
  month: string;
  totalissue: string;
  resolved:string;
  inprogress:string;
  pending:string
}
@Component({
  selector: 'app-msgcenter-statics-message',
  standalone: false,
  templateUrl: './msgcenter-statics-message.component.html',
  styleUrl: './msgcenter-statics-message.component.scss'
})
export class MsgcenterStaticsMessageComponent {
displayedColumns: string[] = ['srNo', 'month','totalissue', 'resolved','inprogress','pending'];
  dataSource = new MatTableDataSource<LandCustodian>([]);
 
  loading = false;
 
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
 
  constructor() {}
 
  ngOnInit(): void {
    this.fetchData();
  }
 
  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }
 
  fetchData(): void {
    this.loading = true;
    // Replace with your actual service call, e.g.:
    // this.landService.getInactiveCustodians().subscribe({
    //   next: (rows) => { this.dataSource.data = rows; this.loading = false; },
    //   error: () => this.loading = false,
    // });
 
    // Demo placeholder — remove once wired to a real API.
    setTimeout(() => {
      this.dataSource.data =[
  {
    "srNo": 1,
    "month": "January",
    "totalissue": "120",
    "resolved": "95",
    "inprogress": "15",
    "pending": "10"
  },
  {
    "srNo": 2,
    "month": "February",
    "totalissue": "135",
    "resolved": "110",
    "inprogress": "12",
    "pending": "13"
  },
  {
    "srNo": 3,
    "month": "March",
    "totalissue": "150",
    "resolved": "125",
    "inprogress": "18",
    "pending": "7"
  },
  {
    "srNo": 4,
    "month": "April",
    "totalissue": "142",
    "resolved": "118",
    "inprogress": "14",
    "pending": "10"
  },
  {
    "srNo": 5,
    "month": "May",
    "totalissue": "160",
    "resolved": "135",
    "inprogress": "16",
    "pending": "9"
  }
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
}
