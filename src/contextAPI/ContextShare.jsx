import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'

export const searchContext = createContext("")



function ContextShare({children}) {

    const [searchKey,setSearchKey] = useState("")


  return (
    <searchContext.Provider value={{searchKey,setSearchKey}} >

    {children}
      
    </searchContext.Provider>
  )
}

export default ContextShare
