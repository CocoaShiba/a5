import { Component, Input, OnInit } from '@angular/core';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem, } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-tier-image',
  styleUrl: './tier-image.css',
  templateUrl: './tier-image.html',
  standalone: true,
  imports: [CdkDropListGroup, CdkDropList, CdkDrag],
})
export class TierImage implements OnInit{
  @Input() imagePreview:string = "a222";

  constructor() {
  }
  
  ngOnInit() {}
}
