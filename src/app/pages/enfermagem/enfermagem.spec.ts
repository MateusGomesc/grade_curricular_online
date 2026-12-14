import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Enfermagem } from './enfermagem';

describe('Enfermagem', () => {
  let component: Enfermagem;
  let fixture: ComponentFixture<Enfermagem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Enfermagem],
    }).compileComponents();

    fixture = TestBed.createComponent(Enfermagem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
