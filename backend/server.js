const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const stripe = require("stripe");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
// Set your client origin (update CLIENT_URL env var to match your frontend origin, e.g. http://localhost:3000)
const allowedOrigins = [process.env.CLIENT_URL || "http://localhost:3000"];

// Use a dynamic origin check when credentials are enabled (cannot use wildcard '*')
const corsOptions = {
  origin: function (origin, callback) {
    // allow non-browser requests like Postman or server-to-server (no origin)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("CORS policy: Origin not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "userId",
    "userid",
    "x-user-id",
  ], // <-- Add these
  preflightContinue: false,
  optionsSuccessStatus: 204,
};

// Use CORS middleware
app.use(cors(corsOptions));

// Additional lightweight header middleware to ensure preflight gets correct headers when needed
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.indexOf(origin) !== -1) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Methods", corsOptions.methods.join(","));
  res.setHeader(
    "Access-Control-Allow-Headers",
    corsOptions.allowedHeaders.join(","),
  );
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// Handle CORS preflight requests
app.options("*", cors(corsOptions));

app.use(bodyParser.json());

// Database setup
const productDbPath = path.join(__dirname, "products.db");
const productDb = new sqlite3.Database(productDbPath, (err) => {
  if (err) {
    console.error("Product DB connection error:", err);
  } else {
    console.log("Connected to products SQLite database");
    initializeProductDatabase();
  }
});

function initializeProductDatabase() {
  const { products } = require("./src/data/data");

  productDb.serialize(() => {
    // productDb.run(`DROP TABLE IF EXISTS products`);
    productDb.run(`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT,
        color TEXT,
        price REAL NOT NULL,
        discountPercent INTEGER DEFAULT 0,
        image TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const insertStmt = productDb.prepare(`
      INSERT OR IGNORE INTO products
      (id, name, category, color, price, discountPercent, image)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    products.forEach((p) => {
      insertStmt.run(
        p.id,
        p.name,
        p.category,
        p.color,
        p.price,
        p.discountPercent,
        p.image,
      );
    });

    // productDb.run(`DROP TABLE IF EXISTS cart`);

    // Create cart table for user-specific cart entries
    productDb.run(`
      CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId TEXT NOT NULL,
      productId TEXT NOT NULL,
      selectedQuantity INTEGER NOT NULL DEFAULT 1,
      price REAL NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE ON UPDATE CASCADE,
      UNIQUE(userId, productId)
      )`);

    // Trigger to auto-delete rows inserted with selectedQuantity = 0
    productDb.run(`
      CREATE TRIGGER IF NOT EXISTS cart_delete_zero_after_insert
      AFTER INSERT ON cart
      WHEN NEW.selectedQuantity = 0
      BEGIN
      DELETE FROM cart WHERE id = NEW.id;
      END;
    `);

    // Trigger to auto-delete rows updated to selectedQuantity = 0
    productDb.run(`
      CREATE TRIGGER IF NOT EXISTS cart_delete_zero_after_update
      AFTER UPDATE ON cart
      WHEN NEW.selectedQuantity = 0
      BEGIN
      DELETE FROM cart WHERE id = NEW.id;
      END;
    `);

    // productDb.run(`DROP TABLE IF EXISTS orders`);

    // Create orders table
    productDb.run(`
      CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderId TEXT NOT NULL,
      userId TEXT NOT NULL,
      productId TEXT NOT NULL,
      totalAmount REAL NOT NULL,
      status TEXT NOT NULL,
      paymentStatus TEXT DEFAULT 'pending',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE ON UPDATE CASCADE
      )`);

    insertStmt.finalize((err) => {
      if (err) {
        console.error("Error finalizing product inserts:", err);
      } else {
        console.log("Initial product data inserted (or already present).");
      }
      // Optionally keep the connection open for product queries; close if not needed:
      // productDb.close();
    });
  });
}

const fetchCartItemsFromDb = (userId) => {
  return new Promise((resolve, reject) => {
    if (!userId) return resolve([]);
    productDb.all(
      `
      SELECT 
        c.productId as id, 
        c.selectedQuantity, 
        c.price, 
        p.discountPercent
      FROM cart c
      JOIN products p ON c.productId = p.id
      WHERE c.userId = ? AND c.selectedQuantity > 0
      `,
      [userId],
      (err, rows) => {
        if (err) return reject(err);
        resolve(rows || []);
      },
    );
  });
};

const placeOrderRecordInDb = (order) => {
  return new Promise((resolve, reject) => {
    productDb.run(
      `
      INSERT INTO orders (orderId, userId, productId, totalAmount, status, paymentStatus, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        order.orderId,
        order.userId,
        order.productId,
        order.totalAmount,
        order.status,
        order.paymentStatus || "pending",
        new Date().toISOString(),
      ],
      function (err) {
        if (err) return reject(err);
        resolve();
      },
    );
  });
};

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    service: "Feature Flag API",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Feature Flag API running on port ${PORT}`);
});

// Graceful shutdown
process.on("SIGINT", () => {
  productDb.close(() => {
    console.log("Database connection closed");
    process.exit(0);
  });
});

// Get products
app.get("/api/products", (req, res) => {
  const userId =
    req.headers["x-user-id"] ||
    req.headers["userid"] ||
    req.headers["userId"] ||
    req.query.userId;

  // Pagination parameters
  const page =
    parseInt(req.query.page, 10) > 0 ? parseInt(req.query.page, 10) : 1;
  const pageSize =
    parseInt(req.query.pageSize, 10) > 0
      ? parseInt(req.query.pageSize, 10)
      : 10;
  const offset = (page - 1) * pageSize;

  // Search/filter parameters
  const { q, category, color, minPrice, maxPrice, discounted } = req.query;
  let whereClause = "WHERE 1=1";
  const whereParams = [];

  if (q) {
    whereClause +=
      " AND (LOWER(p.name) LIKE ? OR LOWER(p.category) LIKE ? OR LOWER(p.color) LIKE ?)";
    const searchTerm = `%${q.toLowerCase()}%`;
    whereParams.push(searchTerm, searchTerm, searchTerm);
  }
  if (category) {
    whereClause += " AND LOWER(p.category) = ?";
    whereParams.push(category.toLowerCase());
  }
  if (color) {
    whereClause += " AND LOWER(p.color) = ?";
    whereParams.push(color.toLowerCase());
  }
  if (minPrice !== undefined && minPrice !== "") {
    whereClause += " AND p.price >= ?";
    whereParams.push(Number(minPrice));
  }
  if (maxPrice !== undefined && maxPrice !== "") {
    whereClause += " AND p.price <= ?";
    whereParams.push(Number(maxPrice));
  }
  if (discounted) {
    whereClause += " AND p.discountPercent > 0";
  }

  // Count total products for pagination metadata (with filters)
  const countQuery = `SELECT COUNT(*) as count FROM products p ${whereClause}`;
  productDb.get(countQuery, whereParams, (countErr, countRow) => {
    if (countErr) {
      console.error("Error counting products:", countErr);
      return res
        .status(500)
        .json({ error: "Internal Server Error: " + JSON.stringify(countErr) });
    }
    const total = countRow.count;

    let query, params;
    if (userId) {
      query = `
        SELECT 
          p.*, 
          COALESCE(c.selectedQuantity, 0) AS selectedQuantity
        FROM products p
        LEFT JOIN cart c 
          ON p.id = c.productId AND c.userId = ?
        ${whereClause}
        LIMIT ? OFFSET ?
      `;
      params = [userId, ...whereParams, pageSize, offset];
    } else {
      query = `
        SELECT 
          p.*, 
          0 AS selectedQuantity
        FROM products p
        ${whereClause}
        LIMIT ? OFFSET ?
      `;
      params = [...whereParams, pageSize, offset];
    }

    productDb.all(query, params, (err, rows) => {
      if (err) {
        console.error("Error loading products:", err);
        return res
          .status(500)
          .json({ error: "Internal Server Error: " + JSON.stringify(err) });
      }
      res.json({
        products: rows,
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
        abc: req.query.searchParam
      });
    });
  });
});

// Get product by ID
app.get("/api/products/:id", (req, res) => {
  const productId = req.params.id;
  const userId =
    req.headers["x-user-id"] ||
    req.headers["userid"] ||
    req.headers["userId"] ||
    req.query.userId;

  let query, params;
  if (userId) {
    query = `
      SELECT 
        p.*, 
        COALESCE(c.selectedQuantity, 0) AS selectedQuantity
      FROM products p
      LEFT JOIN cart c 
        ON p.id = c.productId AND c.userId = ?
      WHERE p.id = ?
      LIMIT 1
    `;
    params = [userId, productId];
  } else {
    query = `
      SELECT 
        p.*, 
        0 AS selectedQuantity
      FROM products p
      WHERE p.id = ?
      LIMIT 1
    `;
    params = [productId];
  }

  productDb.get(query, params, (err, row) => {
    if (err) {
      console.error("Error fetching product:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    if (!row) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(row);
  });
});

// Add to cart API (uses cart table)
app.post("/api/cart/add", (req, res) => {
  const { userId, productId, quantity } = req.body;
  if (!userId || !productId || typeof quantity !== "number") {
    return res
      .status(400)
      .json({ error: "userId, productId, and quantity are required" });
  }
  productDb.get(
    "SELECT * FROM products WHERE id = ?",
    [productId],
    (err, product) => {
      if (err) {
        console.error("Error fetching product for cart:", err);
        return res.status(500).json({ error: "Internal Server Error" });
      }
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      if (quantity > 0) {
        // Upsert into cart table
        productDb.run(
          `
          INSERT INTO cart (userId, productId, selectedQuantity, price)
          VALUES (?, ?, ?, ?)
          ON CONFLICT(userId, productId) DO UPDATE SET selectedQuantity = excluded.selectedQuantity
          `,
          [userId, productId, quantity, product.price],
          function (updateErr) {
            if (updateErr) {
              console.error("Error updating cart quantity:", updateErr);
              return res.status(500).json({ error: "Internal Server Error" });
            }
            res.json({ message: "Product added to cart", productId, quantity });
          },
        );
      } else {
        productDb.run(
          `
          DELETE FROM cart WHERE userId = ? AND productId = ?`,
          [userId, productId],
          function (updateErr) {
            if (updateErr) {
              console.error("Error updating cart quantity:", updateErr);
              return res.status(500).json({ error: "Internal Server Error" });
            }
            res.json({ message: "Product added to cart", productId, quantity });
          },
        );
      }
    },
  );
});

// Add multiple items to cart (uses cart table)
app.post("/api/cart/add-multiple", (req, res) => {
  const { userId, items } = req.body;
  if (!userId || !Array.isArray(items)) {
    return res
      .status(400)
      .json({ error: "userId and items array are required" });
  }
  const updatePromises = items.map((item) => {
    return new Promise((resolve, reject) => {
      productDb.get(
        "SELECT * FROM products WHERE id = ?",
        [item.productId],
        (err, product) => {
          if (err || !product)
            return reject(err || new Error("Product not found"));
          productDb.run(
            `
            INSERT INTO cart (userId, productId, selectedQuantity, price)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(userId, productId) DO UPDATE SET selectedQuantity = excluded.selectedQuantity
            `,
            [userId, item.productId, item.quantity, product.price],
            function (err2) {
              if (err2) return reject(err2);
              resolve();
            },
          );
        },
      );
    });
  });
  Promise.all(updatePromises)
    .then(() => {
      res.json({ message: "Products added to cart" });
    })
    .catch((err) => {
      console.error("Error updating multiple cart items:", err);
      res
        .status(500)
        .json({ error: "Internal Server Error " + JSON.stringify(err) });
    });
});

// Get cart items (uses cart table)
app.get("/api/cart", (req, res) => {
  const userId =
    req.headers["x-user-id"] ||
    req.headers["userid"] ||
    req.headers["userId"] ||
    req.query.userId;
  if (!userId) {
    return res.status(400).json({ error: "userId is required" });
  }
  productDb.all(
    `
    SELECT c.selectedQuantity, p.*
    FROM cart c
    JOIN products p ON c.productId = p.id
    WHERE c.userId = ?
    `,
    [userId],
    (err, rows) => {
      if (err) {
        console.error("Error fetching cart items:", err);
        return res.status(500).json({ error: "Internal Server Error" });
      }
      const { totalQuantity, totalPrice } = rows.reduce(
        (acc, item) => {
          const qty = Number(item.selectedQuantity) ?? 0;
          const price = Number(item.price) ?? 0;
          const discount = Number(item.discountPercent) ?? 0;
          acc.totalQuantity += qty;
          acc.totalPrice += qty * price * (1 - discount / 100);
          return acc;
        },
        { totalQuantity: 0, totalPrice: 0 },
      );
      res.json({ items: rows, totalQuantity, totalPrice });
    },
  );
});

// Clear cart (uses cart table)
app.post("/api/cart/clear", (req, res) => {
  const userId =
    req.body.userId || req.query.userId || req.headers["x-user-id"];
  if (!userId) {
    return res.status(400).json({ error: "userId is required" });
  }
  productDb.run("DELETE FROM cart WHERE userId = ?", [userId], function (err) {
    if (err) {
      console.error("Error clearing cart:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    res.json({ message: "Cart cleared" });
  });
});

// Stripe payment intent api
app.post("/api/payments/create-intent", async (req, res) => {
  try {
    const {userId} = req.body;
    if (!userId) return res.status(400).json({ error: "userId is required" });

    const stripeKey =
      process.env.STRIPE_SECRET_KEY ||
      process.env.STRIPE_KEY ||
      process.env.STRIPE_SECRET;
    const currency = process.env.PAYMENT_CURRENCY || "usd";

    if (!stripeKey) {
      console.error(
        "Stripe secret key not configured. Set STRIPE_SECRET_KEY env var.",
      );
      return res
        .status(500)
        .json({ error: "Stripe secret key not configured" });
    }
    const stripeClient = stripe(stripeKey);

    const items =
      req.body.items && Array.isArray(req.body.items)
        ? req.body.items
        : await fetchCartItemsFromDb(userId);

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(401).json({ error: "No items in cart" });
    }

    const totalCartValue = Math.round(
      items.reduce((total, item) => {
        return (
          total +
          item.price *
            item.selectedQuantity *
            (1 - (item.discountPercent || 0) / 100)
        );
      }, 0),
    );

    if (totalCartValue <= 0) {
      return res.status(402).json({
        error: "Cart total must be greater than zero",
      });
    }

    const paymentIntent = await stripeClient.paymentIntents.create({
      amount: totalCartValue,
      currency,
      // automatic_payment_methods: { enabled: true },
      payment_method_types: [
        "card",
        "us_bank_account",
        "amazon_pay",
        "afterpay_clearpay",
        "alipay",
        "wechat_pay",
      ],
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      amount: totalCartValue,
      currency,
    });
  } catch (err) {
    console.error("Error creating payment intent:", err);
    res.status(500).json({ error: err?.message || "Internal Server Error" });
  }
});

app.post(
  "/api/payments/webhook",
  express.raw({ type: "application/json" }),
  (req, res) => {
    const stripeKey =
      process.env.STRIPE_SECRET_KEY ||
      process.env.STRIPE_KEY ||
      process.env.STRIPE_SECRET;
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!stripeKey || !endpointSecret) {
      console.error("Stripe secret or webhook secret not configured.");
      return res.status(500).json({ error: "Stripe webhook not configured" });
    }

    const stripeClient = stripe(stripeKey);
    const sig = req.headers["stripe-signature"];

    let event;
    try {
      event = stripeClient.webhooks.constructEvent(
        req.body,
        sig,
        endpointSecret,
      );
    } catch (err) {
      console.error("Webhook signature verification failed:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case "payment_intent.succeeded": {
        // Payment successful
        console.log("PaymentIntent was successful:", event.data.object.id);
        // Clear the cart (set selectedQuantity = 0 for all products)
        // Instead of updating products table, clear the user's cart in the cart table
        // (Assuming you have userId from the payment metadata, otherwise clear all carts)
        productDb.run(
          "DELETE FROM cart", // or "DELETE FROM cart WHERE userId = ?" if you have userId
          function (err) {
            if (err) {
              console.error("Error clearing cart after payment:", err);
            } else {
              console.log("Cart cleared after successful payment.");
            }
          },
        );
        break;
      }
      case "payment_intent.payment_failed":
        // Payment failed
        console.log("PaymentIntent failed:", event.data.object.id);
        break;
      // Add more event types as needed
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  },
);

// API to create order records
app.post("/api/orders/create", async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const items = await fetchCartItemsFromDb(userId);
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "No items in cart to create order"+userId });
    }
    // Generate a unique orderId
    const orderId = `order_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    // Insert each item as an order record
    const orderPromises = items.map((item) =>
      placeOrderRecordInDb({
        orderId,
        userId,
        productId: item.id, // Use item.id instead of item.productId
        totalAmount:
          item.price *
          item.selectedQuantity *
          (1 - (item.discountPercent || 0) / 100),
        status: "pending",
        paymentStatus: "pending",
      })
    );
    await Promise.all(orderPromises);

    res.json({ message: "Order created", orderId });
  } catch (err) {
    console.error("Error creating order:", err);
    res.status(500).json({ error: "Internal Server Error"+JSON.stringify(err) });
  }
});

// API to update payment status for an order
app.post("/api/orders/update-payment-status", (req, res) => {
  const { orderId, paymentStatus, userId } = req.body;

  if (!orderId || !paymentStatus || !userId) {
    return res
      .status(400)
      .json({ error: "orderId, paymentStatus, and userId are required" });
  }

  productDb.get(
    `SELECT * FROM orders WHERE orderId = ? AND userId = ?`,
    [orderId, userId],
    function (err, row) {
      if (err) {
        console.error("Error fetching order:", err);
        return res.status(500).json({ error: "Internal Server Error" });
      }
      if (!row || row.length === 0) {
        return res.status(404).json({ error: "Order not found" });
      }
    },
  );

  productDb.run(
    `
    UPDATE orders
    SET paymentStatus = ?
    WHERE orderId = ?
    AND paymentStatus != 'paid'
    AND userId = ?
    `,
    [paymentStatus, orderId, userId],
    function (err) {
      if (err) {
        console.error("Error updating payment status:", err);
        return res.status(500).json({ error: "Internal Server Error" });
      }

      if (this.changes === 0) {
        return res
            .status(405)
            .json({ error: "Order already updated" });
      }

      productDb.run(
        "DELETE FROM cart WHERE userId = ?",
        [userId],
        function (err2) {
          if (err2) {
            console.error("Error clearing cart after payment:", err2);
          } else {
            console.log("Cart cleared after payment status update.");
          }
        },
      );

      res.json({ message: "Payment status updated", orderId, paymentStatus });
    },
  );
});
