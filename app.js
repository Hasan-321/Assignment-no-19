
const bill = Number(prompt("please enter your bill"));
const payment = Number(prompt("please pay the bill"));

const remaining = Math.ceil(payment-bill);
let  chocolate = 0;

if(remaining>=5){
    for(let i=5;i<=remaining;i=i+5){
        chocolate=chocolate+1
    }
}
 const paymentreturn = remaining-(chocolate*5)
alert("ye lain " + chocolate + "chocolates"+ paymentreturn + "rupees")
