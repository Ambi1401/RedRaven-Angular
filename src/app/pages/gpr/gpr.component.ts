import { Component } from '@angular/core';
import { HeaderComponent } from '../../shared/header/header.component';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';

@Component({
  selector: 'app-gpr',
  imports: [HeaderComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './gpr.component.html',
  styleUrl: './gpr.component.css',
})
export class GprComponent {}
