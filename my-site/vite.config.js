import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import axios from "axios";
import { productsUrl } from "./src/api/source.js";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function orders(server) {
  server.middlewares.use("/api/orders", async (req, res) => {
    if (req.method !== "POST") {
      res.writeHead(405).end();
      return;
    }
    try {
      let body = "";
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 4096) {
          res.writeHead(413).end();
          return;
        }
      }
      const { table, cart } = JSON.parse(body);
      const { data: products } = await axios.get(productsUrl, {
        timeout: 12000,
      });
      const menu = new Map(products.map((product) => [product.id, product]));
      const lines = Object.entries(cart).filter(([, qty]) => qty !== 0);
      if (
        !Number.isSafeInteger(table) ||
        table < 1 ||
        !lines.length ||
        lines.some(
          ([id, qty]) =>
            !/^\d+$/.test(id) ||
            !menu.has(id) ||
            !Number.isSafeInteger(qty) ||
            qty < 1,
        )
      ) {
        res.writeHead(400).end();
        return;
      }
      const id = randomUUID();
      const order = {
        id,
        table,
        created: new Date(),
        lines: lines.map(([id, qty]) => ({
          dish: menu.get(id).title,
          price: menu.get(id).price,
          qty,
        })),
      };
      await mkdir(".orders", { recursive: true });
      await writeFile(".orders/" + id + ".json", JSON.stringify(order), {
        flag: "wx",
      });
      res
        .writeHead(201, { "Content-Type": "application/json" })
        .end(JSON.stringify({ id }));
    } catch {
      res.writeHead(500).end();
    }
  });
}
export default defineConfig({
  plugins: [
    react(),
    {
      name: "restaurant-orders",
      configureServer: orders,
      configurePreviewServer: orders,
    },
  ],
  server: {
    fs: {
      deny: [".env", ".env.*", "**/.orders/**", "**/.git/**", "*.{crt,pem}"],
    },
  },
});
