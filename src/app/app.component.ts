import { Component } from '@angular/core';
import { ListaCursos } from './componentes/lista-cursos/lista-cursos.component';

@Component({
  selector: 'app-root',
  imports: [ListaCursos],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class App {}
