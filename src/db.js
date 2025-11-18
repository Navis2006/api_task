// src/db.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Opcional: si usas Supabase, puede que necesites configurar SSL
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = pool;