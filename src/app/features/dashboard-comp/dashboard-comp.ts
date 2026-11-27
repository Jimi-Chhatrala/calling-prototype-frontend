import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CallsService, IncomingCall } from '../../core/services/calls.service';
import { AsyncPipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { IncomingCallDialogComp } from '../incoming-call-dialog-comp/incoming-call-dialog-comp';

@Component({
  imports: [AsyncPipe],
  selector: 'app-dashboard-comp',
  styleUrl: './dashboard-comp.scss',
  templateUrl: './dashboard-comp.html',
})
export class DashboardComp implements OnInit, OnDestroy {
  private callsService = inject(CallsService);
  private dialog = inject(MatDialog);

  incomingCalls$ = this.callsService.getIncomingCalls();

  private subscription?: Subscription;
  private initialized = false;
  private openedCalls = new Set<string>();

  // ngOnInit() {
  //   this.incomingCalls$.subscribe((calls) => {
  //     console.log('Incoming calls:', calls);
  //   });
  // }

  ngOnInit() {
    this.subscription = this.incomingCalls$.subscribe((calls) => {
      // Ignore initial Firestore snapshot.
      // This prevents old calls opening on page refresh.
      if (!this.initialized) {
        this.initialized = true;
        return;
      }

      calls.forEach((call) => {
        if (call.status === 'RINGING' && !this.openedCalls.has(call.callId)) {
          this.openedCalls.add(call.callId);

          this.openIncomingCallDialog(call);
        }
      });
    });
  }

  openIncomingCallDialog(call: IncomingCall) {
    const dialogRef = this.dialog.open(IncomingCallDialogComp, {
      width: '450px',
      maxWidth: '95vw',
      disableClose: true,
      data: call,
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('Call action:', result);
      console.log('Call ID:', call.callId);
    });
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
