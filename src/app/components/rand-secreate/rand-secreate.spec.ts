import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RandSecreate } from './rand-secreate';

describe('RandSecreate', () => {
  let component: RandSecreate;
  let fixture: ComponentFixture<RandSecreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RandSecreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RandSecreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
