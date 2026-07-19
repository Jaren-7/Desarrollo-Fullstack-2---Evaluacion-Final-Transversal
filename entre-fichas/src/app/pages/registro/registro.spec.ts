import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Registro } from './registro';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { provideRouter, ActivatedRoute } from '@angular/router';

console.log('PRUEBA UNITARIA REGISTRO: debe registrar un usuario correctamente');

describe('Registro', () => {
  let component: Registro;
  let fixture: ComponentFixture<Registro>;

  const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Registro, ReactiveFormsModule],
      providers: [
        { provide: Router, useValue: routerSpy },
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {},
            params: { subscribe: () => {} },
            queryParams: { subscribe: () => {} },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Registro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe registrar un usuario correctamente', () => {
    localStorage.setItem('usuarios', JSON.stringify([]));

    component.registroForm.patchValue({
      nombre: 'Sebastian Lobos',
      nombreUsuario: 'slobos',
      email: 'se.lobosf@duocuc.cl',
      fechaNacimiento: '2000-05-31',
      direccion: '',
      password: 'Admin1234',
      confirmPassword: 'Admin1234',
      rol: 'cliente',
    });

    component.registro();

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    expect(usuarios.length).toBe(1);

    expect(usuarios[0].usuario).toBe('slobos');

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });
});
