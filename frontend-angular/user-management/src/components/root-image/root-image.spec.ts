import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RootImage } from './root-image';

describe('RootImage', () => {
  let component: RootImage;
  let fixture: ComponentFixture<RootImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RootImage],
    }).compileComponents();

    fixture = TestBed.createComponent(RootImage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
