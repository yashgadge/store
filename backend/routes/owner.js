const express=require('express');
const pool=require('../db');
const auth=require('../middleware/auth');
const {body,validationResult}=require('express-validator');
const router=express.Router();
router.get('/dashboard',auth({requiredRole:'owner'}),async(req,res)=>{
  const ownerId=req.user.id;
  try{
    const [storeRes]=await pool.query('SELECT id FROM stores WHERE owner_id=?', [ownerId]);
    if(storeRes.length===0) {
      return res.json({ storeId: null, averageRating: 0, ratings: [], msg: 'No store assigned yet' });
    }
    const storeId=storeRes[0].id;
    const [ratingsRes]=await pool.query('SELECT r.id,r.user_id,u.name,u.email,r.rating FROM ratings r JOIN users u ON r.user_id=u.id WHERE r.store_id=?', [storeId]);
    const [avgRes]=await pool.query('SELECT COALESCE(AVG(rating),0) as average FROM ratings WHERE store_id=?', [storeId]);
    res.json({storeId,averageRating:parseFloat(avgRes[0].average),ratings:ratingsRes});
  }catch(e){console.error(e);res.status(500).json({msg:'Server error'});}
});
router.post('/update-password',[
  auth({requiredRole:'owner'}),
  body('oldPassword').exists(),
  body('newPassword').matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/)
],async(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty())return res.status(400).json({errors:errors.array()});
  const {oldPassword,newPassword}=req.body;
  const token=req.header('x-auth-token');
  try{const decoded=require('jsonwebtoken').verify(token,process.env.JWT_SECRET);
    const [rows]=await pool.query('SELECT password FROM users WHERE id=?',[decoded.id]);
    const match=await require('bcrypt').compare(oldPassword,rows[0].password);
    if(!match)return res.status(400).json({msg:'Old password incorrect'});
    const hash=await require('bcrypt').hash(newPassword,10);
    await pool.query('UPDATE users SET password=? WHERE id=?',[hash,decoded.id]);
    res.json({msg:'Password updated'});
  }catch(e){console.error(e);res.status(500).json({msg:'Server error'});}
});
module.exports=router;
