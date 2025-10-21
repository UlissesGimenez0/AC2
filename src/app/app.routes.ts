import { Routes } from '@angular/router';
import { Cadastro } from './Forms/cadastro/cadastro';
import { ListarTarefas } from './listar-tarefas/listar-tarefas';

export const routes: Routes = [
    {path : 'cadastro', component : Cadastro},
    {path : 'listartarefas', component : ListarTarefas}
];
