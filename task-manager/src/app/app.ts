import { Component } from '@angular/core';
import { TarefasComponet } from './tarefas-componet/tarefas-componet';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TarefasComponet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
