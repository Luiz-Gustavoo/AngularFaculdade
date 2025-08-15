import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tchaumundo } from './tchaumundo';

describe('Tchaumundo', () => {
  let component: Tchaumundo;
  let fixture: ComponentFixture<Tchaumundo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tchaumundo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tchaumundo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
