import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from './user.service';
import { UserCardComponent } from './user-card/user-card.component';
import { map } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UserCardComponent, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  users: any[] = [];
  newUserName: string = '';
  newUserRole: string = '';
  users$: any;

  constructor(private userService: UserService) {}

  ngOnInit() {
    // ✅ initialize here, after DI is ready
    this.users$ = this.userService.users$.pipe(
      map(users => users.filter(u => u.name.startsWith('A')))
    );

    // Optional: keep a local array for manual updates or debugging
    this.userService.users$.subscribe(data => {
      this.users = data;
    });
  }

  addUser() {
    if (this.newUserName && this.newUserRole) {
      this.userService.addUser({
        name: this.newUserName,
        role: this.newUserRole
      });
      this.newUserName = '';
      this.newUserRole = '';
    }
  }

  onRemoveUser(name: string) {
    this.userService.removeUser(name);
  }
}
