const express=require("express");

const Razorpay=require("razorpay");

const crypto=require("crypto");

const cors=require("cors");


require("dotenv").config();


const app=express();


app.use(cors());

app.use(express.json());




const razorpay=new Razorpay({

key_id:
process.env.KEY_ID,


key_secret:
process.env.KEY_SECRET


});





app.get(

"/create-order",


async(req,res)=>{


let order=

await razorpay.orders.create({


amount:5000,

currency:"INR"


});


res.json(order);


});






app.post(

"/verify-payment",


(req,res)=>{



let body=


req.body.razorpay_order_id

+"|"+

req.body.razorpay_payment_id;



let expected=

crypto

.createHmac(

"sha256",

process.env.KEY_SECRET

)

.update(body)

.digest("hex");




if(
expected===

req.body.razorpay_signature

){


res.json({

success:true

});


}


else{


res.json({

success:false

});


}



});





app.listen(

3000,

()=>console.log(

"DigiUnLocker backend running"

)

);
