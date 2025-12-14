import React from 'react'

const PriceComponent=(props)=> {
  const cardStyle={
    background:'bgcolor'
  }
  return (
    <>
    <div className='price-box' style={props.cardStyle}>
        <h3>{props.data.type}</h3>
       <h2>{props.data.price}</h2>
       <p>{props.data.description}</p>
       <button>{props.data.button}</button>
       <p>{props.data.includes}</p>
       <p>{props.data.service1}</p>
       <p>{props.data.service2}</p>
       <p>{props.data.service3}</p>
       <p>{props.data.service4}</p>
       <p>{props.data.service5}</p>
       <p>{props.data.service6}</p>
       <p>{props.data.service7}</p>
       <p>{props.data.service8}</p>
       <p>{props.data.service9}</p>
    </div>
    </>
  )
}

export default PriceComponent;