import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css'
})
export class UserCardComponent {
  @Input() users: any;  // receive data
  @Output() remove = new EventEmitter<string>();  // send event upward
  @Input() user!: any;

  onRemove() {
    this.remove.emit(this.users.name); // emit user's name upward
  }
}
