import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfSuggestionsDialogComponent } from './list-of-suggestions-dialog.component';

describe('ListOfSuggestionsDialogComponent', () => {
  let component: ListOfSuggestionsDialogComponent;
  let fixture: ComponentFixture<ListOfSuggestionsDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfSuggestionsDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfSuggestionsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
