import React from 'react'
import { useState } from 'react'
import { getUserPurchaseBooksAPI } from '../../Services/allApi'
import { useEffect } from 'react'

function PurchaseBooks() {


  const [purchaseBooks, setPurchaseBooks] = useState([])

  const getUserBoughtBooks = async () => {
    const result = await getUserPurchaseBooksAPI()
    if (result.status == 200) {
      setPurchaseBooks(result.data)
    }
  }


  useEffect(() => {
    getUserBoughtBooks()
  }, [])


  return (
    <>
      <div className='p-10 my-15 shadow rounded'>
        {/* duplicate purchase books */}
        {
          purchaseBooks.length > 0 ?
            purchaseBooks.map(book => (
              <div className='p-5 rounded mt-4 bg-gray-100'>
                <div className='md:grid items-center grid-cols-[3fr_1fr]'>
                  <div className='px-4'>
                    <h1 className='text-2xl'>{book.title}</h1>
                    <h2 className='text-xl'>{book.author}</h2>
                    <h3 className='text-lg text-blue-500'>{book?.discountPrice}</h3>
                    <p className='text-justify mt-5'><span className='font-semibold'>{book.abstract}</span>:</p>

                    {/* status images */}
                    <div className='flex mt-3'>

                      <img src="/purchased.png" alt="purchased" width={'120px'} height={'120px'} />

                    </div>
                  </div>
                  <div className='px-4 mt-4 md:mt-0 '>
                    <img src="img" alt="No Image" className='w-full' />
                  </div>
                </div>
              </div>

            ))
            : <p>You Haven't purchased any books!!!</p>
        }
      </div>

    </>
  )
}

export default PurchaseBooks
