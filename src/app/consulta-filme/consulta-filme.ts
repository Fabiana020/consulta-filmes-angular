import { Component, inject, signal } from '@angular/core';
import { FilmeService } from '../filme-service';
import { Filme, FilmeSearch } from './filme';
@Component({
  selector: 'app-consulta-filme',
  imports: [],
  templateUrl: './consulta-filme.html',
  styleUrl: './consulta-filme.scss',
})
export class ConsultaFilme {
  filmeService = inject(FilmeService);
  filme = signal<Filme | undefined>(undefined);
  //Lista de filmes recebido da API após consulta
  filmes = signal<FilmeSearch | undefined>(undefined);
  constructor() {
    this.filmeService.obterFilme('The Godfather').subscribe(
      res => {
        this.filme.set(res)
      }
    )
  }
}
