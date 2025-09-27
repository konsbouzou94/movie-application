import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appSearchValidation]',
  standalone: true
})
export class SearchValidationDirective {

  constructor(
    private el: ElementRef,
    private control: NgControl
  ) { }

  @HostListener('input', ['$event'])
  onInput(event: InputEvent) {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    // Remove non-alphanumeric characters
    value = value.replace(/[^a-zA-Z0-9\s]/g, '');

    // Update the input value
    if (input.value !== value) {
      input.value = value;
      // Trigger change detection
      this.control.control?.setValue(value);
    }

    // Validate minimum length
    if (value.length < 3 && value.length > 0) {
      this.control.control?.setErrors({ minLength: true });
    } else if (value.length >= 3) {
      this.control.control?.setErrors(null);
    }
  }

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent) {
    // Allow only alphanumeric characters and space
    const pattern = /[a-zA-Z0-9\s]/;
    if (!pattern.test(event.key)) {
      event.preventDefault();
    }
  }
}
