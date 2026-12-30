import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Client } from "../models/client-model";
import { HttpClient, HttpParams } from "@angular/common/http";

@Injectable({ providedIn: 'root'})

export class ClientService {
    private http = inject(HttpClient);
    private readonly API_URL = '/api/v1/admin/clients';

    findAll(page: number = 0, size: number = 10): Observable<Client[]> {
        const params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString());
        return this.http.get<Client[]>(this.API_URL, {params});
    }

    // Obtener los datos de un cliente
    findByClientId(clientId: string): Observable<Client> {
        return this.http.get<Client>(`${this.API_URL}/${clientId}`);
    }

    // Activar o Desactivar un cliente
    toggleStatus(id: string, active: boolean):
                        Observable<void> {
        return this.http.patch<void>
                    (`${this.API_URL}/${id}/status`, { active });
    }

}
