import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent {
  usuario = {
    nombre: 'Dulce Gutiérrez',
    email: 'dulcegutierrez@mail.com',
    telefono: '222-346-5362',
    direccion: 'Muy muy lejano',
    nacimiento: '2003-03-01'
  };
}
