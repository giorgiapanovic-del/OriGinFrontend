
import { Component, inject, signal } from '@angular/core';

import { FormsModule, NgForm } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  MatFormFieldModule,
  MatLabel
} from '@angular/material/form-field';

import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

import {
  MatDialogContent,
  MatDialogClose
} from '@angular/material/dialog';

import { AuthService } from '../../auth/auth-service';


@Component({
  selector: 'app-login',
  standalone: true,

  imports: [
    MatCardModule,
    MatButtonModule,
    MatLabel,
    MatFormFieldModule,
    FormsModule,
    MatInputModule,
    MatIconModule,
    MatDialogContent,
    MatDialogClose
  ],

  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  msg = signal('');

  isRegister = signal(false);

  loading = signal(false);

  private readonly authServices = inject(AuthService);


  // UTENTE CORRENTE
  get user() {
    return this.authServices.currentUser();
  }


  // STATO LOGIN
  get isLogged() {
    return this.authServices.grant().isLogged;
  }


  // PASSAGGIO ALLA REGISTRAZIONE
  newUtente(form: NgForm): void {

    this.isRegister.set(true);

    this.msg.set('');

    form.resetForm();

  }


  // RITORNO AL LOGIN
  backToLogin(form: NgForm): void {

    this.isRegister.set(false);

    this.msg.set('');

    form.resetForm();

  }


  // LOGIN E REGISTRAZIONE
  onSubmit(form: NgForm): void {

    if (form.invalid || this.loading()) {
      return;
    }

    this.msg.set('');

    this.loading.set(true);

    const userName = form.value.userName;

    const password = form.value.password;


    // REGISTRAZIONE
    if (this.isRegister()) {

      if (password !== form.value.confirmPassword) {

        this.msg.set('Le password non coincidono');

        this.loading.set(false);

        return;
      }

      this.authServices.register({

        userName,

        email: form.value.email,

        firstName: form.value.firstName,

        lastName: form.value.lastName,

        birthDate: form.value.birthDate,

        password

      }).subscribe({

        next: () => {

          this.isRegister.set(false);

          this.msg.set(
            'Registrazione completata! Effettua il login.'
          );

          form.resetForm();

          this.loading.set(false);

        },

        error: (r: any) => {

          this.msg.set(
            r.error?.msg ||
            r.error?.message ||
            'Errore durante la registrazione'
          );

          this.loading.set(false);

        }

      });

      return;
    }


    // LOGIN
    this.authServices.login({

      userName,

      password

    }).subscribe({

      next: () => {

        this.msg.set('');

        this.loading.set(false);

        // NON CHIUDIAMO IL DIALOG.
        // Il signal grant viene aggiornato da AuthService.
        // Il template mostrerà automaticamente Area Utente.

      },

      error: (r: any) => {

        this.msg.set(
          r.error?.msg ||
          r.error?.message ||
          'Username o password non corretti'
        );

        this.loading.set(false);

      }

    });

  }


  // LOGOUT
  logout(): void {

    if (this.loading()) {
      return;
    }

    this.loading.set(true);

    this.msg.set('');

    this.authServices.logout().subscribe({

      next: () => {

        this.loading.set(false);

        this.msg.set('');

        // AuthService resetta automaticamente
        // grant e currentUser.
        // Il template torna al Login.

      },

      error: (r: any) => {

        this.loading.set(false);

        this.msg.set(
          r.error?.msg ||
          r.error?.message ||
          'Errore durante il logout. Riprova.'
        );

      }

    });

  }

}
