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

  grid = signal<string[][]>([[]]);


  constructor() {}

  movies = [
    'E',
    'a',
    'b',
    'c',
    'n',
  ];

  movies2 = [
    'E',
    'a',
    'b',
    'c',
    'n',
  ];

  onFileUpload(event: Event) {
    // if (this.grid.length === 0) {
    //   this.addNewTier();
    // }
    

    const input = event.target as HTMLInputElement;

    if (input.files && input.files[0]) {
      const file:File = input.files[0];
      const reader = new FileReader();

      if (!this.allowedTypes.includes(file.type)) {
        input.value = ''; // Clear the invalid selection
        return;
      }


      // Set the preview variable once the file is read
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          //this.tier1.push(reader.result);
          // this.tier1Signal.update(current => [...current, reader.result as string]);
          
          this.grid.update((rows) =>
            rows.map((row, index) => 
              index === 0 ? [...row, reader.result as string] : row
            )
          );
  
          // console.log(reader.result as string);
        }
        // this.tier1[this.tier1.length-1].imagePreview = reader.result;
        // for (var i = 0; i < this.tier1.length; i++)
        // {
        //   console.log(this.tier1[i].imagePreview);
        // }
        //this.imagePreview.set(reader.result);
      };

      // Convert the file to a Base64 Data URL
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
    this.grid.update(rows => [...rows, []]);
  }

  deleteRow(rowIndex: number): void {
    this.grid.update((rows) => rows.filter((_, index) => index !== rowIndex));
  }
}
