require('dotenv').config();
const bcrypt = require('bcrypt');
const pool = require('./db');

async function seed() {
  try {
    console.log('Starting database seed...');
    
    // Clear existing data
    await pool.query('SET FOREIGN_KEY_CHECKS = 0');
    await pool.query('TRUNCATE TABLE ratings');
    await pool.query('TRUNCATE TABLE stores');
    await pool.query('TRUNCATE TABLE users');
    await pool.query('SET FOREIGN_KEY_CHECKS = 1');

    const defaultPassword = await bcrypt.hash('Password@123', 10);

    // 1. Create Admin
    const [adminResult] = await pool.query(
      'INSERT INTO users (id, name, email, address, password, role) VALUES (UUID(), ?, ?, ?, ?, ?)',
      ['System Admin', 'admin@system.com', 'Admin HQ', defaultPassword, 'admin']
    );

    // 2. Create Store Owners
    const owners = [
      { name: 'Priya Sharma', email: 'priya.s@fresho.in', address: '12 MG Road' },
      { name: 'Rahul Verma', email: 'rahul@techpark.in', address: '45 Hinjewadi Tech Park' },
      { name: 'Ananya Gupta', email: 'ananya@chaiwala.in', address: '89 FC Road' }
    ];

    const ownerIds = [];
    for (let o of owners) {
      await pool.query(
        'INSERT INTO users (id, name, email, address, password, role) VALUES (UUID(), ?, ?, ?, ?, ?)',
        [o.name, o.email, o.address, defaultPassword, 'owner']
      );
      const [rows] = await pool.query('SELECT id FROM users WHERE email=?', [o.email]);
      ownerIds.push(rows[0].id);
    }

    // 3. Create Stores
    const stores = [
      { name: 'Reliance Fresh', email: 'contact@reliancefresh.in', address: '12 MG Road, Pune', owner_id: ownerIds[0] },
      { name: 'Croma Electronics', email: 'support@croma.in', address: '45 Hinjewadi Tech Park, Pune', owner_id: ownerIds[1] },
      { name: 'Chai Point', email: 'hello@chaipoint.in', address: '89 FC Road, Deccan', owner_id: ownerIds[2] },
      { name: 'Natures Basket', email: 'info@naturesbasket.in', address: '100 Koregaon Park', owner_id: ownerIds[0] }
    ];

    const storeIds = [];
    for (let s of stores) {
      await pool.query(
        'INSERT INTO stores (id, name, email, address, owner_id) VALUES (UUID(), ?, ?, ?, ?)',
        [s.name, s.email, s.address, s.owner_id]
      );
      const [rows] = await pool.query('SELECT id FROM stores WHERE email=?', [s.email]);
      storeIds.push(rows[0].id);
    }

    // 4. Create Normal Users
    const users = [
      { name: 'Amit Patel', email: 'amit@user.in', address: '77 Shivaji Nagar' },
      { name: 'Neha Singh', email: 'neha@user.in', address: '22 Baner Road' },
      { name: 'Vikram Desai', email: 'vikram@user.in', address: '33 Viman Nagar' }
    ];

    const userIds = [];
    for (let u of users) {
      await pool.query(
        'INSERT INTO users (id, name, email, address, password, role) VALUES (UUID(), ?, ?, ?, ?, ?)',
        [u.name, u.email, u.address, defaultPassword, 'user']
      );
      const [rows] = await pool.query('SELECT id FROM users WHERE email=?', [u.email]);
      userIds.push(rows[0].id);
    }

    // 5. Create Ratings
    const ratings = [
      { user_id: userIds[0], store_id: storeIds[0], rating: 5 },
      { user_id: userIds[0], store_id: storeIds[1], rating: 4 },
      { user_id: userIds[1], store_id: storeIds[0], rating: 4 },
      { user_id: userIds[1], store_id: storeIds[2], rating: 5 },
      { user_id: userIds[2], store_id: storeIds[3], rating: 3 },
      { user_id: userIds[2], store_id: storeIds[2], rating: 5 },
    ];

    for (let r of ratings) {
      await pool.query(
        'INSERT INTO ratings (id, user_id, store_id, rating) VALUES (UUID(), ?, ?, ?)',
        [r.user_id, r.store_id, r.rating]
      );
    }

    console.log('Seed completed successfully!');
    console.log('--------------------------------------------------');
    console.log('Login Credentials (all passwords are: Password@123)');
    console.log('Admin: admin@system.com');
    console.log('Owner 1: priya.s@fresho.in');
    console.log('Owner 2: rahul@techpark.in');
    console.log('User 1: amit@user.in');
    console.log('User 2: neha@user.in');
    console.log('--------------------------------------------------');
    
  } catch (err) {
    console.error('Seeding failed:', err);
  } finally {
    process.exit(0);
  }
}

seed();
