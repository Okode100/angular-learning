import { Component, OnInit } from '@angular/core';
import { UserService } from './user.service';
import {CommonModule} from '@angular/common';
import {UserCardComponent} from './user-card/user-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [CommonModule, UserCardComponent] // you’ll add components here later if needed
})
export class AppComponent implements OnInit {
  private usersSource: any;
  private users: any[] | undefined;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.usersSource.getUsers().subscribe({
      next: (data: any[]) => {
        this.users = data;
        console.log('Fetched users:', data);
      },
      error: (err: any) => {
        console.error('Error fetching users:', err);
      }
    });
  }
}



