import './Marketplace.css'

import laptop from '../assets/legendary_laptop.png'



export default function Marketplace() {

const listings=[

{

id:1,

name:"Legendary Laptop",

price:5,

owner:"0x4417...7852e",

status:"Equipped",

bid:4,

lastSale:4.5,

compatible:"Cyber Prince",

wielder:"Prince",

image:laptop

},



{

id:2,

name:"Cyber Crown",

price:8,

owner:"0xAA11...8EF",

status:"Dormant",

bid:7,

lastSale:7.5,

compatible:"Cyber Prince",

wielder:"Nobody",

image:laptop

},



{

id:3,

name:"Mystic Keyboard",

price:12,

owner:"0xABCD...91EF",

status:"Dormant",

bid:10,

lastSale:9,

compatible:"Cyber Prince",

wielder:"Nobody",

image:laptop

}

]




return(

<div className="market-container">



<h1>

Shared Relics Exchange

</h1>



<p>

Powered by Sui • DeepBook Inspired

</p>





<div className="grid">


{

listings.map(item=>(


<div

className="card"

key={item.id}

>



<img

src={item.image}

alt={item.name}

/>




<h2>

{item.name}

</h2>





<div className="info">


<p>

Best Bid

</p>


<h3>

{item.bid}

SUI

</h3>




<p>

Best Ask

</p>


<h2>

{item.price}

SUI

</h2>




<p>

Last Sale

</p>


<h4>

{item.lastSale}

SUI

</h4>





<p>

Compatible With

</p>


<h4>

{item.compatible}

</h4>





<p>

Current Wielder

</p>


<h4>

{item.wielder}

</h4>





<p>

Status

</p>



<span>

{item.status}

</span>





<p>

Owner

</p>



<small>

{item.owner}

</small>



</div>






<button

onClick={()=>{


alert(

"Trade Executed"

)


}}

>

Buy


</button>




</div>



)


)



}



</div>




</div>

)


}