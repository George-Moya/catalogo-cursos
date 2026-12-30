# AulaNova · Actividad 2

Catálogo de cursos en Angular. Permite buscar por curso o docente, inscribirse, agregar cursos y eliminarlos. Al recargar la página vuelven los seis cursos iniciales porque la lista se guarda en memoria.

## Cómo ejecutarlo

Con Node.js y npm instalados, abre una terminal en la carpeta `catalogo-cursos` y ejecuta estos comandos.

```bash
npm ci
npm start
```

Abre [localhost:4200](http://localhost:4200). Para compilar usa `npm run build` y para ejecutar las pruebas usa `npm test -- --watch=false`.

## Cómo se comunican los componentes

1. **`formulario-curso`** usa `[(ngModel)]` para leer el nombre, el docente y los cupos. Exige texto en ambos campos y un número entero de cupos a partir de 1.
2. Al guardar, el formulario envía los datos con `cursoGuardado.emit(...)`. El padre **`lista-cursos`** recibe el evento, asigna un identificador y una portada, y agrega el curso al inicio del arreglo.
3. Cada **`tarjeta-curso`** recibe su curso con `@Input()`. Al pulsar **Eliminar**, la tarjeta envía el identificador con `eliminar.emit(curso.id)`. El padre quita ese curso del arreglo.
4. La lista muestra el total con `cursos.length`. Si el arreglo queda vacío, `@empty` muestra un mensaje. Si una búsqueda no tiene coincidencias, el total se conserva.

Los dos hijos declaran sus eventos con `@Output()` y `EventEmitter`. En el HTML del padre, `$event` contiene el dato enviado por cada hijo.

## Dónde está cada parte

| Carpeta                | Contenido                                                                                                        |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `src/app/componentes/` | Formulario, lista y tarjeta. Cada componente tiene su lógica en TypeScript, su plantilla HTML y sus estilos CSS. |
| `src/app/modelos/`     | `NuevoCurso` define los tres datos del formulario. `Curso` añade el identificador y la imagen.                   |
| `src/environments/`    | Configuración para desarrollo y producción, incluida la ruta de las imágenes.                                    |
| `public/imagenes/`     | Portadas de los cursos. Los nuevos usan `curso.webp`.                                                            |
