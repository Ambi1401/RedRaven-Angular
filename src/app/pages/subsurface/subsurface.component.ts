import { Component } from '@angular/core';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';

@Component({
  selector: 'app-subsurface',
  imports: [HeaderComponent, FooterComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './subsurface.component.html',
  styleUrl: './subsurface.component.css',
})
export class SubsurfaceComponent {}
