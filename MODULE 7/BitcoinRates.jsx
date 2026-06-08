import {useState,useEffect} from 'react'

function BitcoinRates () {
    
    const currencies = ["USD", "AUD", "NZD", "GBP", "EUR", "SGD"];

    const[currency,setCurrency] = useState(currencies[0]);

    const [btcPrice, setBtcPrice] = useState(0);

    useEffect(() => {
        let ignore = false;

        fetch(`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${currency}`)
        .then((response) => response.json())
        .then((json) => {
            if (!ignore) {
                setBtcPrice(json.bitcoin[currency.toLowerCase()]);
            }
        });
        return () => {
            ignore = true; 
        };
    }, [currency]);

    const  options = currencies.map((curr) => (
        <option value = {curr} key = {curr}>
            {curr}
        </option>
    ));
return (
    <div className= "BitcoinRates componentBox">
        <h3>Bitcoin Exchange Rate</h3>

        <label>
            Choose Currency:
            <select value= {currency} onChange= {(e) => setCurrency(e.target.value)}>
                {options}
            </select>
        </label>
        <div>
            1 BTC is worth {btcPrice} {currency}
        </div>
    </div> 
);
}
export default BitcoinRates;