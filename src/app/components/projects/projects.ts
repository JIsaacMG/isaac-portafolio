import { Component, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { LanguageService } from '../../services/language';


@Component({
  selector: 'app-projects',
  imports: [NgFor],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  langService = inject(LanguageService);

  fotosAsesorias: string[] = [
    '01-add-content.jpeg',
    '02-complement-content.jpeg',
    '03-answers.jpeg',
    '04-add-exercise.jpeg',
    '05-add-content.jpeg',
    '06-add-embeds.jpeg',
    '07-create-assignation.jpeg',
    '08-set-settings.jpeg',
    '09-showing-graphs.jpeg'
  ];

  fotosInventario: string[] = [
    '01-home.png',
    '02-add-product.png',
    '03-added-product.png',
    '04-home-with-stock.png',
    '05-edit-product.png',
    '06-modified-product.png',
    '07-delete-product.png',
    '08-product-deleted.png',
  ];

  imagenModal: string = '';

  rutaAsesorias = './images/asesorias/';
  rutaInventario = './images/inventario/';

  abrirModal(rutaCompleta: string) {
    this.imagenModal = rutaCompleta;
  }

  mudarImagen(event: Event, fallbackText: string) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.onerror = null;
    imgElement.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22800%22%20height%3D%22450%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%231e293b%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%2364748b%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%3E' + encodeURIComponent(fallbackText) + '%3C%2Ftext%3E%3C%2Fsvg%3E';
  }
}