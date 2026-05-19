const express=require('express');
const pool=require('../db');
const auth=require('../middleware/auth');
const router=express.Router();
router.get('/:id',auth({requiredRole:'user'}),async(req,res)=>{
  const storeId=req.params.id;
  try{
    const [storeRes]=await pool.query('SELECT s.id,s.name,s.email,s.address FROM stores s WHERE s.id=?',[storeId]);
    if(!storeRes.length)return res.status(404).json({msg:'Store not found'});
    const [ratingRes]=await pool.query('SELECT COALESCE(AVG(rating),0) as average FROM ratings WHERE store_id=?',[storeId]);
    const store=storeRes[0];
    store.averageRating=parseFloat(ratingRes[0].average);
    res.json(store);
  }catch(e){console.error(e);res.status(500).json({msg:'Server error'});}
});
module.exports=router;
