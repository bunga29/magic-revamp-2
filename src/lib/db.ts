
import mysql from 'mysql2/promise';

export const dbConfig = { 
  host: process.env.DB_HOST || 'localhost', 
  user: process.env.DB_USER || 'root', 
  password: process.env.DB_PASSWORD || '', 
  database: process.env.DB_NAME || 'magic_revamp' 
};

// Create a connection pool for better performance
export const pool = mysql.createPool(dbConfig);
