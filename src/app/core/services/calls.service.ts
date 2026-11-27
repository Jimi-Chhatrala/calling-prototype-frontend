import { inject, Injectable } from '@angular/core';
import { collection, collectionData, Firestore, orderBy, query, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface IncomingCall {
  callId: string;
  customerName: string;
  phone: string;
  customerId?: string;
  email?: string;
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class CallsService {
  private firestore = inject(Firestore);

  getIncomingCalls(): Observable<IncomingCall[]> {
    const callsCollection = collection(this.firestore, 'incomingCalls');

    const callsQuery = query(
      callsCollection,
      where('status', '==', 'RINGING'),
      orderBy('createdAt', 'desc'),
    );

    return collectionData(callsQuery) as Observable<IncomingCall[]>;
  }
}
