import { Component } from '@angular/core';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';

@Component({
  selector: 'app-training',
  imports: [HeaderComponent, FooterComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './training.component.html',
  styleUrl: './training.component.css',
})
export class TrainingComponent {}
