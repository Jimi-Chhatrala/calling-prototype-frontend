import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IncomingCallDialogComp } from './incoming-call-dialog-comp';

describe('IncomingCallDialogComp', () => {
  let component: IncomingCallDialogComp;
  let fixture: ComponentFixture<IncomingCallDialogComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncomingCallDialogComp],
    }).compileComponents();

    fixture = TestBed.createComponent(IncomingCallDialogComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
