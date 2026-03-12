function append(value){
    document.getElementById("display").value += value;
}

function clearDisplay(){
    document.getElementById("display").value="";
}

function backspace() {
    display.value=display.value.slice(0, -1);


}

function calculate(){
    let display=document.getElementById("display");

    try{
        display.value=eval(display.value);
    }
       catch{
       display.value="Error";

    } 
  }

document.addEventListener("keydown", function (e) {
  if (!isNaN(e.key) || ["+", "-", "*", "/", ".", "%"].includes(e.key)) {
    append(e.key);
  }

  if (e.key === "Enter") {
    calculate();
  }

  if (e.key === "Backspace") {
    backspace();
  }

  if (e.key === "Escape") {
    clearDisplay();
  }
});