import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverallScores } from './overall-scores';

describe('OverallScores', () => {
  let component: OverallScores;
  let fixture: ComponentFixture<OverallScores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverallScores]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OverallScores);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
