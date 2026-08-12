import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language';


@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  langService = inject(LanguageService);
  copiado: boolean = false;

  copiarEmailToClipboard(email: string) {
    navigator.clipboard.writeText(email);
    this.copiado = true;
    setTimeout(() => (this.copiado = false), 2000);
  }
}