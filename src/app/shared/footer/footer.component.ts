import { Component, input } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  /** A few pages use "row m-0" for the footer rows. */
  readonly rowClass = input('row');
}
