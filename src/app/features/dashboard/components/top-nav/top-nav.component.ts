import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { NavMenu, NavMenuItem } from '../../../../core/models/dashboard.model';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { MatDialog } from '@angular/material/dialog';
import { UpdatePasswordData, UpdatePasswordDialogComponent  } from '../update-password-dialog/update-password-dialog.component';
import { UpdateProfileDialogComponent ,UpdateProfileData } from '../update-profile-dialog/update-profile-dialog.component';
import { Router } from '@angular/router';
import { MapHrmsIdComponent, MapHrmsIdDialogData } from '../map-hrms-id/map-hrms-id.component';

@Component({
    selector: 'app-top-nav',
    templateUrl: './top-nav.component.html',
    styleUrls: ['./top-nav.component.scss'],
    standalone: false
})
export class TopNavComponent {
  readonly menus: NavMenu[] = this.data.getNavMenus();

  constructor(private readonly location: Location, private readonly data: DashboardDataService,private dialog: MatDialog,private router: Router) {}

  goBack(): void {
    this.location.back();
  }

  onItemSelected(menu: NavMenu, item: NavMenuItem): void {
    // Wire this up to real navigation/actions once those screens exist.
     if(menu.label =='Reports' && item.label == 'Inactive Custodians Report'){
    this.router.navigate(['/land/inactive-land-custodian']);
    }
     if(menu.label =='Reports' && item.label == 'Land Holding Status'){
    this.router.navigate(['/land/land_holding_custom_report']);
    }
     if(menu.label =='Reports' && item.label == 'Land Holding Summary'){
    this.router.navigate(['/land/land_holding_summary_report']);
    }
    if(menu.label =='Reports' && item.label == "User Feedback Report"){
    this.router.navigate(['/land/lams_feedback_report']);
    }
     if(menu.label =='Admin Masters' && item.label == "Role Permissions"){
    this.router.navigate(['/admin/rolepermission']);
    }
     if(menu.label =='Help & Support' && item.label == "FAQs"){
    this.router.navigate(['/help/faq']);
    }
    if(menu.label =='Help & Support' && item.label == "Flow Manuals"){
    this.router.navigate(['/help/flow_manual']);
    }
     if(menu.label =='Help & Support' && item.label == "Message Center"){
    this.router.navigate(['/help/msgCenter']);
    }
    if(menu.label =='Profile' && item.label == 'Update Password'){
      this.openUpdatePassword();
    }
    if(menu.label =='Profile' && item.label == 'Update Profile'){
      this.openUpdatePassword();
    }
    if(menu.label =='Important Downloads' && item.label == 'Guidelines for identification of vacant railway land under LAMS'){
      this.downloadAndViewPdf();
    }
  }
  downloadAndViewPdf() {
  const pdfUrl = 'assets/document/Guidelines for identification of vacant railway land under LAMS.pdf';

  // View in new tab
  window.open(pdfUrl, '_blank');

  // Download
  const link = document.createElement('a');
  link.href = pdfUrl;
  link.download = 'Guidelines for identification of vacant railway land under LAMS.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
  openUpdatePassword(): void {
    const dialogRef = this.dialog.open(UpdatePasswordDialogComponent, {
      width: '580px',
      maxWidth: '95vw',
      panelClass: 'password-dialog-panel',
      autoFocus: false,
      data: <UpdatePasswordData>{
        loginId: 'crislandadmin',
      },
    });
 
    dialogRef.afterClosed().subscribe((result) => {
      // result = true if password updated, undefined if cancelled
    });
  }
 openUpdateProfile(): void {
    const dialogRef = this.dialog.open(UpdateProfileDialogComponent, {
      width: '660px',
      maxWidth: '95vw',
      panelClass: 'profile-dialog-panel',
      autoFocus: false,
      data: <UpdateProfileData>{
        loginId: 'crislandadmin',
        firstName: 'CRIS',
        middleName: 'LAND',
        lastName: 'ADMIN',
        email: 'shubhampandey99454@gmail.com',
        dateOfBirth: '02/10/1998',
        mobileNo: '7665184825',
        designation: 'CRIS Land Admin',
      },
    });
 
    dialogRef.afterClosed().subscribe((result) => {
      // result = updated profile values if saved, undefined if cancelled
    });
  }
  // mapHrmsId(): void {
  //   window.alert('HRMS ID mapping is not configured in this demo build.');
  // }
  mapHrmsId(): void {
     this.dialog.open(MapHrmsIdComponent, {
        width: '640px',
        maxWidth: '95vw',
        panelClass: 'mhd-dialog-panel',
        autoFocus: false,
        data: <MapHrmsIdDialogData>{
          irLamsUserId: 'CRISLANDADMIN',
        },
      });
    }
  }