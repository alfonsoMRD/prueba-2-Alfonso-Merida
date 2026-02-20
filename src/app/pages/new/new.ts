import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SeriesService } from '../../services/series';

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class NewComponent {

  // Inyectamos FormBuilder para crear el formulario
  private fb = inject(FormBuilder);

  // Inyectamos el servicio para hacer el POST
  private seriesService = inject(SeriesService);

  // Inyectamos Router para poder redirigir después del POST
  private router = inject(Router);

  // Definimos el formulario reactivo con sus validaciones
  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    channel: ['', Validators.required],
    rating: [null, [Validators.required, Validators.min(0), Validators.max(10)]]
  });

  onSubmit() {
    // Solo ejecutamos si el formulario es válido
    if (this.form.valid) {

      // Llamamos al método create del servicio enviando los datos del formulario
      this.seriesService.create(this.form.value as any).subscribe((response: any) => {

        // Mostramos el id que devuelve la API
        alert('Serie creada con id: ' + response.id);

        // Redirigimos automáticamente a /home
        this.router.navigate(['/home']);

      });

    }
  }
}