import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { CollectionService } from '../../services/collection.service';
import { MovieCollection, Movie } from '../../models/movie.interface';

@Component({
  selector: 'app-add-to-collection-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatRadioModule,
    MatProgressSpinnerModule,
    FormsModule,
    TranslateModule
  ],
  templateUrl: './add-to-collection-dialog.component.html',
  styleUrl: './add-to-collection-dialog.component.less'
})
export class AddToCollectionDialogComponent implements OnInit {
  collections: MovieCollection[] = [];
  selectedCollectionId: string = '';
  loading = true;

  constructor(
    public dialogRef: MatDialogRef<AddToCollectionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { movies: Movie[] },
    private collectionService: CollectionService
  ) {}

  ngOnInit(): void {
    this.loadCollections();
  }

  private loadCollections(): void {
    this.collectionService.getCollections().subscribe(collections => {
      this.collections = collections;
      this.loading = false;
    });
  }

  addToCollection(): void {
    if (this.selectedCollectionId) {
      this.collectionService.addMoviesToCollection(this.selectedCollectionId, this.data.movies);
      this.dialogRef.close(true);
    }
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  getMovieTitles(): string {
    return this.data.movies.map(movie => movie.title).join(', ');
  }
}
