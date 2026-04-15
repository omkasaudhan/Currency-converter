const BASE_URL =
  "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(".converter button");
const fromCurr = document.querySelector(".name1 select");
const toCurr = document.querySelector(".name2 select");
const msg = document.querySelector("#current");

for(let select of dropdowns){
    for(code in countryList){
        // console.log(code);
        let NewOption = document.createElement("option");
        NewOption.innerText=code;
        NewOption.value=code;
        if (select.name==="from" && code === "USD") {
            NewOption.selected = "selected";
        } else if (select.name==="to" && code === "INR") {
             NewOption.selected = "selected";
        }
        select.append(NewOption); 
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
}

const updateFlag =(element)=>{
    let code = element.value;
    let countrycode = countryList[code];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src=newsrc;
}

const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }
  
  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  let response = await fetch(URL);
  let data = await response.json();
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
  console.log(rate);
  let finalAmount = amtVal * rate;
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};
btn.addEventListener("click", (evt) => { 
  evt.preventDefault();
  updateExchangeRate();
});
window.addEventListener("load",()=>{
    updateExchangeRate();
});
