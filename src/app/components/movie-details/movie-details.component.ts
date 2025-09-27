import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { MovieService } from '../../services/movie.service';
import { MovieDetails } from '../../models/movie.interface';
import { ImageFallbackDirective } from '../../directives/image-fallback.directive';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    ImageFallbackDirective,
    TranslateModule
  ],
  templateUrl: './movie-details.component.html',
  styleUrl: './movie-details.component.less'
})
export class MovieDetailsComponent implements OnInit {
  movie: MovieDetails | null = null;
  loading = true;
  rating = 0;
  sessionId: string | null = null;
  ratingLoading = false;

  constructor(
    public dialogRef: MatDialogRef<MovieDetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { movieId: number },
    private movieService: MovieService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadMovieDetails();
    this.getGuestSession();
  }

  private loadMovieDetails(): void {
    this.movieService.getMovieDetails(this.data.movieId).subscribe({
      next: (movie) => {
        this.movie = movie;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading movie details:', error);
        this.loading = false;
        this.snackBar.open('Error loading movie details', 'Close', { duration: 3000 });
      }
    });
  }

  private getGuestSession(): void {
    this.movieService.getGuestSessionId().subscribe({
      next: (response) => {
        this.sessionId = response.guest_session_id;
      },
      error: (error) => {
        console.error('Error getting guest session:', error);
      }
    });
  }

  onRatingChange(rating: number): void {
    this.rating = rating;
  }

  submitRating(): void {
    if (!this.sessionId || !this.movie) {
      this.snackBar.open('Unable to submit rating', 'Close', { duration: 3000 });
      return;
    }

    this.ratingLoading = true;
    this.movieService.rateMovie(this.movie.id, this.rating, this.sessionId).subscribe({
      next: () => {
        this.ratingLoading = false;
        this.snackBar.open('Rating submitted successfully!', 'Close', { duration: 3000 });
      },
      error: (error) => {
        this.ratingLoading = false;
        console.error('Error submitting rating:', error);
        this.snackBar.open('Error submitting rating', 'Close', { duration: 3000 });
      }
    });
  }

  getImageUrl(posterPath: string): string {
    return this.movieService.getImageUrl(posterPath);
  }

  formatCurrency(amount: number): string {
    if (amount === 0) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  formatSpokenLanguages(): string {
    if (!this.movie || !this.movie.spoken_languages) {
      return 'N/A';
    }
    return this.movie.spoken_languages.map(lang => lang.name).join(', ');
  }

  close(): void {
    this.dialogRef.close();
  }
}
