import './App.css'
import { useState } from 'react'

import {
  ConnectButton,
  useCurrentAccount
} from '@mysten/dapp-kit'

import Marketplace from './components/Marketplace'

import prince from './assets/cyber_prince.png'
import fusion from './assets/cyber_prince_laptop.png'

const [character,setCharacter]=useState<File|null>(null)
const [equipment,setEquipment]=useState<File|null>(null)
const [fusionImg,setFusionImg]=useState<File|null>(null)

function App() {

  const account = useCurrentAccount()

  const [page, setPage] = useState("marketplace")

  const [equipped, setEquipped] = useState(false)


  return (

    <div>

      <h1>Shared Relics Exchange</h1>

      <ConnectButton />

      {

        account && (

          <div>

            <h3>Connected</h3>

            <p>{account.address}</p>

          </div>

        )

      }


      <div className='navbar'>

        <button onClick={() => setPage("mint")}>

          Mint

        </button>


        <button onClick={() => setPage("inventory")}>

          Inventory

        </button>


        <button onClick={() => setPage("marketplace")}>

          Marketplace

        </button>

      </div>



      {

        page === "marketplace"

        &&

        <Marketplace />

      }



      {

        page === "mint"

        &&

        <div>

        <input
       type="file"
       onChange={(e)=>{
     if(e.target.files)
   setCharacter(e.target.files[0])
  }}
/>

{
  character &&
   <img
     src={URL.createObjectURL(character)}
   width="200"
/>
}



          <p>Upload Equipment Image</p>

          <input type='file' />



          <p>Upload Fusion Image</p>

          <input type='file' />



          <br />
          <br />

          <button>

            Mint

          </button>

        </div>

      }




      {

        page === "inventory"

        &&

        <div>

          <img

            src={

              equipped

                ?

                fusion

                :

                prince

            }

            style={{

              width: "300px",

              borderRadius: "20px"

            }}

          />


<h3>Cyber Prince</h3>

<p>

Compatible Equipment

</p>

<p>

Legendary Laptop

</p>



          <p>

            Status

          </p>



          <p>

            {

              equipped

                ?

                "Equipped"

                :

                "Dormant"

            }

          </p>



          <button

            onClick={() => setEquipped(true)}

          >

            Equip

          </button>



          <button

            onClick={() => setEquipped(false)}

          >

            Unequip

          </button>



          <button>

            Sell

          </button>



        </div>

      }


    </div>

  )

}

export default App