# My Shop – Next.js Product Shop

A small product shop built with the Next.js App Router. It shows products from the DummyJSON API, lets you search them, open a product page and add a new product. Pages are protected with Firebase Authentication, so you need an account to see the shop.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-2-7952B3?logo=bootstrap&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?logo=firebase&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)

Built as a project in the ITMentorstva frontend mentorship program. It is one of the projects in my portfolio: [adelhokulic/cv-portfolio](https://github.com/adelhokulic/cv-portfolio).

## Features

**Products with server components**
- The home page and the product page are async server components that fetch their data on the server
- The product list is cached and revalidated every hour (`revalidate: 3600`)
- All product images use `next/image`, with `cdn.dummyjson.com` allowed in `next.config.mjs`
- Product page with a gallery, category, rating, description, price, discount and stock (`/product/[id]`)
- A message for products that don't exist

**Search**
- Search bar only on the home page, the results replace the product list while you type
- Requests go through a Next.js API route (`/api/search?query=...`)
- Debounce with `setTimeout`, so a request is sent only after the user stops typing
- The previous request is cancelled with `AbortController`, so old results never overwrite new ones
- Loading indicator and a "No product found" message

**Add a product**
- Form with title, description, price and thumbnail (`/product/register`)
- The data is checked in the form and again in the API route (`/api/register`), which accepts only `POST`
- The new product is shown as a card under the form

**Login and registration**
- Registration and login with email and password through Firebase Authentication (`/user/register`, `/user/login`)
- Clear error messages for each Firebase error code (wrong password, email already in use, weak password …)
- The logged-in user is shared through React Context (`AuthProvider` with a `useAuth` hook)
- `AuthGuard` sends logged-out users to the login page and logged-in users away from it
- Header with the user's email and a logout button

**Design**
- Layout and components built with React Bootstrap (`Container`, `Row`, `Col`, `Card`, `Form`, `Navbar`, `Alert`, `Badge`)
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
| Authentication | Firebase Authentication |
| Data | [DummyJSON](https://dummyjson.com) products API |

## Getting started

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/adelhokulic/server-components-and-image.git
   cd server-components-and-image
   npm install
   ```

2. Create a `.env` file in the project root:

   ```bash
   PRODUCT_API_URL=https://dummyjson.com/
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000), register an account and log in.

To test the product form, use this thumbnail URL:
`https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp`

DummyJSON only simulates adding a product, so the new product is not saved.

## Project structure

```
src/
├── app/
│   ├── context/authContext.js   logged-in user (AuthProvider, useAuth)
│   ├── product/[id]/page.js     product page
│   ├── product/register/page.js add product form
│   ├── user/login/page.js       login
│   ├── user/register/page.js    registration
│   ├── firebase.js              Firebase setup
│   ├── layout.js                fonts, Bootstrap, header and AuthGuard
│   └── page.js                  home page with all products
├── components/                  AuthGuard, Header, ProductCard, searchBar
├── pages/api/                   API routes: register, search
└── services/productService.js   requests to the DummyJSON API
```

## What I learned

- The difference between server and client components, and how to pass server-rendered JSX as `children` to a client component
- Building API routes in Next.js and returning the right status codes
- Cancelling outdated requests with `AbortController` and the `useEffect` cleanup function
- Using Firebase Authentication and sharing the user through React Context
- Using React Bootstrap components inside server components (importing each part separately, for example `react-bootstrap/CardBody`)
