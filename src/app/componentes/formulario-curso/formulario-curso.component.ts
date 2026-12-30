import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NuevoCurso } from '../../modelos/curso';

@Component({
  selector: 'app-formulario-curso',
  imports: [FormsModule],
  templateUrl: './formulario-curso.component.html',
  styleUrl: './formulario-curso.component.css',
})
export class FormularioCurso {
  @Output() cursoGuardado = new EventEmitter<NuevoCurso>();

  nombre = '';
  docente = '';
  cupos: number | null = null;

  guardar(formulario: NgForm): void {
    if (formulario.invalid || this.cupos === null) {
      return;
    }

    this.cursoGuardado.emit({
      nombre: this.nombre.trim(),
      docente: this.docente.trim(),
      cupos: this.cupos,
    });

    formulario.resetForm({ nombre: '', docente: '', cupos: null });
  }
}
