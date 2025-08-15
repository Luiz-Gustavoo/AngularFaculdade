import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Meucomponente } from './meucomponente';

describe('Meucomponente', () => {
  let component: Meucomponente;
  let fixture: ComponentFixture<Meucomponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Meucomponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Meucomponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
