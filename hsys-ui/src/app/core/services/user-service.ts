import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { User } from "../models/user-model";

@Injectable({providedIn: 'root'})
export class UserService {
    private http = inject(HttpClient);
    private readonly API_URL = '/api/v1/admin/users';

    // Obtener todos los usuarios con paginación basica
    findAll(page: number = 0, size: number = 10):
                        Observable<User[]> {

        const params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString());

        return this.http.get<any>(this.API_URL, {params}).pipe(
            map(response => response.content as User[])
        );
    }

    //  Buscar un usuario por import ID
    findById(id: string): Observable<User> {
        return this.http.get<User>
                        (`${this.API_URL}/${id}`);
    }
}