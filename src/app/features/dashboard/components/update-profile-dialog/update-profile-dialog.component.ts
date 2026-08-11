import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
export interface UpdateProfileData {
  loginId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  dateOfBirth: string; // 'dd/mm/yyyy' or ISO — adapt parsing below if needed
  mobileNo: string;
  designation: string;
}
@Component({
  selector: 'app-update-profile-dialog',
  standalone: false,
  templateUrl: './update-profile-dialog.component.html',
  styleUrl: './update-profile-dialog.component.scss'
})
export class UpdateProfileDialogComponent {
 profileForm!: FormGroup;
  saving = false;
 
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<UpdateProfileDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: UpdateProfileData
  ) {}
 
  ngOnInit(): void {
    this.profileForm = this.fb.group({
      firstName: [this.data?.firstName ?? '', [Validators.required]],
      middleName: [this.data?.middleName ?? '', [Validators.required]],
      lastName: [this.data?.lastName ?? '', [Validators.required]],
      email: [this.data?.email ?? '', [Validators.required,Validators.email]],
      dateOfBirth: [  this.data?.dateOfBirth ? this.parseDate(this.data.dateOfBirth): null, [Validators.required]],
      mobileNo: [this.data?.mobileNo ?? '', [Validators.required,Validators.pattern(/^[0-9]{10}$/)]],
      designation: [this.data?.designation ?? ''],
    });
  }
  parseDate(dateStr: string): Date | null {
  if (!dateStr) return null;

  const [day, month, year] = dateStr.split('/').map(Number);

  return new Date(year, month - 1, day);
}
 
  get loginId(): string {
    return this.data?.loginId ?? '';
  }
 
  onSave(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    // Replace with your actual service call.
    // this.accountService.updateProfile(this.profileForm.value).subscribe({
    //   next: (res) => { this.saving = false; this.dialogRef.close(res); },
    //   error: () => this.saving = false,
    // });
    setTimeout(() => {
      this.saving = false;
      this.dialogRef.close(this.profileForm.value); // demo placeholder
    }, 800);
  }
 
  close(): void {
    this.dialogRef.close();
  }
}
