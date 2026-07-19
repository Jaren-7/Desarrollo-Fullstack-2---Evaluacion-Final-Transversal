import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModificarPerfil } from './modificar-perfil';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

console.log('PRUEBA UNITARIA MODIFICAR: debe modificar perfil correctamente');

describe('ModificarPerfil', () => {
  let component: ModificarPerfil;
  let fixture: ComponentFixture<ModificarPerfil>;

  const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

  beforeEach(async () => {
    spyOn(window, 'alert');
    await TestBed.configureTestingModule({
      imports: [ModificarPerfil, ReactiveFormsModule],
      providers: [{ provide: Router, useValue: routerSpy }],
    }).compileComponents();

    localStorage.setItem(
      'usuarios',
      JSON.stringify([
        {
          nombre: 'Sebastian',
          usuario: 'slobos',
          email: 'sebastian@test.cl',
          fechaNacimiento: '2000-05-31',
          direccion: 'Casa',
          password: 'Admin123',
          rol: 'cliente',
        },
      ]),
    );

    localStorage.setItem(
      'sesionActiva',
      JSON.stringify({
        nombre: 'Sebastian',
        usuario: 'slobos',
        email: 'sebastian@test.cl',
        fechaNacimiento: '2000-05-31',
        direccion: 'Casa',
        password: 'Admin123',
        rol: 'cliente',
      }),
    );

    fixture = TestBed.createComponent(ModificarPerfil);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe modificar perfil correctamente', () => {
    component.perfilForm.patchValue({
      nombre: 'Sebastian Lobos',
      nombreUsuario: 'slobos',
      email: 'slobos@nuevo.cl',
      fechaNacimiento: '2000-05-31',
      direccion: 'Santiago',
      password: 'Nueva123',
      confirmPassword: 'Nueva123',
      rol: 'administrador',
    });

    component.modificarPerfil();

    const usuarios = JSON.parse(localStorage.getItem('usuarios')!);

    expect(usuarios[0].nombre).toBe('Sebastian Lobos');
    expect(usuarios[0].email).toBe('slobos@nuevo.cl');
    expect(usuarios[0].direccion).toBe('Santiago');
    expect(usuarios[0].password).toBe('Nueva123');
    expect(usuarios[0].rol).toBe('administrador');

    expect(window.alert).toHaveBeenCalled();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/inicio']);
  });
});
