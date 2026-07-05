import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header';
import { FooterComponent } from '../footer/footer';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [HeaderComponent, FooterComponent],
  templateUrl: './catalogo.html'
})
export class CatalogoComponent {}