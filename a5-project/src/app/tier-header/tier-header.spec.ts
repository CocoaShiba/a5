import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TierHeader } from './tier-header';

describe('TierHeader', () => {
  let component: TierHeader;
  let fixture: ComponentFixture<TierHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TierHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(TierHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
