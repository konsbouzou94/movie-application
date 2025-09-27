import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ErrorDialogComponent, ErrorDialogData } from '../components/shared/error-dialog/error-dialog.component';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ErrorDialogService {
  constructor(private dialog: MatDialog) {}

  show(data: ErrorDialogData): Observable<void> {
    const dialogRef = this.dialog.open(ErrorDialogComponent, {
      width: '400px',
      data,
      disableClose: true
    });
    return dialogRef.afterClosed();
  }
} 