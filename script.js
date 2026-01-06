let select_one = document.getElementById("select-one");
let select_two = document.getElementById("select-two");
let value = document.getElementById("value");
let amount_one = document.getElementById("inout-one");
let amount_two = document.getElementById("inout-two");
let btnn = document.getElementById("button-swap");

select_one.addEventListener("change", selector_chooseone);
select_two.addEventListener("change", selector_chooseone);
amount_one.addEventListener("input",selector_chooseone);
amount_two.addEventListener("input",selector_chooseone);
btnn.addEventListener("click",swapbtn);


// -------------------------------------------------------------------------------------------



function selector_chooseone() {
  let one = select_one.value.toLowerCase();
  let two = select_two.value.toLowerCase();
  let three = amount_one.value;

  fetch(
    `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${one}.json`
  )
    .then((res) => res.json())
    .then((data) => {
      const rate = data[one][two];
      let onee = one.toUpperCase();
      let twoo = two.toUpperCase();
      value.innerHTML = `1 ${onee} = ${rate}${twoo}`
      result_cal = three*rate
      amount_two.value = result_cal;
    });
}
selector_chooseone()

// -------------------------------------------------------------------------------------------


function swapbtn(){
   const temp = select_one.value;
   console.log(temp);
   const tempp = select_two.value;
   console.log(tempp);
   select_one.value = tempp;
   select_two.value = temp;
   selector_chooseone()
}




