import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('a5-project');

  imagePreview: string | ArrayBuffer | null = null;
  hasImage:boolean = false;

  constructor() {}

  onFileUpload(event: Event) 
  {
    console.log("here1");
    const input = event.target as HTMLInputElement;

    if (input.files && input.files[0]) {
      console.log("here2");
      const file = input.files[0];
      const reader = new FileReader();

      // Set the preview variable once the file is read
      reader.onload = () => {
        console.log("here3");
        this.imagePreview = reader.result;
      };

      // Convert the file to a Base64 Data URL
      reader.readAsDataURL(file);
    }
  }

  onUploadClick()
  {
    this.hasImage = true;
  }
}
