import React from 'react'
import { useParams } from 'react-router-dom'

function B1_Product() {
    const {id} = useParams();
  return (
    <div>{id}</div>
  )
}

export default B1_Product