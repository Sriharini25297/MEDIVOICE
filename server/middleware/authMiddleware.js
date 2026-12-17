const jwt = require('jsonwebtoken');
const auth = (...roles) => (req,res,next) =>{
    const header = req.headers.authorization;
    if(!header || !header.startsWith('Bearer ')){
        return res.status(401).json({message: "Not Logged in"});
    }
    const token = header.split(' ')[1];
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        if(roles.length && !roles.includes(decoded.role)){
            return res.status(403).json({ message: 'Forbidden: you do not have access' });
        }
        req.user = decoded;
        next();
    }catch(err){
        return res.status(401).json({message:"session expired or invalid token"});
    }
}
module.exports = auth;