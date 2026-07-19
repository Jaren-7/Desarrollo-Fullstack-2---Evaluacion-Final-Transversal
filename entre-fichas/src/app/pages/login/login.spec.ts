import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth/auth';
import { provideRouter, ActivatedRoute } from '@angular/router';

console.log('PRUEBA UNITARIA LOGIN: debe iniciar sesion correctamente');

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
  const authSpy = jasmine.createSpyObj('Auth', ['iniciarSesion']);

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Login, ReactiveFormsModule],
      providers: [
        { provide: Router, useValue: routerSpy },
        { provide: Auth, useValue: authSpy },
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

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('debe iniciar sesion correctamente', () => {
    const usuario = {
      usuario: 'slobos1',
      password: 'Admin1234',
      rol: 'administrador',
    };

    localStorage.setItem('usuarios', JSON.stringify([usuario]));

    component.loginForm.patchValue({
      nombreUsuario: 'slobos1',
      password: 'Admin1234',
    });

    component.login();

    expect(authSpy.iniciarSesion).toHaveBeenCalled();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/inicio']);
  });
});
