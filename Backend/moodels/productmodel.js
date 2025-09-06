const mongoose=require('mongoose');


const productschema=new mongoose.Schema({
     name: String,
    price: String,
    description: String,
    ratings: String,
    images : [
        {
            image: String
        }
    ],
    category: String,
    seller: String,
    stock: String,
    numOfReviews: String,
    createdAt: Date
});

 let schema= mongoose.model('product',productschema)


 module.exports=schema;