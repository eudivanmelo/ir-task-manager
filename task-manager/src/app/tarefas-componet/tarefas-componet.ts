import { Component, DestroyRef, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TarefaService } from '../../services/tarefa-service';

@Component({
  selector: 'app-tarefas-componet',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './tarefas-componet.html',
  styleUrl: './tarefas-componet.css',
})
export class TarefasComponet implements OnInit {
  tarefas: Array<{
    id: number;
    titulo: string;
    descricao: string;
    concluida: boolean;
  }> = [];
  tarefaForm;

  constructor(
    private formBuilder: FormBuilder,
    private tarefaService: TarefaService,
    private destroyRef: DestroyRef,
  ) {
    this.destroyRef.onDestroy(() => {
      console.log('TarefasComponet foi destruído');
    });

    this.tarefaForm = this.formBuilder.group({
      titulo: ['', Validators.required],
      descricao: '',
    });
  }

  ngOnInit() {
    this.tarefas = this.tarefaService.getTarefas();
  }

  onSubmit() {
    if (this.tarefaForm.invalid) {
      return;
    }

    const { titulo, descricao } = this.tarefaForm.value;

    this.tarefaService.adicionarTarefa(titulo ?? '', descricao ?? '');
    this.tarefaForm.reset({ titulo: '', descricao: '' });
  }
}
