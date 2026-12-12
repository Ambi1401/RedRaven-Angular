import { Component } from '@angular/core';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';

@Component({
  selector: 'app-sez',
  imports: [HeaderComponent, FooterComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './sez.component.html',
  styleUrl: './sez.component.css',
})
export class SezComponent {}
