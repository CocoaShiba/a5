import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDropList,
  CdkDropListGroup,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [CdkDropListGroup, CdkDropList, CdkDrag],
})
export class App {
  protected readonly title = signal('a5-project');

  imagePreview = signal<string | ArrayBuffer | null>(null);

  constructor() {}

  movies = [
    'Episode I - The Phantom Menace',
    'Episode II - Attack of the Clones',
    'Episode III - Revenge of the Sith',
    'Episode IV - A New Hope',
    'Episode V - The Empire Strikes Back',
    'Episode VI - Return of the Jedi',
    'Episode VII - The Force Awakens',
    'Episode VIII - The Last Jedi',
    'Episode IX - The Rise of Skywalker',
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
    moveItemInArray(this.movies, event.previousIndex, event.currentIndex);
  }
}
