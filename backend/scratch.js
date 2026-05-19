require('dotenv').config();
const pool = require('./db');
const bcrypt = require('bcrypt');
(async () => {
  try {
    const hash = await bcrypt.hash('Admin@123', 10);
    await pool.query("INSERT IGNORE INTO users (id, name, email, address, password, role) VALUES (UUID(), 'Super Admin', 'admin@example.com', 'Admin HQ', ?, 'admin')", [hash]);
    console.log('Admin user created');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
