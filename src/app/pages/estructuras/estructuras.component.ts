import { Component } from '@angular/core';

@Component({
  selector: 'app-estructuras',
  templateUrl: './estructuras.component.html',
  styleUrls: ['./estructuras.component.css']
})
export class EstructurasComponent {
  mostrar = true;
  frutas = ['Manzana', 'Banana', 'Pera'];
  opcion = 2;
}
