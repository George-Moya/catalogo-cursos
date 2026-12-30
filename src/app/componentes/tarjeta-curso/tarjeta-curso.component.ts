import { Component, Input } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Curso } from '../../modelos/curso';

@Component({
  selector: 'app-tarjeta-curso',
  templateUrl: './tarjeta-curso.component.html',
  styleUrl: './tarjeta-curso.component.css',
})
export class TarjetaCurso {
  @Input() curso!: Curso;
  carpetaImagenes = environment.carpetaImagenes;

  inscribirse(): void {
    if (this.curso.cupos > 0) {
      this.curso.cupos--;
    }
  }
}
