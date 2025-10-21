import { Injectable } from '@angular/core';


export interface Tarefa {
  id: number
  data: Date
  titulo: string
  conteudo: string
  concluida: boolean
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private _tarefas: Tarefa[] = []
  private _IdIncrement: number = 1

  listar(): Tarefa[] {
    return this._tarefas
  }

  adicionar(t: Tarefa): void {
    t.id = this._IdIncrement++
    this._tarefas.push(t);
  }

  remover(id: number): void {
    const i = this._tarefas.findIndex(t => t.id === id);
    if (i >= 0) this._tarefas.splice(i, 1);
  }

  concluida(id: number): void {
    const tarefa = this._tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.concluida = !tarefa.concluida;
    }
  }
}
