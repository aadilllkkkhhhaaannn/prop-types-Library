import React from 'react'
import PropTypes from 'prop-types'

const Prop = ({name ,title , price , id}) => {
  return (
    <div>
<h1>{name}</h1>
<h1>{title}</h1>
<h1>{price}</h1>
<h1>{id}</h1>
    </div>
  )
}

    Prop.propTypes = {
      name : PropTypes.string,
      title : PropTypes.string,
      price : PropTypes.number,
      id : PropTypes.string 
    }


export default Prop
