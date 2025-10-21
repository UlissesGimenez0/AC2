import { Component } from '@angular/core';
import { Route, RouterLink } from '@angular/router';
import { TarefaService } from '../../tarefa-service';
import { FormControl, FormsModule } from '@angular/forms';



@Component({
  selector: 'app-cadastro',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class Cadastro {

  id? = ''
  data = new Date()
  titulo = ''
  conteudo = ''


  constructor(private tarefa: TarefaService) {

  }
  adicionarTarefa() {
    this.tarefa.adicionar({
      titulo: this.titulo,
      data: new Date,
      conteudo: this.conteudo,
      concluida: false,
      id: 0
    })
    console.log(this.tarefa)
  }
}


