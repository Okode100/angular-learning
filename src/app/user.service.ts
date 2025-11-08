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

  users$ = this.usersSource.asObservable(); // expose as Observable

  removeUser(name: string) {
    const updated = this.usersSource.value.filter(u => u.name !== name);
    this.usersSource.next(updated); // emit new value to all subscribers
  }

  getUsers() {
    return [];
  }
}
