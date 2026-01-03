# Ng-Training-Todo-App

Frontend To-Do List Application built using **Angular** as part of the **Frontend Developer (Angular) Assessment**.

This project demonstrates best practices in Angular development including modular architecture, clean code conventions, SLDS-based UI, responsiveness, and unit testing.

---

## 📌 Project Overview

The **Ng-Training-Todo-App** is a frontend-only To-Do List application that allows users to:

- Create new tasks
- View existing tasks
- Edit tasks
- Delete tasks
- Persist data using browser LocalStorage

As no backend was specified in the assessment, task data is stored and managed entirely on the client side using Angular services.

---

## 🛠️ Tech Stack

| Technology | Usage |
|----------|------|
| Angular (v16) | Frontend framework |
| TypeScript | Application logic |
| SLDS (Salesforce Lightning Design System) | UI styling |
| HTML5 / CSS3 | Layout & responsiveness |
| Angular Forms | Template-driven forms |
| LocalStorage | Client-side data persistence |
| Jasmine & Karma | Unit testing |
| GitLab | Version control |

---

## 📁 Project Structure

src/
└── app/
├── core/
│ └── services/
│ ├── task.service.ts
│ └── task.service.spec.ts
│
├── models/
│ └── task.model.ts
│
├── tasks/
│ ├── task-list/
│ │ ├── task-list.component.ts
│ │ ├── task-list.component.html
│ │ ├── task-list.component.css
│ │ └── task-list.component.spec.ts
│ │
│ └── task-form/
│ ├── task-form.component.ts
│ ├── task-form.component.html
│ ├── task-form.component.css
│ └── task-form.component.spec.ts
│
├── app.component.ts
├── app.component.html
└── app.module.ts



---

## ⚙️ Application Features

### ✅ Task Management (CRUD)
- Add new tasks
- Edit existing tasks
- Delete tasks with confirmation
- View task list in tabular format

### ✅ UI / UX
- Salesforce Lightning Design System (SLDS)
- Responsive layout (desktop, tablet, mobile)
- Clean and user-friendly interface
- Empty-state message when no tasks exist

### ✅ Data Persistence
- Tasks are stored in **browser LocalStorage**
- Data persists across page refresh
- No backend dependency

### ✅ Code Quality
- Modular folder structure
- Angular style guide followed
- camelCase naming conventions
- Meaningful variable and file names
- No file exceeds recommended size limits

---

## 🚀 Development Server

Run the following command to start the development server:

```bash
ng serve


Nevigate In this link
http://localhost:4200/
