import React from 'react';
import '../../index.css';
function Items(props)
{
   console.log(props);
   const {name , ingredients , price , photoName , soldOut} = props;
   return (
      <React.Fragment>
         <li className={`w-50 pizza mt-10 flex gap-2 `}>
         <div className={`${soldOut ? 'sold-out' : ''}`}>
            <img src={photoName} alt={name} />
         </div>
         <div className={`flex flex-col ${soldOut ? 'sold-out' : ''}`}>
            <h3>{name}</h3>
            <p>{ingredients}</p>
            {soldOut ?<p className='sold-out mt-auto'>Sold out</p>  :<p className='mt-auto'>{price}</p> }
           
         </div>
         </li>

       </React.Fragment>
   )
}
export default Items;
