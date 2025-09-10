import React from 'react'
import { useParams } from 'react-router-dom'

function B2_Student() {
    const {name} = useParams();
  return (
    <div>name: {name}</div>
  )
}

export default B2_Student