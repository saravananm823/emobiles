const orderModel = require("../moodels/ordermodel");
const productmodel = require("../moodels/productmodel")

exports.ordercreate = async (req, res, next) => {
  
  const cartItems = req.body;

  const amount = Number(cartItems.reduce((acc,item)=>(acc+ item.price* item.qty),0)).toFixed(2);
  const status ='processing'
  console.log(amount);


//   order modell
  const order=await orderModel.create({cartItems,amount,status})


// //   updating  the productb stock;
// for (const item of cartItems) {
//   await productmodel.findByIdAndUpdate(
//     item.product, // ensure this is the product _id
//     { $inc: { stock: -item.qty } }, 
//     { new: true } // return updated doc if needed
//   );
// }
 
 

  
  res.status(200).json({

    success:true,
    message:"order created successfully",
    order,
    amount
  })

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Cart is empty"
    });
  }

  
}