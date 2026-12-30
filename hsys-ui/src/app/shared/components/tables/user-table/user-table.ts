import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { User } from '../../../../core/models/user-model';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-table.html',
  styleUrl: './user-table.scss',
})
export class UserTableComponent {

  @Input() dataSource: User[] = [];

}
