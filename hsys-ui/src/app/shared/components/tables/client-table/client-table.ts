import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Client } from '../../../../core/models/client-model';

@Component({
  selector: 'app-client-table',
  imports: [CommonModule],
  templateUrl: './client-table.html',
  styleUrl: './client-table.scss',
})
export class ClientTableComponent {

  @Input() dataSource: Client[] = [];

}
