let inputSlider = document.getElementById("inputSlider")
let sliderValue = document.getElementById("sliderValue"); 

// inpute value in just start
sliderValue.textContent = inputSlider.value; 
inputSlider.addEventListener('input', ()=>
{ 
sliderValue.textContent = inputSlider.value; 
})