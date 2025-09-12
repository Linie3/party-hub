import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IngameScores } from './ingame-scores';

describe('IngameScores', () => {
  let component: IngameScores;
  let fixture: ComponentFixture<IngameScores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IngameScores]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IngameScores);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
