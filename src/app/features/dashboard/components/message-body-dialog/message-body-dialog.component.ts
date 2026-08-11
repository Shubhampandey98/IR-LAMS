import { Component, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
export interface MessageChainItem {
  from: string;
  division: string;
  applicationNo: string;
  date: string;
  messageType: string;
  messageNo: string;
  mobNo: string;
  email: string;
  body: string;
  attachments: string[];
}
 
export interface MessageBodyDialogData {
  message: MessageChainItem;
  chain: MessageChainItem[];
}
 
export interface DocumentRow {
  id: number;
  file: File | null;
  fileName: string;
}
@Component({
  selector: 'app-message-body-dialog',
  standalone: false,
  templateUrl: './message-body-dialog.component.html',
  styleUrl: './message-body-dialog.component.scss'
})
export class MessageBodyDialogComponent {
 showReply = false;
  sending = false;
 
  maxChars = 1000;
  remainingChars = 1000;
 
  replyForm!: FormGroup;
 
  documentRows: DocumentRow[] = [{ id: 1, file: null, fileName: '' }];
  private nextRowId = 2;
 
  resolveStatusOptions = ['In process', 'Resolved', 'Pending', 'Closed'];
 
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<MessageBodyDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: MessageBodyDialogData
  ) {}
 
  ngOnInit(): void {
    this.replyForm = this.fb.group({
      replyMessage: ['-CRIS/IR-LAMS', [Validators.required, Validators.maxLength(this.maxChars)]],
      resolveStatus: ['In process', Validators.required],
      resolvedBy: [''],
      markAsSuggestion: [false],
    });
 
    this.replyForm.get('replyMessage')?.valueChanges.subscribe((val: string) => {
      this.remainingChars = this.maxChars - (val?.length ?? 0);
    });
 
    // set initial remaining based on default value
    const defaultVal = this.replyForm.get('replyMessage')?.value ?? '';
    this.remainingChars = this.maxChars - defaultVal.length;
  }
 
  get toLabel(): string {
    // Reply goes back to the original sender's designation
    return this.data?.message?.from ?? '';
  }
 
  toggleReply(): void {
    this.showReply = !this.showReply;
  }
 
  onFileChange(event: Event, rowId: number): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    const row = this.documentRows.find(r => r.id === rowId);
    if (row) { row.file = file; row.fileName = file?.name ?? ''; }
  }
 
  addRow(): void {
    this.documentRows.push({ id: this.nextRowId++, file: null, fileName: '' });
  }
 
  deleteRow(rowId: number): void {
    if (this.documentRows.length === 1) return;
    this.documentRows = this.documentRows.filter(r => r.id !== rowId);
  }
 
  onSend(): void {
    if (this.replyForm.invalid) {
      this.replyForm.markAllAsTouched();
      return;
    }
    this.sending = true;
    // Replace with actual service call:
    // this.messageService.reply({ ...this.replyForm.value, documents: this.documentRows })
    //   .subscribe({ next: () => { this.sending = false; this.dialogRef.close(true); }, error: () => this.sending = false });
    setTimeout(() => {
      this.sending = false;
      this.showReply = false;
      this.replyForm.reset({ replyMessage: '', resolveStatus: 'In process', resolvedBy: '', markAsSuggestion: false });
      this.documentRows = [{ id: 1, file: null, fileName: '' }];
      this.nextRowId = 2;
    }, 800);
  }
 
  close(): void {
    this.dialogRef.close();
  }
}
