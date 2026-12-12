import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PageBehaviorsDirective } from '../../shared/behaviors/page-behaviors.directive';
import { FooterComponent } from '../../shared/footer/footer.component';

type Field = 'fname' | 'lname' | 'email' | 'purposeDrp' | 'message';

/** Validation messages, taken word for word from the original page. */
const MESSAGES: Record<Field, Record<string, string>> = {
  fname: {
    required: "come on, you have a first name don't you?",
    minlength: 'your first name must consist of at least 2 characters',
  },
  lname: {
    required: "come on, you have a last name don't you?",
    minlength: 'your last name must consist of at least 2 characters',
  },
  email: { required: 'no email, no message', email: 'Please enter a valid email address.' },
  purposeDrp: { required: 'Please state your purpose' },
  message: { required: 'um...yea, you have to write something to send this form.' },
};

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, RouterLink, FooterComponent],
  hostDirectives: [PageBehaviorsDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly http = inject(HttpClient);

  readonly form = new FormGroup({
    fname: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lname: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    purposeDrp: new FormControl('', [Validators.required]),
    message: new FormControl('', [Validators.required]),
  });

  readonly submitted = signal(false);
  readonly sent = signal(false);
  readonly failed = signal(false);

  errorFor(field: Field): string | null {
    const errors = this.form.controls[field].errors;
    if (!this.submitted() || !errors) return null;
    return MESSAGES[field][Object.keys(errors)[0]] ?? null;
  }

  send(): void {
    this.submitted.set(true);
    if (this.form.invalid) return;

    const body = new HttpParams({ fromObject: this.form.getRawValue() as Record<string, string> });
    this.http.post('process.php', body, { responseType: 'text' }).subscribe({
      next: () => {
        this.sent.set(true);
        this.form.disable();
      },
      error: () => this.failed.set(true),
    });
  }
}
