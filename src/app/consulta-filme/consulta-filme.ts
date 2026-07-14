import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilmeService } from '../filme-service';
import { Filme } from '../filme';

@Component({
  selector: 'app-consulta-filme',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './consulta-filme.html',
  styleUrl: './consulta-filme.scss'
})
export class ConsultaFilme {
  private filmeService = inject(FilmeService);

  titulo = '';
  filmes: Filme[] = [];

  mensagem = '';
  carregando = false;
  pesquisou = false;

  buscarFilmes(): void {
    const tituloPesquisado = this.titulo.trim();

    if (!tituloPesquisado) {
      this.mensagem = 'Digite o título de um filme.';
      this.filmes = [];
      return;
    }

    this.carregando = true;
    this.pesquisou = true;
    this.mensagem = '';
    this.filmes = [];

    this.filmeService.buscarFilmes(tituloPesquisado).subscribe({
      next: resposta => {
        this.carregando = false;

        if (resposta.Response === 'True' && resposta.Search) {
          this.filmes = resposta.Search;
          this.mensagem =
            `${resposta.totalResults} resultado(s) encontrado(s).`;
        } else {
          this.mensagem =
            resposta.Error ?? 'Nenhum filme encontrado.';
        }
      },

      error: erro => {
        console.error('Erro ao consultar a OMDb:', erro);

        this.carregando = false;
        this.mensagem =
          'Não foi possível consultar os filmes.';
      }
    });
  }

  imagemValida(poster: string): boolean {
    return poster !== 'N/A';
  }
}