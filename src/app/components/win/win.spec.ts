import { ComponentFixture, TestBed } from '@angular/core/testing';

import { win } from './win';

describe('win', () => {
  let component: win;
  let fixture: ComponentFixture<win>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [win]
    })
    .compileComponents();

    fixture = TestBed.createComponent(win);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
