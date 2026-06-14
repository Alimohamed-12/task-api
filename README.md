# Product Store SPA

A simple and responsive Single-Page Application (SPA) built with React and Vite. The application fetches products from the Fake Store API, displays them in a grid layout, and allows users to search and filter products by category.

## Features

* Fetch products from Fake Store API
* Search products by title
* Filter products by category
* Loading and error handling
* Responsive UI with Tailwind CSS
* Optimized filtering using `useMemo`
* Reusable React components

## Installation & Setup

1. Clone the repository

```bash
git clone <your-repo-url>
cd social-app--main
```

2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

4. Open:

```text
http://localhost:5173
```

## Technologies Used

* React.js
* Vite
* JavaScript (ES6+)
* Tailwind CSS
* React Icons
* Fetch API
* React Hooks (`useState`, `useEffect`, `useMemo`)

## Challenges Faced

### 1. Handling asynchronous data fetching

Initially, I tried to access `res.json().data` directly, which returned a Promise instead of the actual data.

**Solution:** I used:

```js
fetch(url)
  .then((res) => res.json())
  .then((data) => setData(data));
```

### 2. Managing Loading and Error States

I updated the loading state in both success and error cases to ensure the UI reflects the current request status.

### 3. Optimization

I used `useMemo` to memoize filtered products and `React.memo` to prevent unnecessary re-renders of product cards.

## API Used

https://fakestoreapi.com/products
