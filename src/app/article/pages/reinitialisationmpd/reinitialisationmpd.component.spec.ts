import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReinitialisationmpdComponent } from './reinitialisationmpd.component';

describe('ReinitialisationmpdComponent', () => {
  let component: ReinitialisationmpdComponent;
  let fixture: ComponentFixture<ReinitialisationmpdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReinitialisationmpdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReinitialisationmpdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
