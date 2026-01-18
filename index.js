
const currencyFirstEl = document.getElementById("currency-first");
const worthFirstEl = document.getElementById("worth-first");
const currenySecondEl = document.getElementById("currency-second");
const worthSecondEl = document.getElementById("worth-second");
const exchangeRateEl = document.getElementById("exchange-rate");
updateRate();

function updateRate() {
    fetch(`https://v6.exchangerate-api.com/v6/6a10c97fc76b7373dc251249/latest/${currencyFirstEl.value}`)
    .then((res)=>res.json())
    .then((data)=>{
        const rate = data.conversion_rates[currenySecondEl.value] //this gives the equivalent value in 2nd currency
        exchangeRateEl.innerText = `1 ${currencyFirstEl.value} = ${rate + " "+ currenySecondEl.value}`;

        worthSecondEl.value = (worthFirstEl.value * rate).toFixed(3); //toFixed means I want to see how many digits after decimal
    });
}
currencyFirstEl.addEventListener("change",updateRate); //whenever i change the the currency of 1st box, then updateRule function is called.
currenySecondEl.addEventListener("change",updateRate); //" " if the 2nd currency changed
worthFirstEl.addEventListener("input", updateRate); //whenever any value is given as the input to the 1st currency text field, then updateRate() is called.

//go to website : exchangerate api.com -> to get the api 
//give ur email and sign in to get the api key
//first copy the link from the website then -> remove USD -> put the first element currency there

