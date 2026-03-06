import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { User } from '../../models/user';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-user-list',
  imports: [RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  private readonly userService = inject(UserService);

  protected readonly users = signal<User[]>([]);

  ngOnInit(): void {
    this.users.set(this.userService.getAll());
  }



}
