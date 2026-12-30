import { Component } from '@angular/core';
import { Curso, NuevoCurso } from '../../modelos/curso';
import { FormularioCurso } from '../formulario-curso/formulario-curso.component';
import { TarjetaCurso } from '../tarjeta-curso/tarjeta-curso.component';

@Component({
  selector: 'app-lista-cursos',
  imports: [FormularioCurso, TarjetaCurso],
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
  private siguienteId = this.cursos.length + 1;

  agregarCurso(nuevo: NuevoCurso): void {
    // Ponemos el curso al inicio y quitamos el filtro para que quede a la vista.
    this.cursos.unshift({ id: this.siguienteId, ...nuevo, imagen: 'curso.webp' });
    this.siguienteId++;
    this.busqueda = '';
  }

  eliminarCurso(id: number): void {
    this.cursos = this.cursos.filter((curso) => curso.id !== id);
  }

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
