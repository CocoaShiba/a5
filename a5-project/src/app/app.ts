import { Component, signal, Input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem, } from '@angular/cdk/drag-drop';

import { TierImage } from '../app/tier-image/tier-image';
import { TierHeader } from '../app/tier-header/tier-header';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [RouterOutlet, CdkDropListGroup, CdkDropList, CdkDrag, TierImage, TierHeader],
})
export class App {
  protected readonly title = signal('a5-project');

	allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif'];

  tiers = signal<string[][]>([[]]);

  constructor() {}

  onFileUpload(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files[0]) {
      const file:File = input.files[0];
      const reader = new FileReader();

      if (!this.allowedTypes.includes(file.type)) { //Make sure that the uploaded file is an image or gif
        input.value = ''; //Clear the invalid selection
        return;
      }

      reader.onload = () => {
        if (typeof reader.result === 'string') {
          this.tiers.update((rows) =>
            rows.map((row, index) => 
              index === 0 ? [...row, reader.result as string] : row
            )
          );
        }
      };

      reader.readAsDataURL(file);
    }
  }

  drop(event: CdkDragDrop<string[]>) {
  if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
  }

  addNewTier() {
    this.tiers.update(rows => [...rows, []]);
  }

  deleteTier(rowIndex: number): void {
    this.tiers.update((rows) => rows.filter((_, index) => index !== rowIndex));
  }
}
