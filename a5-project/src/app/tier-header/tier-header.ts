import { Component, input, Input, OnInit } from '@angular/core';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem, } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-tier-header',
  styleUrl: './tier-header.css',
  templateUrl: './tier-header.html',
  standalone: true,
  imports: [CdkDropListGroup, CdkDropList, CdkDrag],
})
export class TierHeader implements OnInit{
  @Input() name: string = 'Guest';

  constructor() {
  }
  
  ngOnInit() {}
}
