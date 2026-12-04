import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem, } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [RouterOutlet, CdkDropListGroup, CdkDropList, CdkDrag],
})
export class App {
  protected readonly title = signal('a5-project');

  imagePreview = signal<string | ArrayBuffer | null>(null);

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

  onFileUpload(event: Event) 
  {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();

      // Set the preview variable once the file is read
      reader.onload = () => {
        this.imagePreview.set(reader.result);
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
}
