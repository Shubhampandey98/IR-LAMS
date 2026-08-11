import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from "@angular/core";
import { Router } from "@angular/router";

export interface IconMenuItem {
  label: string;
  meta?: string;
}

@Component({
  selector: "app-icon-menu",
  templateUrl: "./icon-menu.component.html",
  styleUrls: ["./icon-menu.component.scss"],
  standalone: false,
})
export class IconMenuComponent {
  @Input() ariaLabel = "";
  @Input() badge: string | number | null = null;
  @Input() items: IconMenuItem[] = [];
  @Input() emptyMessage = "Nothing to show right now.";
  @Output() itemSelected = new EventEmitter<IconMenuItem>();

  isOpen = false;

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly router: Router,
  ) {}

  toggle(): void {
    if (this.items[0].label == "My Profile") {
      this.isOpen = !this.isOpen;
    } else {
      this.router.navigate(["/help/msgCenter"]);
    }
  }

  select(item: IconMenuItem): void {
    this.itemSelected.emit(item);
    this.isOpen = false;
  }

  @HostListener("document:click", ["$event"])
  onDocumentClick(event: MouseEvent): void {
    if (
      this.isOpen &&
      !this.host.nativeElement.contains(event.target as Node)
    ) {
      this.isOpen = false;
    }
  }

  @HostListener("document:keydown.escape")
  onEscape(): void {
    this.isOpen = false;
  }
}
