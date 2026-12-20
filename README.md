
# BookTrail

BookTrail is a personal library and book discovery website built using Laravel, React, Inertia.js, and PostgreSQL.

Users can explore books from different eras and genres, search for books using the Open Library API, and maintain their own reading shelf.

## Features

- Discover classic and modern books.
- Browse books by genre.
- Explore featured authors.
- Search books using Open Library.
- Register, login, and logout.
- Add and remove books from a personal shelf.
- Update reading status.
- Rate books and write personal takeaways.

## Technologies Used

- Laravel 13
- React
- TypeScript
- Inertia.js
- Tailwind CSS
- PostgreSQL
- Open Library API
- Vite

## Installation

1. Clone the repository.

```bash
git clone YOUR_REPOSITORY_URL
cd booktrail
```

2. Install PHP dependencies.

```bash
composer install
```

3. Install frontend dependencies.

```bash
npm install
```

4. Create the environment file.

```bash
copy .env.example .env
```

5. Generate the application key.

```bash
php artisan key:generate
```

6. Configure PostgreSQL in the `.env` file.

7. Run the database migrations.

```bash
php artisan migrate
```

8. Start Laravel.

```bash
php artisan serve
```

9. Open another terminal and run:

```bash
npm run dev
```

10. Open the application.

```text
http://127.0.0.1:8000
```

## API

BookTrail uses the Open Library Search API to retrieve book information and cover images.

API: https://openlibrary.org/developers/api

Responses are cached for six hours.

## Database

PostgreSQL is used to store user accounts and personal reading shelf records.

## Developers

Group Members:

1. Al Vincent D. Gordo
2. Bart Bracero
3. Dave Apatan
4. Charles Beneros

## Email Verification Setup

To enable email verification, configure your email settings in the `.env` file.

1. Open the `.env` file.
2. Update the following settings using your Gmail account:

MAIL_MAILER=smtp
MAIL_SCHEME=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_google_app_password
MAIL_FROM_ADDRESS=your_email@gmail.com
MAIL_FROM_NAME="${APP_NAME}"

3. Replace `your_email@gmail.com` with your Gmail address.
4. Replace `your_google_app_password` with your 16-character Google App Password. Do not use your regular Gmail password.
5. Save the `.env` file.
6. Run this command:

php artisan optimize:clear

7. Restart the Laravel server.

Users must configure their own email settings to receive account verification emails.
