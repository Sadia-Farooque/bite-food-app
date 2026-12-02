# 🍔 Bite – Food Ordering Web App

A full-stack food ordering app built for the Web Engineering final lab.

**Live:** https://bite-food-app.vercel.app

## Features
- User **sign up / login / logout** (Supabase Auth)
- **Menu** loaded from the database, with live search and category filters
- **Cart:** add items, update quantity, remove items (stored per user in the DB)
- **Checkout API** (`/api/checkout`): validates stock, saves the order + order items, reduces inventory, clears the cart
- **My Orders:** order history with items and totals
- **Admin dashboard:** create, edit and delete products, and update stock
- **Interactive 3D hero** (React Three Fiber) and Framer Motion animations
- Responsive dark UI with Tailwind CSS

## Tech Stack
Next.js (App Router) · React · Supabase (PostgreSQL + Auth + Row Level Security) · Tailwind CSS · React Three Fiber · Framer Motion · Vercel

## CRUD Mapping
| Operation | Where |
|---|---|
| Create | Place order, add to cart, add product (admin) |
| Read | Menu, cart, order history |
| Update | Cart quantity, product edit, stock/inventory |
| Delete | Remove cart item, delete product |

## Database
Schema is in [`db/schema.sql`](db/schema.sql): tables `products`, `cart_items`, `orders`, `order_items`, with Row Level Security so users only see their own cart and orders.

## Run locally
1. `npm install`
2. Create `.env.local`:
3.  Run `db/schema.sql` in the Supabase SQL editor
4. `npm run dev`

---
Built by **SADIA FATIMA**
