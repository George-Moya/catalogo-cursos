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
    const buscador = pagina.querySelector('input')!;
    buscador.value = 'Camila';
    buscador.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(pagina.querySelectorAll('app-tarjeta-curso').length).toBe(1);
    expect(pagina.querySelector('h2')!.textContent).toBe('Producción musical');
  });
});
