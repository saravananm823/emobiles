const product=require("../moodels/productmodel")

exports.getproduct=async (req,res,next)=>{
   const query= req.query.keyword ? {name:{$regex:req.query.keyword,$options:"i"}}:
   {}
   const products = await product.find(query);
    res.status(200).json({
        success:true,
        products
    });

}


// new product create

exports.newproduct =async (req,res,next)=>{
    const productdata=await product.create(req.body);
    res.status(200).json({
        success:true,
        productdata
    })
}

// id product
exports.getproductid=async(req,res,next)=>{

    const productid=await product.findById(req.params.id)
    res.status(200).json({
        success:true,
        productid
    })
}

// product delete;
exports.deleteproduct= async(req,res,next)=>{
     
    const productdelete=await product.findByIdAndDelete(req.params.id);
    res.status(200).json({

         success:true,
        productdelete
    })
}

// product update
exports.updateproduct = async(req,res,next)=>{
    try{
    const productupdate=await product.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(200).json({
        success:true,
        productupdate
    })
}catch(err){
        res.status(400).json({
            success:false,
            message:err.message
        })
        
    

}

}

