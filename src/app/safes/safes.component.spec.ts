import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SafesComponent } from './safes.component';

describe('SafesComponent', () => {
  let component: SafesComponent;
  let fixture: ComponentFixture<SafesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SafesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SafesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
