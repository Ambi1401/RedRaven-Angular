import { Component, ViewEncapsulation } from '@angular/core';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';

@Component({
  selector: 'app-georeader',
  imports: [HeaderComponent, FooterComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './georeader.component.html',
  styleUrl: './georeader.component.css',
  // the original page styled plain elements (table, ::marker), so do not scope them
  encapsulation: ViewEncapsulation.None,
})
export class GeoreaderComponent {}
