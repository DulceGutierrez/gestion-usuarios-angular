import { Component } from '@angular/core';
import { UsuariosService } from '../usuarios.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent {
  usuarios: any[] = [];
  cargando = true;

  constructor(private usuariosService: UsuariosService) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.usuariosService.getUsuarios().subscribe(data => {
        this.usuarios = data;
        this.cargando = false;
      });
    }, 5000);
  }

}
