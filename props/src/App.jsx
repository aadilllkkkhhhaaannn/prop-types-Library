import React from 'react'
// import Prop from './Components/Prop'
import Prop from './Components/prop-types/Prop'
import NormalProp from './Components/NormalProp'

const App = () => {
    const products = [
{        name : 'productName',
        id : crypto.randomUUID(),
        price : 200,
        title : 'food',
}  ,

{        name : 'productName',
        id : crypto.randomUUID(),
        price : 200,
        title : 'food',
} ,

{        name : 'qwerty',
        id : crypto.randomUUID(),
        price : 200,
        title : 'food',
        // age : 23
} ,



 ]
    
  return (
<>
{/* prop */}
    {/* {products.map((data) => (
    <NormalProp name='3245' title={data.title} price={data.price} key={data.id} />
    ))} */}

    {products.map((pro) => (
     <Prop name={pro.age} title='45t4' price={pro.price} key={pro.id}/>
       ))}
</>
  )
}

export default App
