import { inject, Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { RegisterRequest, LoginResponse } from '../models/auth-model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);
    // Gracias al proxy es posible utilizar api.
    private readonly API_URL = '/api/auth';

    // 1. La Signal reactiva raiz que almacena el token actual
    private tokenSignal = signal<string | null>(localStorage.getItem('token'));

    // 2. Signal PRO: Reacciona y extrae los roles mapeando el claim ("roles", roles)
    public currentUserRoles = computed<string[]>(() => {
        const payload = this.getDecodedPayload();
        if (!payload) return [];

        const rolesClaim = payload.roles;
        if (typeof rolesClaim === 'string' && rolesClaim.trim() != '') {
            return rolesClaim.split(',').map((r: string) => r.trim());
        }
        return [];
    });

    // 3. Signal PRO: Mapea el ".claim("clientIds", clientIdsStr)" (Ideal para dropdowns multitenant)
    public currentUserClientIds = computed<string[]>(() => {
        const payload = this.getDecodedPayload();
        return payload?.clientIds || [];
    });

    // 4. Signal PRO: Mapea ".claim("userIds", userIdsStr)" (si se requiere en la UI)
    public currentUserId = computed<string | null>(() => {
        const payload = this.getDecodedPayload();
        return payload?.userId || null;
    });

    register(data: RegisterRequest): Observable<LoginResponse> {
        return this.http
                .post<LoginResponse>(`${this.API_URL}/register`, data); 
    }

    login(data: any): Observable<LoginResponse> {
        return this.http.post<LoginResponse>
                            (`${this.API_URL}/login`, data).pipe(
            tap(res => {
                localStorage.setItem('token', res.accessToken);
                this.tokenSignal.set(res.accessToken);
            })
        );
    }

    getToken(): string | null {
        return this.tokenSignal();
    }

    logout(): void {
        localStorage.removeItem('token');
        this.tokenSignal.set(null); // Resetea las señales y limpia el sidebar automaticamente.
    }

    /**
     * Método auxiliar para decodificar de forma segura el Payload del JWT
     */
    private getDecodedPayload(): any {
        const token = this.tokenSignal();
        if (!token) return null;

        try {
        const payloadBase64 = token.split('.')[1];
        // Decodificación nativa robusta con soporte UTF-8 (para evitar problemas con tildes/ñ)
        return JSON.parse(
            decodeURIComponent(
            atob(payloadBase64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
            )
        );
        } catch (e) {
        console.error('Error al decodificar el payload del JWT', e);
        return null;
        }
    }

}
