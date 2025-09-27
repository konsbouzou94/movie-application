import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MovieCollection } from '../../models/movie.interface';
import { CollectionService } from '../../services/collection.service';
import { DialogService } from '../../services/dialog.service';
import { ConfirmationDialogComponent } from '../shared/confirmation-dialog/confirmation-dialog.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-collections-page',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatTooltipModule,
    ConfirmationDialogComponent,
    TranslateModule
  ],
  templateUrl: './collections-page.component.html',
  styleUrl: './collections-page.component.less'
})
export class CollectionsPageComponent implements OnInit {
  collections: MovieCollection[] = [];

  constructor(
    private collectionService: CollectionService,
    private router: Router,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.loadCollections();
  }

  loadCollections(): void {
    this.collectionService.getCollections().subscribe(collections => {
      this.collections = collections;
    });
  }

  createCollection(): void {
    this.router.navigate(['/collections/create']);
  }

  viewCollection(collectionId: string): void {
    this.router.navigate(['/collections', collectionId]);
  }

  deleteCollection(collectionId: string, event: Event): void {
    event.stopPropagation();
    const dialogSub = this.dialogService.confirm({
      title: 'dialog.deleteCollectionTitle',
      message: 'dialog.deleteCollectionMessage',
      confirmText: 'dialog.delete',
      cancelText: 'dialog.cancel'
    }).subscribe(confirmed => {
      if (confirmed) {
        this.collectionService.deleteCollection(collectionId);
      }
      dialogSub.unsubscribe();
    });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
