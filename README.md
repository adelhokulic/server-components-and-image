# My Shop – Next.js Product Shop

A small product shop built with the Next.js App Router and Firebase. Products are stored in Cloud Firestore, and you can create, read, update and delete them (CRUD), search them by name and open a page for each product. Pages are protected with Firebase Authentication, so you need an account to see the shop.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-2-7952B3?logo=bootstrap&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-FFCA28?logo=firebase&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)

Built as a project in the ITMentorstva frontend mentorship program. It is one of the projects in my portfolio: [adelhokulic/cv-portfolio](https://github.com/adelhokulic/cv-portfolio).

## Features

**Products in Cloud Firestore (CRUD)**
- **Create** – a form with title, description, price and thumbnail (`/product/register`); the data is checked in the form and again in the API route (`/api/register`), which accepts only `POST` and saves the product with `addDoc`
- **Read** – the home page lists all products (`getDocs`), and the product page shows one product (`getDoc`), with a message for products that don't exist
- **Update** – an edit page with a form filled with the current data (`/product/[id]/edit`), saved with `updateDoc`
- **Delete** – a delete button with a confirmation dialog, removed with `deleteDoc`
- All Firestore calls live in one file, [`src/services/productService.js`](src/services/productService.js)

**Server and client components**
- The home page, the product page and the edit page are async server components that read Firestore on the server
- Only the interactive parts are client components: the search bar, the forms and the delete button
- The home page is rendered on every request (`dynamic = "force-dynamic"`), so new, edited and deleted products show up right away
- All product images use `next/image`, with `cdn.dummyjson.com` allowed in `next.config.mjs`

**Search**
- Search bar only on the home page, the results replace the product list while you type
- Requests go through a Next.js API route (`/api/search?query=...`) that filters the Firestore products by title, ignoring upper and lower case
- Debounce with `setTimeout`, so a request is sent only after the user stops typing
- The previous request is cancelled with `AbortController`, so old results never overwrite new ones
- Loading indicator and a "No product found" message

**Login and registration**
- Registration and login with email and password through Firebase Authentication (`/user/register`, `/user/login`)
- Clear error messages for each Firebase error code (wrong password, email already in use, weak password …)
- The logged-in user is shared through React Context (`AuthProvider` with a `useAuth` hook)
- `AuthGuard` sends logged-out users to the login page and logged-in users away from it
- Header with the user's email and a logout button

**Design**
- Layout and components built with React Bootstrap (`Container`, `Row`, `Col`, `Card`, `Form`, `Navbar`, `Alert`, `Spinner`)
- Same colors, font (Inter) and card style as my portfolio
- Gradient hero with the search, product cards with hover effects and fade-in animations
- Responsive grid with 1, 2 or 3 columns, mobile first
- Dark theme that follows the system setting
- Animations are turned off for users who enable "Reduce motion"

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, server components, API routes) |
| UI | React 19, React Bootstrap 2, Bootstrap 5 |
| Authentication | Firebase Authentication (email and password) |
| Database | Cloud Firestore |

## Getting started

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/adelhokulic/server-components-and-image.git
   cd server-components-and-image
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000), register an account and log in.

To test the product form, use this thumbnail URL:
`https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp`

### Using your own Firebase project

The app is connected to my Firebase project. To use your own:

1. Create a project in the [Firebase console](https://console.firebase.google.com) and add a web app
2. Turn on **Authentication → Email/Password**
3. Create a **Firestore Database** with a `products` collection; each document has the fields `title` (string), `description` (string), `price` (number) and `thumbnail` (string)
4. Replace the config object in [`src/app/firebase.js`](src/app/firebase.js) with the config of your web app

## Project structure

```
src/
├── app/
│   ├── context/authContext.js        logged-in user (AuthProvider, useAuth)
│   ├── product/[id]/page.js          product page with edit and delete
│   ├── product/[id]/edit/page.js     edit product page
│   ├── product/register/page.js      add product form
│   ├── user/login/page.js            login
│   ├── user/register/page.js         registration
│   ├── firebase.js                   Firebase setup (auth and database)
│   ├── layout.js                     fonts, Bootstrap, header and AuthGuard
│   └── page.js                       home page with all products
├── components/                       AuthGuard, DeleteButton, EditProductForm,
│                                     Header, ProductCard, searchBar
├── pages/api/                        API routes: register, search
└── services/productService.js        Firestore CRUD functions
```

## What I learned

- How Cloud Firestore stores data in collections, documents and fields
- The difference between `collection` (a whole collection: `getDocs`, `addDoc`) and `doc` (one document by ID: `getDoc`, `updateDoc`, `deleteDoc`), and checking a missing document with `exists()`
- The difference between server and client components: data is read on the server, and only the parts with `onClick` or state are client components
- Why a page that reads Firestore is static after `next build`, and how `dynamic = "force-dynamic"` fixes it
- Building API routes in Next.js, validating the request and returning the right status codes
- Cancelling outdated requests with `AbortController` and the `useEffect` cleanup function
- Using Firebase Authentication and sharing the user through React Context
