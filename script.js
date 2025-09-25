const url='https://api.qrserver.com/v1/create-qr-code/?size=150x150&data='

const   input=document.querySelector("#input");
const  generateBtn=document.querySelector("#generateBtn");
const   qrImage=document.querySelector("#qrImage");
const qrcode=document.querySelector("qr-code")


generateBtn.addEventListener('click',()=>{

    if(input.value.length===0){
        alert("Please enter a valid text or URL");
        return;
    }


    qrImage.src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+`${input.value}`;
    })



