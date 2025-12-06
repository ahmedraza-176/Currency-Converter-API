const fromamountelements=document.querySelector(".amount");
const covertedamountelements=document.querySelector(".convertedamount");
const fromcurrenyelements=document.querySelector(".fromcurrency");
const Tocurrenyelements=document.querySelector(".tocurrency");
const results=document.querySelector(".results")
const currencycontanier=document.querySelector(".currency-contanier");
// array to populate the select tags with these countries
const countries = [
    { code: "USD", name: "United States Dollar" },
    { code: "EUR", name: "Euro" },
    { code: "INR", name: "Indian Rupee" },
    { code: "PKR", name: "Pakistani Rupee" },
    { code: "GBP", name: "British Pound" },
    { code: "AUD", name: "Australian Dollar" },
    { code: "CAD", name: "Canadian Dollar" },
    { code: "JPY", name: "Japanese Yen" },
    { code: "CNY", name: "Chinese Yuan" },
    { code: "CHF", name: "Swiss Franc" },
    { code: "NZD", name: "New Zealand Dollar" },
    { code: "SAR", name: "Saudi Riyal" },
    { code: "AED", name: "UAE Dirham" },
    { code: "QAR", name: "Qatari Riyal" },
    { code: "KWD", name: "Kuwaiti Dinar" },
    { code: "BHD", name: "Bahraini Dinar" },
    { code: "OMR", name: "Omani Rial" },
    { code: "MYR", name: "Malaysian Ringgit" },
    { code: "SGD", name: "Singapore Dollar" },
    { code: "THB", name: "Thai Baht" },
    { code: "KRW", name: "South Korean Won" },
    { code: "TRY", name: "Turkish Lira" },
    { code: "RUB", name: "Russian Ruble" },
    { code: "ZAR", name: "South African Rand" },
    { code: "EGP", name: "Egyptian Pound" },
    { code: "BDT", name: "Bangladeshi Taka" },
    { code: "LKR", name: "Sri Lankan Rupee" },
    { code: "IDR", name: "Indonesian Rupiah" },
    { code: "NPR", name: "Nepalese Rupee" },
    { code: "IRR", name: "Iranian Rial" },

];

// showing countries form array to select tag
countries.forEach(country =>{
    const option1=document.createElement('option');
    const option2=document.createElement('option');
    option1.value =option2.value=country.code;
    option1.textContent= option2.textContent=`${country.code}(${country.name})`
    fromcurrenyelements.appendChild(option1);
    Tocurrenyelements.appendChild(option2);
    
    
    
});
// settings deafult values of select tag
    fromcurrenyelements.value="USD";
    Tocurrenyelements.value="PKR";



    // function to get exchange rate using API
const getExchangerate= async()=>{
    const amount =parseFloat(fromamountelements.value);
    const fromcurrency=fromcurrenyelements.value;
    const tocurrency=Tocurrenyelements.value;
    results.textContent="fetching Exchange Rates..."
try{
// fetch data from API
const response= await fetch(`https://api.exchangerate-api.com/v4/latest/${fromcurrency}`);
const data = await response.json();


const conversionrate=data.rates[tocurrency]; 
const convertedAmount =(amount * conversionrate).toFixed(2);
if(typeof conversionrate === 'undefined'){
    
      results.textContent="Exchange rate data is not available for  selected countries!!";
      convertedAmount =""
    
}else{
    covertedamountelements.value=convertedAmount;
    results.textContent=`${amount} ${fromcurrency}=${convertedAmount} ${tocurrency}`

}
}catch(error){
currencycontanier.innerHTML=`<h2>Error while fetching exchange rates |!!</h2>`

}




}
// fetching exchange  rate  when user inputs  the amount
fromamountelements.addEventListener("input",()=>{
    getExchangerate();
})
// fetching exchange  rate  when user change currency

fromcurrenyelements.addEventListener("change",()=>{
    getExchangerate();
})
Tocurrenyelements.addEventListener("change",()=>{
    getExchangerate();
})
window.addEventListener("load",()=>{
    getExchangerate();
})