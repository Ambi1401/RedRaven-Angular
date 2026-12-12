import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Navigation bar used by all inner pages. `current` highlights the active menu item. */
@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly current = input('');
}
