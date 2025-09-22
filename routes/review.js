const express=require('express');
const Product=require('../models/Product')
 const router=express.Router() //mini instance of server
 const Review=require('../models/Review');
const { validateReview } = require('../middleware');
router.post('/products/:id/reviews',validateReview,async(req,res)=>{
    try{
    let {id}=req.params;
    let {rating,comment}=req.body;
    const product= await Product.findById(id);
   const review= new Review({rating,comment})
   //console.log(req.body);
    product.reviews.push(review)
     await review.save();
     await product.save();
     req.flash('success', 'Review added successfully!')
     res.redirect(`/products/${id}`)}
      catch(e){
  return   res.status(500).render('user/error',{err:e.message})
   }
})
 module.exports=router;