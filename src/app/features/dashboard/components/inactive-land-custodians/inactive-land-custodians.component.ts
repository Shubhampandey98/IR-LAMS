import { Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
export interface LandCustodian {
  srNo: number;
  division: string;
  custodians: string;
}
@Component({
  selector: 'app-inactive-land-custodians',
  standalone: false,
  templateUrl: './inactive-land-custodians.component.html',
  styleUrl: './inactive-land-custodians.component.scss'
})
export class InactiveLandCustodiansComponent {
displayedColumns: string[] = ['srNo', 'division', 'custodians'];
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
      this.dataSource.data = [
  {
    "srNo": 1,
    "division": "Finance",
    "custodians": "Rahul Sharma"
  },
  {
    "srNo": 2,
    "division": "Human Resources",
    "custodians": "Amit Kumar"
  },
  {
    "srNo": 3,
    "division": "Information Technology",
    "custodians": "Priya Verma"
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
