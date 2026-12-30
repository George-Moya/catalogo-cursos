import { TestBed } from '@angular/core/testing';
import { App } from './app.component';

describe('Catálogo de cursos', () => {
  function cargarCatalogo() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const pagina: HTMLElement = fixture.nativeElement;
    const tarjetas = pagina.querySelectorAll('app-tarjeta-curso');
    return { fixture, pagina, tarjetas };
  }

  it('muestra seis tarjetas y desactiva la de Bases de datos', () => {
    const { tarjetas } = cargarCatalogo();
    expect(tarjetas.length).toBe(6);
    expect(tarjetas[2].textContent).toContain('Sin cupos');
    expect(tarjetas[2].querySelector('button')!.disabled).toBe(true);
  });

  it('resta un cupo únicamente al curso elegido', () => {
    const { fixture, tarjetas } = cargarCatalogo();
    tarjetas[0].querySelector('button')!.click();
    fixture.detectChanges();
    expect(tarjetas[0].textContent).toContain('7 cupos');
    expect(tarjetas[1].textContent).toContain('3 cupos');
  });

  it('bloquea el botón al tomar el último cupo', () => {
    const { fixture, tarjetas } = cargarCatalogo();
    const marketing = tarjetas[4];
    const boton = marketing.querySelector('button')!;
    expect(marketing.textContent).toContain('1 cupo');
    boton.click();
    fixture.detectChanges();
    expect(marketing.textContent).toContain('Sin cupos');
    expect(boton.disabled).toBe(true);
  });

  it('permite buscar por docente', () => {
    const { fixture, pagina } = cargarCatalogo();
    const buscador = pagina.querySelector<HTMLInputElement>('input[type="search"]')!;
    buscador.value = 'Camila';
    buscador.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(pagina.querySelectorAll('app-tarjeta-curso').length).toBe(1);
    expect(pagina.querySelector('h2')!.textContent).toBe('Producción musical');
  });

  it('valida los datos antes de agregar un curso y limpia el formulario al guardar', async () => {
    const { fixture, pagina } = cargarCatalogo();
    await fixture.whenStable();
    fixture.detectChanges();
    const boton = pagina.querySelector<HTMLButtonElement>('form button')!;

    function escribir(campo: string, valor: string) {
      const entrada = pagina.querySelector<HTMLInputElement>(`input[name="${campo}"]`)!;
      entrada.value = valor;
      entrada.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    }

    expect(boton.disabled).toBe(true);
    escribir('nombre', 'Inglés básico');
    escribir('cupos', '1');
    escribir('docente', '   ');
    expect(boton.disabled).toBe(true);

    escribir('docente', 'Ana López');
    for (const cupos of ['', '0', '-2', '1.5']) {
      escribir('cupos', cupos);
      expect(boton.disabled).toBe(true);
    }

    escribir('cupos', '1');
    boton.click();
    fixture.detectChanges();
    const nuevo = pagina.querySelector('app-tarjeta-curso')!;
    expect(nuevo.textContent).toContain('Inglés básico');
    expect(nuevo.textContent).toContain('Ana López');
    expect(nuevo.textContent).toContain('1 cupo');
    expect(pagina.textContent).toContain('Total de cursos: 7');
    expect(pagina.querySelector<HTMLInputElement>('form input')!.value).toBe('');
    expect(boton.disabled).toBe(true);
  });

  it('elimina solo el curso elegido y avisa cuando se quita el último', () => {
    const { fixture, pagina } = cargarCatalogo();
    const botones = pagina.querySelectorAll<HTMLButtonElement>('.eliminar');
    botones[0].click();
    fixture.detectChanges();
    expect(pagina.textContent).not.toContain('Desarrollo web');
    expect(pagina.textContent).toContain('Diseño gráfico');
    expect(pagina.textContent).toContain('Total de cursos: 5');

    for (let i = 1; i < botones.length; i++) {
      botones[i].click();
    }
    fixture.detectChanges();
    expect(pagina.textContent).toContain('Total de cursos: 0');
    expect(pagina.textContent).toContain('No hay cursos registrados');
  });
});
