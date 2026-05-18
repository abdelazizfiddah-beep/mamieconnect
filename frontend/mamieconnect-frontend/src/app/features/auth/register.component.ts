import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="register-container">
      <h1>MamieConnect</h1>
      <h2>Créer un compte</h2>

      <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="prenom">Prénom</label>
          <input id="prenom" type="text" formControlName="prenom" placeholder="Marie" />
        </div>

        <div class="form-group">
          <label for="nom">Nom</label>
          <input id="nom" type="text" formControlName="nom" placeholder="Dupont" />
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" type="email" formControlName="email" placeholder="votre@email.fr" />
        </div>

        <div class="form-group">
          <label for="password">Mot de passe</label>
          <input id="password" type="password" formControlName="password" placeholder="••••••••" />
        </div>

        @if (erreur) {
          <p class="erreur">{{ erreur }}</p>
        }

        @if (succes) {
          <p class="succes">Compte créé ! <a routerLink="/login">Se connecter</a></p>
        }

        <button type="submit" [disabled]="registerForm.invalid">S'inscrire</button>
      </form>

      <p>Déjà un compte ? <a routerLink="/login">Se connecter</a></p>
    </div>
  `,
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  registerForm: FormGroup;
  erreur: string = '';
  succes: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      prenom: ['', Validators.required],
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    const { email, password, nom, prenom } = this.registerForm.value;

    this.authService.register(email, password, nom, prenom).subscribe({
      next: () => this.succes = true,
      error: () => this.erreur = 'Une erreur est survenue. Veuillez réessayer.'
    });
  }
}
