import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <h1>MamieConnect</h1>
        <button type="button" (click)="deconnexion()">Se déconnecter</button>
      </header>

      <main>
        <section class="section">
          <h2>Mes rendez-vous</h2>

          <form [formGroup]="rdvForm" (ngSubmit)="onAddRdv()" class="formulaire">
            <input type="datetime-local" formControlName="date" />
            <input type="text" formControlName="motif" placeholder="Motif" />
            <input type="text" formControlName="lieu" placeholder="Lieu" />
            <button type="submit" [disabled]="rdvForm.invalid">Ajouter</button>
          </form>

          @if (rendezVous().length === 0) {
            <p class="vide">Aucun rendez-vous pour le moment.</p>
          } @else {
            @for (rdv of rendezVous(); track rdv.id) {
              <div class="carte">
                <p class="date">
                  {{ rdv.date }}
                  @if (estProche(rdv.date)) {
                    <span class="badge-proche">Bientôt</span>
                  }
                </p>
                <p class="motif">{{ rdv.motif }}</p>
                <p class="lieu">📍 {{ rdv.lieu }}</p>
                <p>
                  <a [href]="lienGoogleCalendar(rdv)" target="_blank">
                    Ajouter à mon calendrier
                  </a>
                </p>
              </div>
            }
          }
        </section>

        <section class="section">
          <h2>Mes contacts utiles</h2>

          <form [formGroup]="contactForm" (ngSubmit)="onAddContact()" class="formulaire">
            <input type="text" formControlName="nom" placeholder="Nom" />
            <input type="text" formControlName="telephone" placeholder="Téléphone" />
            <select formControlName="type">
              <option value="">-- Type --</option>
              <option value="Médecin">Médecin</option>
              <option value="Famille">Famille</option>
              <option value="Urgence">Urgence</option>
              <option value="Autre">Autre</option>
            </select>
            <button type="submit" [disabled]="contactForm.invalid">Ajouter</button>
          </form>

          @if (contacts().length === 0) {
            <p class="vide">Aucun contact pour le moment.</p>
          } @else {
            @for (contact of contacts(); track contact.id) {
              <div class="carte">
                <p class="nom">{{ contact.nom }}</p>
                <p class="telephone">📞 {{ contact.telephone }}</p>
                <p class="type">{{ contact.type }}</p>
              </div>
            }
          }
        </section>
      </main>
    </div>
  `,
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  rendezVous = signal<any[]>([]);
  contacts = signal<any[]>([]);

  rdvForm: FormGroup;
  contactForm: FormGroup;

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private fb: FormBuilder,
  ) {
    this.rdvForm = this.fb.group({
      date: ['', Validators.required],
      motif: ['', Validators.required],
      lieu: ['', Validators.required],
    });

    this.contactForm = this.fb.group({
      nom: ['', Validators.required],
      telephone: ['', Validators.required],
      type: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.chargerRendezVous();
    this.chargerContacts();
  }

  chargerRendezVous(): void {
    this.apiService.getRendezVous().subscribe({
      next: (data) => this.rendezVous.set(data.member || []),
      error: () => this.rendezVous.set([]),
    });
  }

  chargerContacts(): void {
    this.apiService.getContacts().subscribe({
      next: (data) => this.contacts.set(data.member || []),
      error: () => this.contacts.set([]),
    });
  }

  estProche(dateStr: string): boolean {
    const date = new Date(dateStr);
    const maintenant = new Date();
    const dans7Jours = new Date();
    dans7Jours.setDate(maintenant.getDate() + 7);
    return date >= maintenant && date <= dans7Jours;
  }

  lienGoogleCalendar(rdv: any): string {
    const debut = new Date(rdv.date);
    const fin = new Date(debut.getTime() + 60 * 60 * 1000);

    const format = (d: Date): string =>
      d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: rdv.motif,
      dates: `${format(debut)}/${format(fin)}`,
      location: rdv.lieu,
      details: 'Rendez-vous MamieConnect',
    });

    return `https://www.google.com/calendar/render?${params.toString()}`;
  }

  onAddRdv(): void {
    if (this.rdvForm.invalid) return;
    const val = this.rdvForm.value;
    const payload = {
      date: new Date(val.date).toISOString(),
      motif: val.motif,
      lieu: val.lieu,
      user: '/api/users/2',
    };
    this.apiService.createRendezVous(payload).subscribe({
      next: () => {
        this.rdvForm.reset();
        this.chargerRendezVous();
      },
    });
  }

  onAddContact(): void {
    if (this.contactForm.invalid) return;
    const val = this.contactForm.value;
    const payload = {
      nom: val.nom,
      telephone: val.telephone,
      type: val.type,
      user: '/api/users/2',
    };
    this.apiService.createContact(payload).subscribe({
      next: () => {
        this.contactForm.reset();
        this.chargerContacts();
      },
    });
  }

  deconnexion(): void {
    this.authService.logout();
  }
}
