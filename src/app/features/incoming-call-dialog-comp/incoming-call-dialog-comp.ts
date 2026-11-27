import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IncomingCall } from '../../core/services/calls.service';

@Component({
  imports: [],
  selector: 'app-incoming-call-dialog-comp',
  styleUrl: './incoming-call-dialog-comp.scss',
  templateUrl: './incoming-call-dialog-comp.html',
})
export class IncomingCallDialogComp {
  data = inject<IncomingCall>(MAT_DIALOG_DATA);

  private dialogRef = inject(MatDialogRef<IncomingCallDialogComp>);

  acceptCall() {
    this.dialogRef.close('ACCEPTED');
  }

  rejectCall() {
    this.dialogRef.close('REJECTED');
  }
}
