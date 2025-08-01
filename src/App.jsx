import { useState } from 'react'
import './App.css'
import InputBox from './components/input'
import usecurrencyinfo from './customhooks/usecurrencyinfo'
function App() {
  const [amount, setamount] = useState(0)
  const [from, setfrom] = useState("USD")
  const [to, setto] = useState("INR")
  const [convertesam, setconvertesam] = useState(0)



  const currencyinfo = usecurrencyinfo(from)

  let option = Object.keys(currencyinfo)

  const swap = () => {
    setfrom(to)
    setto(from)
    setconvertesam(amount)
    setamount(convertesam)
  }


  const convert = () => {
    setconvertesam(amount * currencyinfo[to])
  }
  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url("https://imgs.search.brave.com/kWdpHqLO98Wf-lMplTQXeJowkq7gUs0S1NUoIRHZSSU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjE3/MjUyODM3My9waG90/by9vcmFuZ2UtYmFj/a2dyb3VuZC13aXRo/LXNoYWRvdy5qcGc_/Yj0xJnM9NjEyeDYx/MiZ3PTAmaz0yMCZj/PXBMYll0ZUIwV0hN/bGhlZG9EU25jWENM/T0N5dlNIc1hnUGFT/ZXAtTVU4aUU9")`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert()
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                currencyoption={option}
                oncurrencychange={(currency)=>setfrom(currency)}
                selectcurrency={from}
                onamountchange={(amount)=>setamount(amount)}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertesam}
                currencyoption={option}
                oncurrencychange={(currency)=>setto(currency)}
                selectcurrency={to}
                amountdisable
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
              Convert {from} to {to} 
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App
