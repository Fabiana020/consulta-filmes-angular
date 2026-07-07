import { Component, inject } from '@angular/core';
import { FilmeService } from '../filme-service';
import { Filme } from './filme';
@Component({
  selector: 'app-consulta-filme',
  imports: [],
  templateUrl: './consulta-filme.html',
  styleUrl: './consulta-filme.scss',
})
export class ConsultaFilme {
  filmeService = inject(FilmeService)
  filme: Filme | undefined = undefined ;
  constructor() {
    this.filmeService.obterFilme('The Godfather').subscribe(
      res => {
        this.filme = res
      }
    )
  }
}
