import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';

import { CollectionService } from '../../services/collection.service';

@Component({
  selector: 'app-create-collection',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    TranslateModule
  ],
  templateUrl: './create-collection.component.html',
  styleUrl: './create-collection.component.less'
})
export class CreateCollectionComponent {
  collectionForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private collectionService: CollectionService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.collectionForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.collectionForm.valid) {
      const { title, description } = this.collectionForm.value;
      this.collectionService.createCollection(title, description);
      this.snackBar.open('Collection created successfully!', 'Close', { duration: 3000 });
      this.router.navigate(['/collections']);
    }
  }

  onCancel(): void {
    this.router.navigate(['/collections']);
  }
}
