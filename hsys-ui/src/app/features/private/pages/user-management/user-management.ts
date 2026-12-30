import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../../../core/services/user-service';
import { Observable } from 'rxjs';
import { User } from '../../../../core/models/user-model';
import { UserTableComponent } from '../../../../shared/components/tables/user-table/user-table';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [UserTableComponent, AsyncPipe],
  templateUrl: './user-management.html',
  styleUrl: './user-management.scss',
})
export class UserManagementComponent implements OnInit{
  private userService = inject(UserService);

  protected userList$! : Observable<User[]>;

  ngOnInit(): void {
    this.userList$! = this.userService.findAll(0, 10);
  }

}
