import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DISCORD } from '../../data/links';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-community',
  imports: [Icon, ReactiveFormsModule],
  templateUrl: './community.html',
})
export class Community {
  private readonly emailInput = viewChild.required<ElementRef<HTMLInputElement>>('emailInput');

  protected readonly discord = DISCORD;
  protected readonly submitted = signal(false);
  protected readonly form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/)],
    }),
  });

  protected get emailError(): string | null {
    const { email } = this.form.controls;
    if (!email.touched || email.valid) {
      return null;
    }
    return email.hasError('required')
      ? 'Συμπλήρωσε το email σου.'
      : 'Το email δεν είναι έγκυρο. Δοκίμασε κάτι σαν onoma@example.com.';
  }

  // No newsletter provider is connected yet: the address is validated and then discarded.
  protected submit(): void {
    if (this.form.invalid) {
      this.submitted.set(false);
      this.form.markAllAsTouched();
      this.emailInput().nativeElement.focus();
      return;
    }
    this.form.reset();
    this.submitted.set(true);
  }
}
