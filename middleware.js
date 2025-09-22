const Product = require('./models/Product');
const {productSchema,reviewSchema}=require('./schema')
const validateProduct=(req,res,next)=>{
  let {name,img,price,description}=  req.body
  const {error}=productSchema.validate({name,img,price,description})
  if(error){
    return res.render('user/error');
  }
  next();
}
const validateReview=(req,res,next)=>{
      let {rating,comment}=  req.body
  const {error}=reviewSchema.validate({rating,comment})
  if(error){
    return res.render('/user/error')
  }
  next();
}
const isLoggedIn=(req,res,next)=>{
  if(!req.isAuthenticated())
   { req.flash('error','please login first')
  return res.redirect('/login')
   }
  next()
}
const isSeller=(req,res,next)=>{
  if(!req.user.role){
req.flash('error','you dont have permission to do it')
return res.redirect('/products')
  }
  else if(req.user.role!=='seller'){
req.flash('error','you dont have permission to do it')
return res.redirect('/products')
  }
  next()
}
const isProductAuthor = async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findById(id);

  // ✅ Check if logged-in user is author
  if (!product.author.equals(req.user._id)) {
    req.flash('error', 'You are not authorised user');
    return res.redirect('/products');
  }

  next();
};
module.exports={validateProduct,validateReview,isLoggedIn,isSeller,isProductAuthor}