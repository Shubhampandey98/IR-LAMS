import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output
} from '@angular/core';
import { NavMenuItem } from '../../../../core/models/dashboard.model';

@Component({
    selector: 'app-nav-dropdown',
    templateUrl: './nav-dropdown.component.html',
    styleUrls: ['./nav-dropdown.component.scss'],
    standalone: false
})
export class NavDropdownComponent {
   @Input() label = '';
  @Input() items: NavMenuItem[] = [];

  @Output() itemSelected = new EventEmitter<NavMenuItem>();

  isOpen = false;
  expandedItem: string | null = null;

  constructor(private elementRef: ElementRef) {}

  toggleDropdown(): void {
    this.isOpen = !this.isOpen;

    if (!this.isOpen) {
      this.expandedItem = null;
    }
  }

  toggleChild(item: NavMenuItem, event?: Event): void {
    event?.stopPropagation();

    if (!item.children?.length) {
      this.itemSelected.emit(item);
      this.isOpen = false;
      return;
    }

    this.expandedItem =
      this.expandedItem === item.label
        ? null
        : item.label;
  }

  selectItem(item: NavMenuItem, event: Event): void {
    event.stopPropagation();
    this.itemSelected.emit(item);
    this.isOpen = false;
    this.expandedItem = null;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen = false;
      this.expandedItem = null;
    }
  }
}
