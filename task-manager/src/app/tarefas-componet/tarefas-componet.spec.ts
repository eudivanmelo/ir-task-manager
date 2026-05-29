import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarefasComponet } from './tarefas-componet';

describe('TarefasComponet', () => {
  let component: TarefasComponet;
  let fixture: ComponentFixture<TarefasComponet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarefasComponet],
    }).compileComponents();

    fixture = TestBed.createComponent(TarefasComponet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
