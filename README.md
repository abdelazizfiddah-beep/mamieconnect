# MamieConnect

> Projet de formation DWWM - Ne pas utiliser en production.
> Identifiants ci-dessous = demonstration uniquement.

Application web pour seniors : rendez-vous medicaux et contacts utiles.

**Stack** : Angular 21 + Symfony 7.4 + API Platform 4 + MySQL 8.4 + Docker

---

## Installation

### 1 - Docker

    docker compose up -d

### 2 - Backend

    cd backend
    composer install
    cp .env .env.local
    php bin/console lexik:jwt:generate-keypair
    php bin/console doctrine:database:create --if-not-exists
    php bin/console doctrine:migrations:migrate --no-interaction

### 3 - Frontend

    cd ../frontend/mamieconnect-frontend
    npm install
    ng serve

Ouvrir http://localhost:4200

---

## Variables - backend/.env.local

    DATABASE_URL="mysql://mamie:mamie1234@127.0.0.1:3307/mamieconnect?serverVersion=8.4&charset=utf8mb4"
    JWT_PASSPHRASE=change_me_jwt_passphrase
    APP_SECRET=change_me_32_chars

---

## Structure

    mamieconnect/
    backend/          Symfony 7.4 + API Platform 4
      src/Entity/     User, RendezVous, Contact
      src/State/      UserPasswordHasher (bcrypt)
      migrations/
    frontend/mamieconnect-frontend/   Angular 21 standalone
      src/app/core/   AuthService, Guard, Interceptor
      src/app/features/ Login, Register, Dashboard

---

## Points techniques

- API Platform 4 : endpoints REST auto-generes
- StateProcessor : hashage bcrypt a inscription
- HttpInterceptorFn : Bearer JWT automatique
- CanActivateFn : guard routes privees
- Signals + computed() : badge RDV proches sans RxJS
- @if / @for : syntaxe Angular 17+

---

## Identifiants

### Navigateur - http://localhost:4200
Creer un compte via S inscrire :
- Email    : test@mamieconnect.fr
- Password : Test1234!

### MySQL
- Host     : 127.0.0.1
- Port     : 3307
- Base     : mamieconnect
- User     : mamie
- Password : mamie1234

    docker compose exec mamieconnect_mysql mysql -u mamie -pmamie1234 mamieconnect

### URLs
- Angular  : http://localhost:4200
- API      : http://localhost:8080
- API docs : http://localhost:8080/api

---

## Commandes utiles

    docker compose up -d
    php bin/console debug:router
    php bin/console cache:clear
    ng serve  (depuis frontend/mamieconnect-frontend)

---

## TODO
- Notifications push RDV proches
- Mode hors ligne PWA
- Tests PHPUnit backend

---

MamieConnect - Angular 21 + Symfony 7.4 + API Platform 4 + Docker - 2024