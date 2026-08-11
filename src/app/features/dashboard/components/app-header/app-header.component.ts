import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { AuthenticatedUser } from '../../../../core/models/user.model';
import { IconMenuItem } from '../icon-menu/icon-menu.component';
import { MatDialog } from '@angular/material/dialog';
import { UpdatePasswordData, UpdatePasswordDialogComponent } from '../update-password-dialog/update-password-dialog.component';
import { UpdateProfileData, UpdateProfileDialogComponent } from '../update-profile-dialog/update-profile-dialog.component';

@Component({
    selector: 'app-header',
    templateUrl: './app-header.component.html',
    styleUrls: ['./app-header.component.scss'],
    standalone: false
})
export class AppHeaderComponent {
  user: AuthenticatedUser | null = null;

  readonly quickLinks: IconMenuItem[] = [
    { label: 'Pending Approvals', meta: '6' },
    { label: 'My Tasks', meta: '12' },
    { label: 'Recent Activity' }
  ];

  readonly notifications: IconMenuItem[] = [
    { label: 'Encroachment report submitted', meta: '2h ago' },
    { label: 'Lease renewal due — Plot #4821', meta: '1d ago' },
    { label: 'New circular published', meta: '3d ago' }
  ];

  readonly settingsItems: IconMenuItem[] = [
    { label: 'Preferences' },
    { label: 'Theme' },
    { label: 'Language' }
  ];

  readonly profileItems: IconMenuItem[] = [
    { label: 'My Profile' },
    { label: 'Change Password' },
    { label: 'Sign out' }
  ];

  constructor(private readonly auth: AuthService, private readonly router: Router,private dialog: MatDialog) {
    // this.auth.user$.subscribe((user) => (this.user = user));
  }

  goHome(): void {
    this.router.navigate(['/dashboard']);
  }

  onMenuAction(item: IconMenuItem): void {
    if (item.label === 'Sign out') {
      this.auth.logout();
      this.router.navigate(['/login']);
      return;
    }
     if (item.label === 'Change Password') {
      this.openUpdatePassword();
      return;
    }
     if (item.label === 'My Profile') {
      this.openUpdateProfile();
      return;
    }
    window.alert(item.label);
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
}
