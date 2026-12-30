export interface NuevoCurso {
  nombre: string;
  docente: string;
  cupos: number;
}

export interface Curso extends NuevoCurso {
  id: number;
  imagen: string;
}
