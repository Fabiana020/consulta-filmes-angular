import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Filme } from './consulta-filme/filme';

@Injectable({
  providedIn: 'root',
})
export class FilmeService {
  #http =  inject(HttpClient);
  readonly API = 'https://www.omdbapi.com/?apikey=15dc2ff8'

  obterFilme(titulo: string): Observable<Filme> {
    return this.#http.get<Filme>(`${this.API}&t=${titulo}`)
  }

  
}
