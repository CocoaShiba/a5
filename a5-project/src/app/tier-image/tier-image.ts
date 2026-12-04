import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-tier-image',
  styleUrl: './tier-image.css',
  templateUrl: './tier-image.html',
  standalone: true,
})
export class TierImage implements OnInit{
  @Input() imagePreview:string = "a222";

  constructor() {
  }
  
  ngOnInit() {}
}
