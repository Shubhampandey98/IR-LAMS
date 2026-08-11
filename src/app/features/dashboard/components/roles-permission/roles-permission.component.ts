import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AddPermissionComponent, AddPermissionDialogData } from '../add-permission/add-permission.component';
export interface PermissionRow {
  srNo: number;
  permission: string;     // e.g. 'admin:master:*'
  roleIds: string[];      // underlying role ids, used when opening the edit dialog
  roles: string[];        // display labels, e.g. ['CRIS Land Admin']
}
@Component({
  selector: 'app-roles-permission',
  standalone: false,
  templateUrl: './roles-permission.component.html',
  styleUrl: './roles-permission.component.scss'
})
export class RolesPermissionComponent {
 displayedColumns: string[] = ['srNo', 'permission', 'roles', 'action'];
 
  dataSource = new MatTableDataSource<PermissionRow>([]);
  loading = false;
 
  // ---------- Server-side pagination state ----------
  totalElements = 0;
  pageIndex = 0;
  pageSize = 10;
 
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
 
  constructor(private dialog: MatDialog) {}
 
  ngOnInit(): void {
    this.fetchData();
  }
 
  ngAfterViewInit(): void {
    // dataSource.paginator intentionally NOT linked — mat-paginator drives
    // a server fetch (onPageChange) instead of slicing an in-memory array,
    // same pattern as the other report/list components.
    this.dataSource.sort = this.sort;
  }
 
  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.fetchData();
  }
 
  fetchData(): void {
    this.loading = true;
    // Replace with your actual service call, passing paging + search:
    // const payload = { search: this.searchTerm, pageIndex: this.pageIndex, pageSize: this.pageSize };
    // this.permissionService.getRolesPermissions(payload).subscribe({
    //   next: (res) => {
    //     this.dataSource.data = res.rows;
    //     this.totalElements = res.totalCount; // e.g. 15
    //     this.loading = false;
    //   },
    //   error: () => this.loading = false,
    // });
 
    // Demo placeholder — remove once wired to a real API.
    setTimeout(() => {
      this.dataSource.data = [];
      this.totalElements = 0;
      this.loading = false;
    }, 400);
  }
 
  applyFilter(event: Event): void {
    // With server-side paging, ideally send this to the API + re-fetch
    // page 0 instead of filtering only the currently-loaded page.
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }
 
  // ---------- Add / Update via AddPermissionDialogComponent ----------
  openAddPermission(): void {
    const dialogRef = this.dialog.open(AddPermissionComponent, {
      width: '800px',
      maxWidth: '95vw',
      panelClass: 'apd-dialog-panel',
      autoFocus: false,
      data: <AddPermissionDialogData>{},
    });
 
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.fetchData(); // refresh the list after a successful save
      }
    });
  }
 
  openUpdatePermission(row: PermissionRow): void {
    const dialogRef = this.dialog.open(AddPermissionComponent, {
      width: '800px',
      maxWidth: '95vw',
      panelClass: 'apd-dialog-panel',
      autoFocus: false,
      data: <AddPermissionDialogData>{
        permissionName: row.permission,
        active: true, // wire this to the row's real active flag once your API exposes it
        selectedRoleIds: row.roleIds,
      },
    });
 
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.fetchData();
      }
    });
  }
 
  // ---------- Export actions ----------
  exportCsv(): void {
    const rows = this.dataSource.filteredData;
    const header = ['Sr No', 'Permission', 'Roles'];
    const lines = rows.map((r) => [r.srNo, r.permission, r.roles.join('; ')].join(','));
    const csv = [header.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'roles-permission.csv';
    link.click();
    URL.revokeObjectURL(link.href);
  }
 
  copyToClipboard(): void {
    const rows = this.dataSource.filteredData;
    const text = rows.map((r) => `${r.srNo}\t${r.permission}\t${r.roles.join(', ')}`).join('\n');
    navigator.clipboard?.writeText(text);
  }
 
  printTable(): void {
    window.print();
  }
}
