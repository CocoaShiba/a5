import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TierImage } from './tier-image';

describe('TierImage', () => {
  let component: TierImage;
  let fixture: ComponentFixture<TierImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TierImage],
    }).compileComponents();

    fixture = TestBed.createComponent(TierImage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
