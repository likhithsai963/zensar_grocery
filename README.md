## Zen Grocery – Microservices + React TypeScript SPA

This project implements **Zen Grocery**, a responsive online grocery shopping SPA using:

- **Frontend**: React 18 + TypeScript, Vite, Bootstrap, React-Bootstrap, Context API.
- **Backend**: Node.js + Express microservices (Product and Cart) with MongoDB via Mongoose.
- **API Gateway**: Express + `http-proxy-middleware` as the single entry point.

### Project Structure

- `api-gateway/` – API gateway on port **5000**, proxies `/api/products` and `/api/cart`.
- `product-service/` – Product microservice on port **5001**, exposes `GET /api/products`.
- `cart-service/` – Cart microservice on port **5002**, exposes `GET/POST/DELETE /api/cart`.
- `frontend/` – React + TypeScript SPA.

### Environment Variables

Create a `.env` file in **both** `product-service/` and `cart-service/` with:

```env
PORT=5001              # or 5002 for cart-service
DB_CONNECTION_SECRET="mongodb+srv://<user>:<password>@<cluster>/<database>"
```

For the **frontend**, create `frontend/.env`:

```env
VITE_API_BASE="http://localhost:5000"
```

### Running Services

From each folder (`api-gateway`, `product-service`, `cart-service`, `frontend`):

1. Install dependencies:
   - `npm install`
2. Start the service:
   - Backend services & gateway: `npm run dev` (or `npm start` depending on script)
   - Frontend: `npm run dev`

Access the app at the URL printed by Vite (default `http://localhost:5173`).

