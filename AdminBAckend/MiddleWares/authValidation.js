const Joi =require('joi');

const signupValidation=(req,res,next)=>{
    const schema=Joi.object({
        name:Joi.string().min(3).max(30).optional(),
        username:Joi.string().min(3).max(30).optional(),
        email:Joi.string().email().required(),
        password:Joi.string().min(6).required().max(100)
    })
    // require either `name` or `username`
    const { error } = schema.or('name','username').validate(req.body);
    if(error){
        console.error('Validation failed for', req.path, error.details || error);
        return res.status(400).json({message:"bad Request", error});

    }
    next();
}
const loginValidation=(req,res,next)=>{
    const schema=Joi.object({
        email:Joi.string().email().required(),
        password:Joi.string().min(6).required().max(100)
    })
    const {error}=schema.validate(req.body);   
    if(error){
        return res.status(400).json({message:"bad Request",error});
    }
    next();
}
module.exports={signupValidation,loginValidation};