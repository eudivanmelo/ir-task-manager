import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TarefaService {
  private TAREFAS = [
  {
    id: 1,
    titulo: 'Tarefa 1',
    descricao: 'Descrição da tarefa 1',
    concluida: false,
  },
  {
    id: 2,
    titulo: 'Tarefa 2',
    descricao: 'Descrição da tarefa 2',
    concluida: true,
  },
  {
    id: 3,
    titulo: 'Tarefa 3',
    descricao: 'Descrição da tarefa 3',
    concluida: false,
  },
  {
    id: 4,
    titulo: 'Tarefa 4',
    descricao: 'Descrição da tarefa 4',
    concluida: true,
  }
];
  constructor() {}

  getTarefas() {
    return this.TAREFAS;
  }

  adicionarTarefa(titulo: string, descricao: string) {
    const novaTarefa = {
      id: this.TAREFAS.length + 1,
      titulo,
      descricao,
      concluida: false,
    };
    this.TAREFAS.push(novaTarefa);
  }
}
