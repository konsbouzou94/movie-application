import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { MovieCollection, Movie } from '../models/movie.interface';

@Injectable({
  providedIn: 'root'
})
export class CollectionService {
  private readonly STORAGE_KEY = 'movie_collections';
  private collectionsSubject = new BehaviorSubject<MovieCollection[]>([]);
  public collections$ = this.collectionsSubject.asObservable();

  constructor() {
    this.loadCollections();
  }

  private loadCollections(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    const collections = stored ? JSON.parse(stored) : [];
    this.collectionsSubject.next(collections);
  }

  private saveCollections(collections: MovieCollection[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(collections));
    this.collectionsSubject.next(collections);
  }

  getCollections(): Observable<MovieCollection[]> {
    return this.collections$;
  }

  createCollection(title: string, description: string): void {
    const collections = this.collectionsSubject.value;
    const newCollection: MovieCollection = {
      id: Date.now().toString(),
      title,
      description,
      movies: [],
      createdDate: new Date()
    };
    
    collections.push(newCollection);
    this.saveCollections(collections);
  }

  getCollectionById(id: string): MovieCollection | undefined {
    return this.collectionsSubject.value.find(c => c.id === id);
  }

  addMoviesToCollection(collectionId: string, movies: Movie[]): void {
    const collections = this.collectionsSubject.value;
    const collection = collections.find(c => c.id === collectionId);
    
    if (collection) {
      // Add only movies that aren't already in the collection
      const newMovies = movies.filter(movie => 
        !collection.movies.some(existing => existing.id === movie.id)
      );
      collection.movies.push(...newMovies);
      this.saveCollections(collections);
    }
  }

  removeMovieFromCollection(collectionId: string, movieId: number): void {
    const collections = this.collectionsSubject.value;
    const collection = collections.find(c => c.id === collectionId);
    
    if (collection) {
      collection.movies = collection.movies.filter(m => m.id !== movieId);
      this.saveCollections(collections);
    }
  }

  deleteCollection(collectionId: string): void {
    const collections = this.collectionsSubject.value.filter(c => c.id !== collectionId);
    this.saveCollections(collections);
  }
}
