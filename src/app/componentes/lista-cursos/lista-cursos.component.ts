import { Component } from '@angular/core';
import { Curso } from '../../modelos/curso';
import { TarjetaCurso } from '../tarjeta-curso/tarjeta-curso.component';

@Component({
  selector: 'app-lista-cursos',
  imports: [TarjetaCurso],
  templateUrl: './lista-cursos.component.html',
  styleUrl: './lista-cursos.component.css',
})
export class ListaCursos {
  cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo web', docente: 'Andrés Molina', cupos: 8, imagen: 'web.webp' },
    { id: 2, nombre: 'Diseño gráfico', docente: 'Valentina Ruiz', cupos: 3, imagen: 'diseno.webp' },
    { id: 3, nombre: 'Bases de datos', docente: 'Carlos Vega', cupos: 0, imagen: 'datos.webp' },
    { id: 4, nombre: 'Fotografía digital', docente: 'Sofía Torres', cupos: 5, imagen: 'foto.webp' },
    {
      id: 5,
      nombre: 'Marketing digital',
      docente: 'Daniel López',
      cupos: 1,
      imagen: 'marketing.webp',
    },
    {
      id: 6,
      nombre: 'Producción musical',
      docente: 'Camila Reyes',
      cupos: 6,
      imagen: 'musica.webp',
    },
  ];

  busqueda = '';

  get cursosFiltrados(): Curso[] {
    const texto = this.normalizar(this.busqueda.trim());
    return this.cursos.filter((curso) =>
      this.normalizar(curso.nombre + ' ' + curso.docente).includes(texto),
    );
  }

  // Permite buscar "fotografia" y encontrar "Fotografía".
  private normalizar(texto: string): string {
    return texto.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  }
}
