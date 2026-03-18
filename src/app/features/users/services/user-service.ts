import { Injectable, signal } from '@angular/core';
import { User } from '../models/user';
import { StorageService } from '../../../shared/services/storage.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly users = signal<User[]>([]);

  constructor(private readonly storage: StorageService) {
    this.users.set(storage.getUsers());
  }

  getAll(): User[] {
    return this.users();
  }

  getByUsername(username: string) {
    return this.users().find(u => u.username === username);
  }

  delete(username: string): void {
    this.users.update(uu => uu.filter(u => u.username !== username));
    this.saveAll();
  }

  private saveAll() {
    this.storage.saveUsers(this.users());
  }

}
