import { Component, inject } from '@angular/core';
import { SeriesService } from '../../services/series';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

  // Inyectamos el servicio SeriesService para poder usar sus métodos
  private seriesService = inject(SeriesService);

  // Creamos un array donde guardaremos las series que vienen de la API
  series: any[] = [];

  // Este método se ejecuta automáticamente cuando el componente se inicializa
  ngOnInit() {

    // Llamamos al método getAll() del servicio para hacer la petición GET
    // subscribe() se utiliza para recibir la respuesta de la API
    this.seriesService.getAll().subscribe((data: any) => {

      // Guardamos los datos recibidos en la variable series
      // Después Angular los mostrará en el HTML con @for
      this.series = data;
    });
  }
}