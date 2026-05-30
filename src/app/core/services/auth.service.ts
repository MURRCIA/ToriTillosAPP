import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  StoredUser,
  UserSession,
} from '../models/auth.model';
import { StorageService } from './storage.service';
import { ToastService } from './toast.service';

const SESSION_KEY = 'toritillos_session';
const USERS_KEY = 'toritillos_users';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly storage = inject(StorageService);
  private readonly toast = inject(ToastService);

  private readonly sessionSignal = signal<UserSession | null>(null);
  private readonly initializedSignal = signal(false);

  readonly session = this.sessionSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.sessionSignal()?.token);
  readonly initialized = this.initializedSignal.asReadonly();
  readonly currentUser = computed(() => this.sessionSignal());

  async init(): Promise<void> {
    const session = await this.storage.get<UserSession>(SESSION_KEY);
    this.sessionSignal.set(session);
    this.initializedSignal.set(true);
  }

  async login(credentials: LoginRequest): Promise<boolean> {
    try {
      const response = await firstValueFrom(
        this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, credentials),
      );

      const storedUsers = (await this.storage.get<StoredUser[]>(USERS_KEY)) ?? [];
      const localUser = storedUsers.find((user) => user.username === credentials.username);

      const session: UserSession = {
        token: response.token,
        username: credentials.username,
        email: localUser?.email ?? `${credentials.username}@toritillos.com`,
        firstName: localUser?.firstName ?? credentials.username,
        lastName: localUser?.lastName ?? 'User',
      };

      await this.storage.set(SESSION_KEY, session);
      this.sessionSignal.set(session);
      await this.toast.success('¡Bienvenido a ToriTillos!');
      return true;
    } catch {
      await this.toast.error('Credenciales inválidas. Intenta nuevamente.');
      return false;
    }
  }

  async register(data: RegisterRequest): Promise<boolean> {
    const users = (await this.storage.get<StoredUser[]>(USERS_KEY)) ?? [];

    if (users.some((user) => user.username === data.username || user.email === data.email)) {
      await this.toast.error('El usuario o correo ya está registrado.');
      return false;
    }

    const newUser: StoredUser = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    await this.storage.set(USERS_KEY, users);
    await this.toast.success('Registro exitoso. Ya puedes iniciar sesión.');
    return true;
  }

  async logout(): Promise<void> {
    await this.storage.remove(SESSION_KEY);
    this.sessionSignal.set(null);
    await this.toast.warning('Sesión cerrada correctamente.');
    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  getToken(): string | null {
    return this.sessionSignal()?.token ?? null;
  }
}
