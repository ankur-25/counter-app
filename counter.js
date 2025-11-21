let minus=document.querySelector(".minus");
let number=document.querySelector(".number");
let plus=document.querySelector(".plus");
let reset=document.querySelector(".reset");

minus.addEventListener("click" ,()=>{
    let value =parseInt(number.innerHTML)
    value= value - 1
    number.innerHTML=value

});

plus.addEventListener("click" ,()=>{
    let value=parseInt(number.innerHTML)
    value= value + 1
    number.innerHTML=value
});

reset.addEventListener("click" ,()=>{
    let value=parseInt(number.innerHTML)
    value= 0 
    number.innerHTML=value
});