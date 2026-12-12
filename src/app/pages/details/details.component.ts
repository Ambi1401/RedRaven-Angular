import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../../shared/footer/footer.component';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';

@Component({
  selector: 'app-details',
  imports: [RouterLink, FooterComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent {}
