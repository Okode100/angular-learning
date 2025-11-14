import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSource = new BehaviorSubject<any[]>([
    { name: 'Alice', role: 'Developer' },
    { name: 'Bob', role: 'Designer' },
    { name: 'Charlie', role: 'Project Manager' }
      ]);
  getUsers() {
    this.usersSource.value;
  }
  addUser(user:any) {
    const update = [...this.usersSource.value, user];
    this.usersSource.next(update);
  }

  users$ = this.usersSource.asObservable(); // Observable for components to subscribe to

  removeUser(name: string) {
    const updated = this.usersSource.value.filter(user => user.name !== name);
    this.usersSource.next(updated); // update all subscribers
  }
}
