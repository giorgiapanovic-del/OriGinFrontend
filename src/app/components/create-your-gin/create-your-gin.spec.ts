import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateYourGin } from './create-your-gin';

describe('CreateYourGin', () => {
  let component: CreateYourGin;
  let fixture: ComponentFixture<CreateYourGin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateYourGin],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateYourGin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
