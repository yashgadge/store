require('dotenv').config();
const bcrypt = require('bcrypt');
const pool = require('./db');

async function createAdmin() {
  const email = 'admin@system.com';
  const password = 'Password@123';
  try {
    const hash = await bcrypt.hash(password, 10);
    // Check if exists
    const [rows] = await pool.query('SELECT * FROM users WHERE email=?', [email]);
    if (rows.length > 0) {
      console.log('Admin already exists.');
      process.exit(0);
    }
    await pool.query('INSERT INTO users (name, email, address, password, role) VALUES (?, ?, ?, ?, ?)', 
      ['System Admin', email, 'Admin HQ', hash, 'admin']);
    console.log('Admin created: admin@system.com / Password@123');
  } catch (err) {
    console.error(err);
  } finally {
    process.exit(0);
  }
}

createAdmin();
