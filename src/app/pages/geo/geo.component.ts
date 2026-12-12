import { Component, inject } from '@angular/core';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';
import { PrintService } from '../../shared/print.service';

@Component({
  selector: 'app-geo',
  imports: [HeaderComponent, FooterComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './geo.component.html',
  styleUrl: './geo.component.css',
})
export class GeoComponent {
  private readonly printer = inject(PrintService);

  print(areaId: string, documentName: string, modalId: string): void {
    this.printer.print(areaId, documentName, modalId);
  }
}
