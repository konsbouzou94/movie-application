import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';

import { CollectionService } from '../../services/collection.service';
import { MovieService } from '../../services/movie.service';
import { MovieCollection, Movie } from '../../models/movie.interface';
import { MovieDetailsComponent } from '../movie-details/movie-details.component';
import { DialogService } from '../../services/dialog.service';
import { ImageFallbackDirective } from '../../directives/image-fallback.directive';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-collection-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    ImageFallbackDirective,
    TranslateModule
  ],
  templateUrl: './collection-detail.component.html',
  styleUrl: './collection-detail.component.less'
})
export class CollectionDetailComponent implements OnInit {
  collection: MovieCollection | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private collectionService: CollectionService,
    private movieService: MovieService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.loadCollection();
  }

  private loadCollection(): void {
    const collectionId = this.route.snapshot.paramMap.get('id');
    if (collectionId) {
      this.collection = this.collectionService.getCollectionById(collectionId) || null;
      if (!this.collection) {
        this.snackBar.open('Collection not found', 'Close', { duration: 3000 });
        this.router.navigate(['/collections']);
        return;
      }
      this.loading = false;
    }
  }

  openMovieDetails(movieId: number): void {
    const dialogRef = this.dialog.open(MovieDetailsComponent, {
      width: '600px',
      data: { movieId }
    });
  }

 removeMovie(movieId: number): void {
    if (this.collection) {
      const dialogSub = this.dialogService.confirm({
        title: 'dialog.removeMovieTitle',
        message: 'dialog.removeMovieMessage',
        confirmText: 'dialog.removeMovieConfirm',
        cancelText: 'dialog.cancel'
      }).subscribe(confirmed => {
        if (confirmed) {
          this.collectionService.removeMovieFromCollection(this.collection!.id, movieId);
          this.loadCollection(); // Reload to update the view
          this.snackBar.open('Movie removed from collection', 'Close', { duration: 3000 });
        }
        dialogSub.unsubscribe();
      });
    }
  } 

  getImageUrl(posterPath: string): string {
    return this.movieService.getImageUrl(posterPath);
  }

  goBack(): void {
    this.router.navigate(['/collections']);
  }

  goToSearch(): void {
    this.router.navigate(['/search']);
  }
}
