import { Component } from '@angular/core';
import { ConsultaFilme } from './consulta-filme/consulta-filme';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ConsultaFilme
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}