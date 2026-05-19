const express=require('express');
const pool=require('../db');
const auth=require('../middleware/auth');
const router=express.Router();
router.get('/dashboard',auth({requiredRole:'admin'}),async(req,res)=>{
  try{
    const [usersRes]=await pool.query('SELECT COUNT(*) as count FROM users');
    const [storesRes]=await pool.query('SELECT COUNT(*) as count FROM stores');
    const [ratingsRes]=await pool.query('SELECT COUNT(*) as count FROM ratings');
    res.json({users:parseInt(usersRes[0].count),stores:parseInt(storesRes[0].count),ratings:parseInt(ratingsRes[0].count)});
  }catch(e){console.error(e);res.status(500).json({msg:'Server error'});}
});
const {body,validationResult}=require('express-validator');

router.post('/add-user',auth({requiredRole:'admin'}),[
  body('name').isLength({min:1,max:60}),
  body('email').isEmail(),
  body('address').isLength({max:400}),
  body('password').matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/)
],async(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty())return res.status(400).json({errors:errors.array()});
  const {name,email,address,password,role}=req.body;
  try{
    const hash=await require('bcrypt').hash(password,10);
    await pool.query('INSERT INTO users (name,email,address,password,role) VALUES (?,?,?,?,?)',[name,email,address,hash,role]);
    const [newUser]=await pool.query('SELECT id,name,email,address,role FROM users WHERE email=?',[email]);
    res.json(newUser[0]);
  }catch(e){console.error(e);res.status(500).json({msg:'Server error'});}
});
router.post('/add-store',[
  auth({requiredRole:'admin'}),
  body('name').isLength({min:2,max:100}),
  body('email').isEmail(),
  body('address').isLength({max:400}),
  body('ownerId').isString()
],async(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty())return res.status(400).json({errors:errors.array()});
  const {name,email,address,ownerId}=req.body;
  try{
    await pool.query('INSERT INTO stores (name,email,address,owner_id) VALUES (?,?,?,?)',[name,email,address,ownerId]);
    const [newStore]=await pool.query('SELECT * FROM stores WHERE email=?',[email]);
    res.json(newStore[0]);
  }catch(e){console.error(e);res.status(500).json({msg:'Server error'});}
});
router.get('/users',auth({requiredRole:'admin'}),async(req,res)=>{
  const {search,role,sortBy='name',order='asc'}=req.query;
  let query='SELECT id,name,email,address,role FROM users';
  const params=[];
  if(search||role){
    const conditions=[];
    if(search){
      params.push(`%${search}%`);
      params.push(`%${search}%`);
      params.push(`%${search}%`);
      conditions.push(`(name LIKE ? OR email LIKE ? OR address LIKE ?)`);
    }
    if(role){
      params.push(role);
      conditions.push(`role=?`);
    }
    query+=` WHERE ${conditions.join(' AND ')}`;
  }
  
  const validSortFields = { name: 'name', email: 'email', address: 'address', role: 'role' };
  const sortField = validSortFields[sortBy] || 'name';
  const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
  query += ` ORDER BY ${sortField} ${sortOrder}`;

  try {
    const [rows]=await pool.query(query,params);
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({msg:'Error fetching users'});
  }
});
router.get('/stores',auth({requiredRole:'admin'}),async(req,res)=>{
  const {search,sortBy='name',order='asc'}=req.query;
  let query='SELECT s.id,s.name,s.email,s.address,COALESCE(AVG(r.rating),0) as rating FROM stores s LEFT JOIN ratings r ON s.id=r.store_id';
  const params=[];
  if(search){
    params.push(`%${search}%`);
    params.push(`%${search}%`);
    query+=` WHERE s.name LIKE ? OR s.address LIKE ?`;
  }
  query+=' GROUP BY s.id';
  
  const validSortFields = { name: 's.name', email: 's.email', address: 's.address', rating: 'rating' };
  const sortField = validSortFields[sortBy] || 's.name';
  const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
  query += ` ORDER BY ${sortField} ${sortOrder}`;

  try {
    const [rows]=await pool.query(query,params);
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({msg:'Error fetching stores'});
  }
});
module.exports=router;
