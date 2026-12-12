# Mini Shop 🛒

A small e-commerce app built with **React, React Router and Redux Toolkit** while learning these tools. Users can browse products, view details, manage a cart and place an order.

**Live demo:** [add link after deploying, optional]

## Features

- Hero home page with a "Shop now" button
- Product list shown as cards
- Dynamic product details page (`/products/:id`) with a "Product not found" fallback
- Add to cart from the list and details pages, with a live cart count in the navbar
- Cart page: increase/decrease quantity, remove item, clear cart, totals
- Checkout flow that passes the order id to a confirmation page
- 404 page for unknown URLs

## Tech Stack

- React (Vite)
- React Router (dynamic routing, `useParams`, `useNavigate`, `useLocation`)
- Redux Toolkit and React-Redux (`configureStore`, `createSlice`, `useSelector`, `useDispatch`)
- Inline CSS styling

## Routes

| Route | Page |
|---|---|
| `/` | Home (hero) |
| `/products` | Product list |
| `/products/:id` | Product details |
| `/cart` | Cart |
| `/success` | Order confirmation |
| `*` | Not found (404) |

## Redux Structure

- **store**: `app/store.js`
- **cartSlice**: items, `addItem`, `removeItem`, `increaseQuantity`, `decreaseQuantity`, `clearCart`
- **productsSlice**: product data
- **Selectors**: `selectCartItems`, `selectCartCount`, `selectCartTotal`, `selectAllProducts`

## Folder Structure

```
src/
  app/            Productstore.js
  features/       cart and products slices
  pages/          Home, ProductList, ProductDetails, ProductCard, Cart, Success, NotFound
  data/           products.js
  main.jsx
  App.jsx
```

## Getting Started

```bash
# clone the repo
git clone [your-repo-url]
cd [your-project-folder]

# install dependencies
npm install

# start the dev server
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## What I Learned

- Dynamic routes and reading URL params with `useParams`
- Navigating with code using `useNavigate` (`replace`, `state`, `navigate(-1)`)
- Global state with Redux Toolkit: store, slice, reducer, action, dispatch, selector
- Passing data between pages and handling edge cases (empty cart, bad id, direct URL access)

## Future Improvements

- Category filter with `useSearchParams`
- Persist the cart in `localStorage`
- Fetch products from an API with `createAsyncThunk`

## Screenshots

![Home page](screenshots/home.png)

## Note

Built as a learning project with AI assistance. [Add one line in your own words about which parts you rebuilt or extended yourself.]