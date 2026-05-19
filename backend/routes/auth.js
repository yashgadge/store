const pool=require('../db');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const {body,validationResult}=require('express-validator');
const router=require('express').Router();
router.post('/register',[
  body('name').isLength({min:1,max:60}),
  body('email').isEmail(),
  body('address').isLength({max:400}),
  body('password').matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/)
],async(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty())return res.status(400).json({errors:errors.array()});
  const {name,email,address,password,role}=req.body;
  try{
    const [rows]=await pool.query('SELECT id FROM users WHERE email=?',[email]);
    if(rows.length)return res.status(400).json({msg:'User exists'});
    const hash=await bcrypt.hash(password,10);
    const userRole = ['admin', 'owner', 'user'].includes(role) ? role : 'user';
    await pool.query('INSERT INTO users (name,email,address,password,role) VALUES (?,?,?,?,?)',[name,email,address,hash,userRole]);
    const [newUsers]=await pool.query('SELECT id,name,email,address,role FROM users WHERE email=?',[email]);
    const token=jwt.sign({id:newUsers[0].id,role:newUsers[0].role},process.env.JWT_SECRET,{expiresIn:'1h'});
    res.json({token,user:newUsers[0]});
  }catch(err){console.error(err);res.status(500).json({msg:'Server error'});}
});
router.post('/login',[
  body('email').isEmail(),
  body('password').exists()
],async(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty())return res.status(400).json({errors:errors.array()});
  const {email,password}=req.body;
  try{
    const [rows]=await pool.query('SELECT * FROM users WHERE email=?',[email]);
    if(!rows.length)return res.status(400).json({msg:'Invalid credentials'});
    const user=rows[0];
    const match=await bcrypt.compare(password,user.password);
    if(!match)return res.status(400).json({msg:'Invalid credentials'});
    const token=jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET,{expiresIn:'1h'});
    res.json({token,user:{id:user.id,name:user.name,email:user.email,address:user.address,role:user.role}});
  }catch(err){console.error(err);res.status(500).json({msg:'Server error'});}
});
router.post('/update-password',[
  body('oldPassword').exists(),
  body('newPassword').matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/)
],async(req,res)=>{
  const token=req.header('x-auth-token');
  if(!token)return res.status(401).json({msg:'No token'});
  try{const decoded=jwt.verify(token,process.env.JWT_SECRET);
    const {oldPassword,newPassword}=req.body;
    const [rows]=await pool.query('SELECT password FROM users WHERE id=?',[decoded.id]);
    const match=await bcrypt.compare(oldPassword,rows[0].password);
    if(!match)return res.status(400).json({msg:'Old password incorrect'});
    const hash=await bcrypt.hash(newPassword,10);
    await pool.query('UPDATE users SET password=? WHERE id=?',[hash,decoded.id]);
    res.json({msg:'Password updated'});
  }catch(err){console.error(err);res.status(500).json({msg:'Server error'});}
});
module.exports=router;
