import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

import { SearchValidationDirective } from '../../directives/search-validation.directive';
import { MovieService } from '../../services/movie.service';
import { CollectionService } from '../../services/collection.service';
import { Movie } from '../../models/movie.interface';
import { MovieDetailsComponent } from '../movie-details/movie-details.component';
import { AddToCollectionDialogComponent } from '../add-to-collection-dialog/add-to-collection-dialog.component';
import { ImageFallbackDirective } from '../../directives/image-fallback.directive';

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatPaginatorModule,
    MatCheckboxModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    SearchValidationDirective,
    ImageFallbackDirective,
    TranslateModule
  ],
  templateUrl: './search-page.component.html',
  styleUrl: './search-page.component.less'
})
export class SearchPageComponent implements OnInit, AfterViewInit {
  @ViewChild('searchInput', { static: false }) searchInput!: ElementRef;
  searchControl = new FormControl('');
  movies: Movie[] = [];
  selectedMovies: Set<number> = new Set();
  loading = false;
  totalResults = 0;
  currentPage = 1;
  pageSize = 20;

  constructor(
    private movieService: MovieService,
    private collectionService: CollectionService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(query => {
        if (query && query.length >= 3) {
          this.loading = true;
          return this.movieService.searchMovies(query, this.currentPage);
        } else {
          this.movies = [];
          this.totalResults = 0;
          return of(null);
        }
      })
    ).subscribe(response => {
      this.loading = false;
      if (response) {
        this.movies = response.results;
        this.totalResults = response.total_results;
      }
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.searchInput) {
        this.searchInput.nativeElement.focus();
      }
    }, 100);
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex + 1;
    const query = this.searchControl.value;
    if (query && query.length >= 3) {
      this.loading = true;
      this.movieService.searchMovies(query, this.currentPage).subscribe(response => {
        this.loading = false;
        this.movies = response.results;
        this.totalResults = response.total_results;
      });
    }
  }

  toggleMovieSelection(movieId: number): void {
    if (this.selectedMovies.has(movieId)) {
      this.selectedMovies.delete(movieId);
    } else {
      this.selectedMovies.add(movieId);
    }
  }

  openMovieDetails(movieId: number): void {
    const dialogRef = this.dialog.open(MovieDetailsComponent, {
      width: '600px',
      data: { movieId }
    });
  }

  addToCollection(): void {
    if (this.selectedMovies.size === 0) {
      this.snackBar.open('Please select at least one movie', 'Close', { duration: 3000 });
      return;
    }

    const selectedMoviesList = this.movies.filter(movie => this.selectedMovies.has(movie.id));
    const dialogRef = this.dialog.open(AddToCollectionDialogComponent, {
      width: '500px',
      data: { movies: selectedMoviesList }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.selectedMovies.clear();
        this.snackBar.open('Movies added to collection successfully!', 'Close', { duration: 3000 });
      }
    });
  }

  getImageUrl(posterPath: string): string {
    return this.movieService.getImageUrl(posterPath);
  }

  getValidationError(): string {
    const value = this.searchControl.value;
    if (value && value.length < 3) {
      return 'Minimum 3 characters required';
    }
    return '';
  }
}
