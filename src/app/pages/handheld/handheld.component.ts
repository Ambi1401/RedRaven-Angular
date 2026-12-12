import { Component, inject } from '@angular/core';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';
import { PrintService } from '../../shared/print.service';

@Component({
  selector: 'app-handheld',
  imports: [HeaderComponent, FooterComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './handheld.component.html',
  styleUrl: './handheld.component.css',
})
export class HandheldComponent {
  private readonly printer = inject(PrintService);

  print(areaId: string, documentName: string, modalId: string): void {
    this.printer.print(areaId, documentName, modalId);
  }
}
