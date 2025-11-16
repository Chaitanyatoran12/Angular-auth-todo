Angular Auth Todo App
A simple Angular application that includes:

✔ Login Page

✔ Signup Page

✔ Todo List Page (only accessible after login)

✔ LocalStorage-based authentication

✔ Add/Delete tasks

✔ Logout button

✔ Fully responsive UI

This project is beginner-friendly and demonstrates basic form handling, reactive forms, routing, and simple authentication logic in Angular.

--> Features
1. Authentication

Signup with Name, Email, Password

Login using stored credentials

Automatic redirect after signup → login

Authentication stored in localStorage

2. Todo Management

Add tasks

Delete tasks

Tasks stored in component state

Clean UI with spacing and proper layout

3. Navigation

Login → Signup → Todo

Logout from Todo page returns you to Login page

Header navigation for all pages

--> Project Structure
src/
 ├── app/
 │    ├── app.component.ts
 │    ├── app.routes.ts
 │    ├── pages/
 │    │     ├── login/
 │    │     ├── signup/
 │    │     └── todo/
 │    └── services/
 │
 ├── main.ts
 └── index.html

Technologies Used

* Angular 17+

* TypeScript

* Reactive Forms

* LocalStorage

* HTML & CSS

--> Installation & Setup
1️. Clone the repository
git clone https://github.com/your-username/angular-auth-todo.git

2️. Navigate into the project
cd angular-auth-todo

3️. Install dependencies
npm install

4️. Run the development server
ng serve -o

--> How It Works
▶ Signup

User enters name, email, password

Data is saved in localStorage as:

{
  "name": "User",
  "email": "user@gmail.com",
  "password": "12345"
}


Redirects to Login page

▶ Login

Reads saved user from localStorage

Validates email + password

On success → navigate to /todo

On failure → shows error message

▶ Todo Page

Add tasks using a form

Delete tasks using button

Tasks displayed in a styled list

Logout button clears session and returns to login
