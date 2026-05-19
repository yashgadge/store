const jwt=require('jsonwebtoken');
module.exports=({requiredRole})=>{
  return (req,res,next)=>{
    const token=req.header('x-auth-token');
    if(!token)return res.status(401).json({msg:'No token'});
    try{
      const decoded=jwt.verify(token,process.env.JWT_SECRET);
      req.user=decoded;
      if(requiredRole&&decoded.role!==requiredRole)return res.status(403).json({msg:'Forbidden'});
      next();
    }catch{res.status(401).json({msg:'Invalid token'});
    }
  };
};
