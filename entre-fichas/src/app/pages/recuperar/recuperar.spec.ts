import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";
import { Recuperar } from "./recuperar";
import { ReactiveFormsModule } from "@angular/forms";

console.log(
  "PRUEBA UNITARIA RECUPERAR: debe actualizar la contraseña correctamente",
);

describe("Recuperar", () => {
  let component: Recuperar;
  let fixture: ComponentFixture<Recuperar>;
  let router: Router;

  // const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

  beforeEach(async () => {
    spyOn(window, "alert");
    await TestBed.configureTestingModule({
      imports: [Recuperar, ReactiveFormsModule],
      providers: [provideRouter([])],
    }).compileComponents();

    router = TestBed.inject(Router);

    spyOn(router, "navigate");

    fixture = TestBed.createComponent(Recuperar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("debe actualizar la contraseña correctamente", () => {
    localStorage.setItem(
      "usuarios",
      JSON.stringify([
        {
          usuario: "slobos",
          password: "Admin123",
          rol: "administrador",
        },
      ]),
    );

    component.recuperarForm.patchValue({
      nombreUsuario: "slobos",
      password: "Nueva123",
      password2: "Nueva123",
    });

    component.recuperar();

    const usuarios = JSON.parse(localStorage.getItem("usuarios")!);

    expect(usuarios[0].password).toBe("Nueva123");
    expect(router.navigate).toHaveBeenCalledWith(["/login"]);
  });
});
