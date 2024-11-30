import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonUteamLibraryComponent } from './common-uteam-library.component';

describe('CommonUteamLibraryComponent', () => {
  let component: CommonUteamLibraryComponent;
  let fixture: ComponentFixture<CommonUteamLibraryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonUteamLibraryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonUteamLibraryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
