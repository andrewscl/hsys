import { Component, inject, OnInit } from '@angular/core';
import { ClientService } from '../../../../core/services/client-service';
import { Observable } from 'rxjs';
import { Client } from '../../../../core/models/client-model';
import { ClientTableComponent } from '../../../../shared/components/tables/client-table/client-table';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-client-management',
  imports: [ClientTableComponent, AsyncPipe],
  templateUrl: './client-management.html',
  styleUrl: './client-management.scss',
})
export class ClientManagementComponent implements OnInit {
  private clientService = inject(ClientService);

  protected clientList$! : Observable<Client[]>;

  ngOnInit(): void {
    this.clientList$! = this.clientService.findAll(0, 10); 
  }

}
