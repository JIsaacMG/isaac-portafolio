import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language';


@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  langService = inject(LanguageService);
}