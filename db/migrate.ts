
import fs from 'fs';
import path from 'path';
import mysql from 'mysql2/promise';

// Simple .env parser to avoid checking for dotenv dependency
function loadEnv() {
  const envPath = path.join(process.cwd(), '.env.local');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    content.split('\n').forEach(line => {
      const match = line.match(/^([^=]+)=(.*)$/);
      if (match) {
        const key = match[1].trim();
        const value = match[2].trim().replace(/^['"](.*)['"]$/, '$1'); // remove quotes
        process.env[key] = value;
      }
    });
  }
}

loadEnv();

async function migrate() {
  const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'magic_revamp',
    multipleStatements: true // Allow executing the full SQL file
  };

  console.log(`Connecting to database ${config.database} at ${config.host}...`);

  try {
    // connect without DB first to create it if needed
    const conn = await mysql.createConnection({
        host: config.host,
        user: config.user,
        password: config.password
    });
    
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${config.database}\``);
    await conn.end();

    // Now connect to the DB and run schema
    const db = await mysql.createConnection(config);
    const schemaPath = path.join(process.cwd(), 'db/schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf8');

    console.log('Running db/schema.sql...');
    await db.query(sql);

    console.log('Migration completed successfully!');
    await db.end();
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

migrate();
