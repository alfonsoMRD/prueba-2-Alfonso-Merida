//Importamos la herramienta que permite hacer peticiones HTTP GET, POST...
import { HttpClient } from '@angular/common/http';
//permite que el servicio pueda inyectarse en componentes. inject es la forma moderna de obtener dependencias (como HttpClient).
import { inject, Injectable } from '@angular/core';

@Injectable({ //Indica que este servicio estará disponible en toda la aplicación sin necesidad de importarlo en cada módulo.
  providedIn: 'root'
})
export class SeriesService {

  private http = inject(HttpClient);//obtenemos HttpClient para poder usarlo.
  private apiUrl = 'https://peticiones.online/api/series';//Guardamos la URL de la API en una variable.

  //Creamos un método que hará una petición GET a la API para obtener todas las series.
  //Devuelve un Observable Angular trabaja así con peticiones.
  //<any> significa que no estamos tipando la respuesta todavía.
  getAll() {
    return this.http.get<any>(this.apiUrl);
  }
  /*resumen: 
El servicio = quien habla con la API.
HttpClient = herramienta para hacer la petición.
getAll() = método que trae las series.*/

create(payload: { title: string; channel: string; rating: number }) {
  return this.http.post<any>(this.apiUrl, payload);
}
}

