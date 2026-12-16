let counter= document.getElementById("count")
const minusbtn=document.getElementById("minus")
const resetbtn=document.getElementById("reset")
const addbtn=document.getElementById("add")

let number=0

addbtn.addEventListener("click",()=>{
    number++;
    counter.textContent=number;
})

minusbtn.addEventListener("click",()=>{
    number--;
    counter.textContent=number;
})

resetbtn.addEventListener("click",()=>{
    number=0;
    counter.textContent=number;
})