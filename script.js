const numberInput = document.getElementById("number");
const button = document.getElementById("convert-btn");
const output = document.getElementById("output");
let result = "";

const convert = (number) => {
  if(number >= 1000){
    result += "M";
    convert(number - 1000);
  }else if(number >= 900){
    result += "CM";
    convert(number - 900);
  }else if(number >= 500){
    result += "D";
    convert(number - 500);
  }else if(number >= 400){
    result += "CD";
    convert(number - 400);
  }else if(number >= 100){
    result += "C";
    convert(number - 100);
  }else if(number >= 90){
    result += "XC";
    convert(number - 90);
  }else if(number >= 50){
    result += "L";
    convert(number - 50);
  }else if(number >= 40){
    result += "XL";
    convert(number - 40);
  }else if(number >= 10){
    result += "X";
    convert(number - 10);
  }else if(number >= 9){
    result += "IX";
    convert(number - 9);
  }else if(number >= 5){
    result += "V";
    convert(number - 5);
  }else if(number >= 4){
    result += "IV";
    convert(number - 4);
  }else if(number >= 1){
    result += "I";
    convert(number - 1);
  }else{
    return;
  }
  return;
}

button.addEventListener("click", () => {
  const number = numberInput.value;
  if(numberInput.value === ""){
    output.textContent = "Please enter a valid number";
  }else if(number >= 4000){
    output.textContent = "Please enter a number less than or equal to 3999";
  }else if(number <= 0){
    output.textContent = "Please enter a number greater than or equal to 1";
  }else{
    convert(parseInt(number));
    output.textContent = result;
    result = "";
  }
});