import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
export interface DocumentRow {
  id: number;
  file: File | null;
  fileName: string;
}
@Component({
  selector: 'app-msgcenter-compose-message',
  standalone: false,
  templateUrl: './msgcenter-compose-message.component.html',
  styleUrl: './msgcenter-compose-message.component.scss'
})
export class MsgcenterComposeMessageComponent {
@Output() backToInbox = new EventEmitter<void>();
 
  form!: FormGroup;
 
  maxChars = 1000;
  remainingChars = 1000;
 
  messageTypes = ['Query', 'Complaint', 'Suggestion', 'Request'];
 
  railways = [
    'Central Railway (CR)',
    'Northern Railway (NR)',
    'Western Railway (WR)',
    'Eastern Railway (ER)',
    'Southern Railway (SR)',
    'South Central Railway (SCR)',
    'South Eastern Railway (SER)',
    'North Eastern Railway (NER)',
    'North Western Railway (NWR)',
    'North Central Railway (NCR)',
    'East Central Railway (ECR)',
    'East Coast Railway (ECoR)',
    'South Western Railway (SWR)',
    'West Central Railway (WCR)',
    'Metro Railway Kolkata (MRK)',
  ];
 
  divisions = ['All', 'BSL', 'NGP', 'PUNE', 'CSTM', 'MMR'];
 
  documentRows: DocumentRow[] = [{ id: 1, file: null, fileName: '' }];
  private nextId = 2;
 
  sending = false;
 
  constructor(private fb: FormBuilder,private router: Router) {}
 
  ngOnInit(): void {
    this.form = this.fb.group({
      designation: [{ value: 'CRIS Land Admin', disabled: true }],
      mobileNo: [{ value: '8175800473', disabled: true }],
      emailId: [{ value: 'sanjudeori10@gmail.com', disabled: true }],
      messageType: ['Query', Validators.required],
      message: ['', [Validators.required, Validators.maxLength(this.maxChars)]],
      sendTo: ['otherRailways'],
      railway: [''],
      division: ['All'],
    });
 
    this.form.get('message')?.valueChanges.subscribe((val: string) => {
      this.remainingChars = this.maxChars - (val?.length ?? 0);
    });
  }
 
  onFileChange(event: Event, rowId: number): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    const row = this.documentRows.find(r => r.id === rowId);
    if (row) {
      row.file = file;
      row.fileName = file?.name ?? '';
    }
  }
 
  addRow(): void {
    this.documentRows.push({ id: this.nextId++, file: null, fileName: '' });
  }
 
  deleteRow(rowId: number): void {
    if (this.documentRows.length === 1) return;
    this.documentRows = this.documentRows.filter(r => r.id !== rowId);
  }
 
  onSend(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending = true;
    // Replace with actual service call:
    // this.messageService.send({ ...this.form.getRawValue(), documents: this.documentRows }).subscribe({
    //   next: () => { this.sending = false; this.backToInbox.emit(); },
    //   error: () => this.sending = false,
    // });
    setTimeout(() => {
      this.sending = false;
      this.backToInbox.emit();
    }, 800);
  }
 
  onBackToInbox(): void {
    this.router.navigate(['help/msgCenter']);
  }
}
