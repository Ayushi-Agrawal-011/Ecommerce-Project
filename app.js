const express=require('express');
const path=require('path');
const mongoose = require('mongoose');
require('dotenv').config(); // Add this line
const seedDB=require('./seed')
const ejsMate=require('ejs-mate')
const productRoutes=require('./routes/product')
const reviewRoutes=require('./routes/review')
const authRoutes=require('./routes/auth')
const cartRoutes=require('./routes/cart')
const productApi = require('./routes/api/productapi');
const {validateProduct}=require('./middleware')
const {validateReview}=require('./middleware')
const methodOverride = require('method-override')
 const flash=require('connect-flash')
 const session=require('express-session')
 const passport=require('passport')
  const LocalStrategy=require('passport-local')
  const User=require('./models/User')
const app=express();
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))
app.use(methodOverride('_method'))

app.engine('ejs',ejsMate)
const dbUrl = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shopping-app';
mongoose.connect(dbUrl)
.then(()=>{console.log("DB connected successfully");
})
.catch((err)=>{
    console.log("DB not connected");
    console.log(err);
    
})
//seeding database
//seedDB()

let configSession={
  secret:process.env.SESSION_SECRET || 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie:{
  httpOnly:true,
  expires:Date.now()+7*24*60*60*1000,
  maxAge:7*24*60*60*1000
  }
}
app.use(session(configSession))

app.use(flash())
app.use(passport.initialize())
app.use(passport.session())
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
app.use((req,res,next)=>{
    res.locals.currentUser=req.user;
    res.locals.success=req.flash('success')
     res.locals.error=req.flash('error')
     next()
})
//passport
passport.use(new LocalStrategy(User.authenticate()));
app.use(productRoutes) //har incoming request pr chlna chahiye
app.use(reviewRoutes) //har incoming request pr chlna chahiye
app.use(authRoutes) //har incoming request pr chlna chahiye
app.use(cartRoutes) //har incoming request pr chlna chahiye
app.use(productApi);
const PORT = process.env.PORT || 8080;
app.listen(PORT,()=>{
    console.log("Server connected successfully");
    
})