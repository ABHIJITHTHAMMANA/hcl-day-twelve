# Employee Management – Protected Routes & Structural Directives (Day 12)

Angular application with static login, role-based route guards, structural directives and Bootstrap styling.
Data is static; no backend is used.

## Login credentials (practice only)
| Email | Password | Role |
|-------|----------|------|
| admin@gmail.com | Admin@123 | ADMIN |
| employee@gmail.com | Employee@123 | EMPLOYEE |

## Routes
| Route | Access | Guards |
|-------|--------|--------|
| `/login` | Public | – |
| `/unauthorized` | Public | – |
| `/admin/dashboard` | Admin only | `authGuard`, `roleGuard('ADMIN')` |
| `/admin/employees` | Admin only | `authGuard`, `roleGuard('ADMIN')` |
| `/employee/dashboard` | Employee only | `authGuard`, `roleGuard('EMPLOYEE')` |

- Not logged in -> redirected to `/login`
- Wrong role -> redirected to `/unauthorized`
- After login: Admin -> `/admin/dashboard`, Employee -> `/employee/dashboard`
- Logout clears `localStorage` and returns to `/login`; protected pages are blocked again (even with the browser Back button)

## Structural directives (CommonModule)
| Directive | Where |
|-----------|-------|
| `*ngIf` | Invalid-login error, Login/Logout buttons, role-based nav links, form validation messages, empty states |
| `*ngFor` | Employee table (6 employees), task table |
| `[ngSwitch]` | Task status badge: Pending / In Progress / Completed |

(The modern `@if`, `@for` and `@switch` syntax can replace these.)

## Folder structure
```
src/app/
├── components/   header, footer
├── pages/        login, admin-dashboard, employee-dashboard, employee-list, unauthorized
├── guards/       auth.guard.ts, role.guard.ts
├── services/     auth.service.ts (localStorage), employee.service.ts (static data)
├── models/       user, employee, task
└── app.routes.ts
```

## Run
```bash
npm install
npm start          # http://localhost:4200
```
Other commands: `npm run build`, `npm test`.

## Note
localStorage-based authentication is for practice only. Real applications must verify users on a server.
