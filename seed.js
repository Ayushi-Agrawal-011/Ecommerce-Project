const mongoose = require('mongoose');
const Product=require('./models/Product')
const products=[
    {
    name:"Iphone 14",
    img:"https://images.unsplash.com/photo-1604548530945-fbdce3e76bc4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aXBob25lMTQlMjBwaG9uZXxlbnwwfHwwfHx8MA%3D%3D",
    price:130000,
    description:"They are the sixteenth-generation iPhones, succeeding the iPhone 13 and iPhone 13 Mini, "
    },
    {
    name:"Macbook m2 pro",
    img:"https://images.unsplash.com/photo-1675868374786-3edd36dddf04?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFjYm9vayUyMG0yJTIwcHJvfGVufDB8fDB8fHww",
    price:250000,
    description:"Apple MacBook Pro with M2 Pro chip, featuring powerful performance, stunning Retina display, and long battery life."
    },
    {
    name:"Iwatch",
    img:"https://images.unsplash.com/photo-1611864598766-0dadbf1f21d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGl3YXRjaHxlbnwwfHwwfHx8MA%3D%3D",
    price:51000,
    description:"Apple Watch with advanced health tracking, fitness features, and seamless connectivity with your iPhone."
    },

    
    { name:"iPad Pro",
    img:"https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aXBhZCUyMHByb3xlbnwwfHwwfHx8MA%3D%3D",
    price:237900,
    description:"Apple iPad Pro with M2 chip, all-screen Liquid Retina display, and pro-level performance"},
    { name:"airpods",
    img:"https://images.unsplash.com/photo-1610438235354-a6ae5528385c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFpcnBvZHN8ZW58MHx8MHx8fDA%3D",
    price:25000,
    description:"Apple AirPods with seamless wireless connectivity, immersive sound, and all-day comfort"},
]
async function seedDB(){
    await Product.insertMany(products);
    console.log("data seeded successfully");
    
}
module.exports=seedDB;