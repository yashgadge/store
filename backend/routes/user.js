const express=require('express');
const pool=require('../db');
const auth=require('../middleware/auth');
const {body,validationResult}=require('express-validator');
const router=express.Router();
router.get('/stores',auth({requiredRole:'user'}),async(req,res)=>{
  const {search,sortBy='name',order='asc'}=req.query;
  let query='SELECT s.id,s.name,s.address,COALESCE(AVG(r.rating),0) as rating FROM stores s LEFT JOIN ratings r ON s.id=r.store_id';
  const params=[];
  if(search){
    params.push(`%${search}%`);
    params.push(`%${search}%`);
    query+=` WHERE s.name LIKE ? OR s.address LIKE ?`;
  }
  query+=' GROUP BY s.id';
  
  const validSortFields = { name: 's.name', address: 's.address', rating: 'rating' };
  const sortField = validSortFields[sortBy] || 's.name';
  const sortOrder = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
  query += ` ORDER BY ${sortField} ${sortOrder}`;

  try {
    const [rows]=await pool.query(query,params);
    res.json(rows);
  } catch (e) {
    res.status(500).json({msg:'Error fetching stores'});
  }
});
router.get('/my-ratings',auth({requiredRole:'user'}),async(req,res)=>{
  const userId=req.user.id;
  const [rows]=await pool.query('SELECT r.id,r.store_id,r.rating FROM ratings r WHERE r.user_id=?',[userId]);
  res.json(rows);
});
router.post('/rate',[
  auth({requiredRole:'user'}),
  body('storeId').isString(),
  body('rating').isInt({min:1,max:5})
],async(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty())return res.status(400).json({errors:errors.array()});
  const userId=req.user.id;
  const {storeId,rating}=req.body;
  try {
    const [existing]=await pool.query('SELECT id FROM ratings WHERE user_id=? AND store_id=?',[userId,storeId]);
    if(existing.length)return res.status(400).json({msg:'Rating exists'});
    await pool.query('INSERT INTO ratings (user_id,store_id,rating) VALUES (?,?,?)',[userId,storeId,rating]);
    const [newRating] = await pool.query('SELECT * FROM ratings WHERE user_id=? AND store_id=?',[userId,storeId]);
    res.json(newRating[0]);
  } catch(e) {
    console.error(e);
    res.status(500).json({msg:'Database error. You might need to log out and log in again.'});
  }
});
router.put('/rate/:id',[
  auth({requiredRole:'user'}),
  body('rating').isInt({min:1,max:5})
],async(req,res)=>{
  const errors=validationResult(req);
  if(!errors.isEmpty())return res.status(400).json({errors:errors.array()});
  const userId=req.user.id;
  const ratingId=req.params.id;
  const {rating}=req.body;
  try {
    const [existing]=await pool.query('SELECT * FROM ratings WHERE id=? AND user_id=?',[ratingId,userId]);
    if(!existing.length)return res.status(404).json({msg:'Not found'});
    await pool.query('UPDATE ratings SET rating=? WHERE id=?',[rating,ratingId]);
    const [updated]=await pool.query('SELECT * FROM ratings WHERE id=?',[ratingId]);
    res.json(updated[0]);
  } catch(e) {
    console.error(e);
    res.status(500).json({msg:'Database error'});
  }
});
module.exports=router;
