import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from "@angular/router";
import { User } from '../../models/user';
import { UserService } from '../../services/user-service';
import { UserCard } from "../user-card/user-card";

@Component({
  selector: 'app-user-list',
  imports: [UserCard],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  protected readonly users = signal<User[]>([]);

  ngOnInit(): void {
    this.users.set(this.userService.getAll());
  }

  showDetail(username: string) {
    this.router.navigate(["/users", username]);
  }

  removeUser(username: string) {
    this.userService.delete(username);
    this.users.set(this.userService.getAll());
  }



}
