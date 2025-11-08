import { Component } from '@angular/core';
import { UserService } from './user.service';
import {CommonModule} from '@angular/common';
import {UserCardComponent} from './user-card/user-card.component';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [CommonModule, UserCardComponent]
})
export class AppComponent {
  users: any[];

  constructor(private userService: UserService) {
    this.users = this.userService.getUsers();
  }

  handleRemove(userName: string) {
    this.userService.removeUser(userName);
    this.users = this.userService.getUsers();
  }
}
