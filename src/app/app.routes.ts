import { Routes } from '@angular/router';
import { SearchPageComponent } from './components/search-page/search-page.component';
import { CollectionsPageComponent } from './components/collections-page/collections-page.component';
import { CollectionDetailComponent } from './components/collection-detail/collection-detail.component';
import { CreateCollectionComponent } from './components/create-collection/create-collection.component';

export const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },
  { path: 'search', component: SearchPageComponent },
  { path: 'collections', component: CollectionsPageComponent },
  { path: 'collections/create', component: CreateCollectionComponent },
  { path: 'collections/:id', component: CollectionDetailComponent },
  { path: '**', redirectTo: 'search' }
];
