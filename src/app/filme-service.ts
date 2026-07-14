import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RespostaFilmes } from './filme';

@Injectable({
  providedIn: 'root'
})
export class FilmeService {
  private http = inject(HttpClient);

  private readonly urlApi = 'https://www.omdbapi.com/';
  private readonly chaveApi = '9ea2de3e';

  buscarFilmes(titulo: string): Observable<RespostaFilmes> {
    const parametros = new HttpParams()
      .set('apikey', this.chaveApi)
      .set('s', titulo);

    return this.http.get<RespostaFilmes>(
      this.urlApi,
      { params: parametros }
    );
  }
}