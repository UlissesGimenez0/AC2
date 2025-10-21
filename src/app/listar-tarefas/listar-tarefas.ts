import { Component } from '@angular/core';
import { Tarefa, TarefaService } from '../tarefa-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-listar-tarefas',
  imports: [RouterLink],
  templateUrl: './listar-tarefas.html',
  styleUrl: './listar-tarefas.css'
})
export class ListarTarefas {
  listaTarefas: Tarefa[] = []

  constructor(private tarefa: TarefaService) {
    this.listaTarefas = this.tarefa.listar()
  }

  remover(id: number) {
    this.tarefa.remover(id);
  }

  concluir(id: number) {
    this.tarefa.concluida(id)
    console.log('concluida')
  }

}
