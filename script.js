let inputSlider = document.getElementById("inputSlider")
let sliderValue = document.getElementById("sliderValue"); 
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");  
let uppercase = document.getElementById("uppercase"); 
let numbers = document.getElementById("numbers"); 
let symbols = document.getElementById("symbols"); 
let genBtn = document.getElementById("genBtn"); 
let copyIcon = document.getElementById("copyIcon");

// inpute value in just start
sliderValue.textContent = inputSlider.value; 
inputSlider.addEventListener('input', ()=>
{ 
sliderValue.textContent = inputSlider.value; 
})

genBtn.addEventListener('click', ()=>{ 
    passBox.value = generatePassword();
})

let Upperchar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; 
let lowerchar = "abcdefghijklmnopqrstuvwxyz"; 
let allnum = "0123456789";
let allsymbols  = "~!@#$%^&*"; 

// function for generating password
function generatePassword(){ 
    let genPassword = ""; 
    let allchars = ""; 

    allchars += lowercase.checked ? lowerchar : ""; 
    allchars += uppercase.checked ? Upperchar : ""; 
    allchars += numbers.checked ? allnum : ""; 
    allchars += symbols.checked ? allsymbols : ""; 
    
    let i=1;
    while(i<= inputSlider.value){ 
        genPassword += allchars.charAt(Math.floor(Math.random()* allchars.length))
        i++;
    }
    
    //genPassword= Upperchar.charAt(Math.floor( Math.random() * Upperchar.length));

   return genPassword


}

copyIcon.addEventListener('click', ()=>{ 
    navigator.clipboard.writeText(passBox.value);
    copyIcon.innerText = "check";

    setTimeout(()=>{
        copyIcon.innerText = "file_copy";
    }, 2000)
})

