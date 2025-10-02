import { Redirect } from 'expo-router'
import React from 'react'

const index = () => {
  return (
    <Redirect href={ '/inicio'}></Redirect>
  )
}

export default index