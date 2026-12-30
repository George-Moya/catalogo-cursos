# AulaNova · Catálogo de cursos

Aplicación de Angular para explorar seis cursos, buscar por curso o docente y simular inscripciones.

[Ver capturas de la aplicación en PDF](docs/capturas.pdf)

## Cómo ejecutar el proyecto

Con Node.js 24 (versión 24.15.0 o superior) y npm instalados, abre una terminal en la carpeta que contiene `package.json` y ejecuta lo siguiente.

```bash
npm ci
npm start
```

Abre [http://localhost:4200](http://localhost:4200). Si PowerShell bloquea los archivos de comandos de npm, usa `npm.cmd ci` y `npm.cmd start`.

Las versiones probadas están en [requirements.txt](requirements.txt). npm instala Angular CLI en el proyecto. El repositorio excluye `node_modules`.

## Cómo funciona

1. `app-lista-cursos` contiene el arreglo de seis cursos y usa `@for` para mostrar una tarjeta por cada resultado.
2. `app-tarjeta-curso` recibe un curso con `@Input()` y muestra sus datos mediante interpolación.
3. Al pulsar **Inscribirse**, el evento `(click)` resta un cupo. Si se agotan, `@if` muestra **Sin cupos** y `[disabled]` desactiva el botón.

Para probar el último cupo, pulsa **Inscribirse** en Marketing digital. Bases de datos empieza sin cupos. Las inscripciones se guardan en memoria y se reinician al recargar la página.

## Estructura principal

```text
catalogo-cursos/
├── docs/capturas.pdf
├── public/imagenes/
├── src/
│   ├── app/
│   │   ├── componentes/
│   │   │   ├── lista-cursos/
│   │   │   └── tarjeta-curso/
│   │   ├── modelos/curso.ts
│   │   └── app.component.ts
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.development.ts
│   └── styles.css
├── angular.json
├── package.json
├── package-lock.json
└── requirements.txt
```

## Pruebas y compilación

- `npm test -- --watch=false` ejecuta las pruebas una vez.
- `npm run build` genera la versión de producción en `dist/catalogo-cursos/browser`.

El servidor de desarrollo usa `environment.development.ts` y la compilación de producción usa `environment.ts`. Ambos cargan las portadas desde `public/imagenes`.
