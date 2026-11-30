import React, { useEffect, useState } from 'react'
import { getUserBooksAPI, removeUserBooksAPI } from '../../Services/allApi'

function BookStatus() {


  const [uploadBooks, setUploadBooks] = useState([])




  const getUserUploadBooks = async () => {
    const result = await getUserBooksAPI()
    if (result.status == 200) {
      setUploadBooks(result.data)
    }

  }

  useEffect(() => {
    getUserUploadBooks()
  }, [])

  //console.log(uploadBooks);

  const deleteBook=async(id)=>{
    const result = await removeUserBooksAPI(id)
    if(result.status==200){
      getUserUploadBooks()
    }
  }



  return (

    <>

      <div className='p-10 my-15 shadow rounded'>
        {/* duplicate uploaded books */}
        {uploadBooks.length > 0 ? uploadBooks.map(book => (
          <div className='p-5 rounded mt-4 bg-gray-100'>
            <div className='md:grid items-center grid-cols-[3fr_1fr]'>
              <div className='px-4'>
                <h1 className='text-2xl'>{book.title}</h1>
                <h2 className='text-xl'>{book.author}</h2>
                <h3 className='text-lg text-blue-500'>{book?.discountPrice}</h3>
                <p className='text-justify mt-5'><span className='font-semibold'>{book.abstract}</span>:</p>

                {/* status images */}
                <div className='flex mt-3'>

                  {
                    book.status == 'pending' ?
                      <img src="/pending.png" alt="pending" width={'120px'} height={'120px'} />
                      :
                      book.status == 'approved' ?

                        <img src="/approved.png" alt="approved" width={'120px'} height={'50px'} />
                        :
                        <img src="/sold.png" alt="sold" width={'120px'} height={'120px'} />
                        }

                </div>
              </div>
              <div className='px-4 mt-4 md:mt-0 '>
                <img src={book.imageURL} alt="No Image" className='w-full' />
                <div className='mt-4 flex justify-end'>
                  <button onClick={()=>deleteBook(book._id)} className='bg-red-600 text-white p-2 rounded'>Delete</button>
                </div>
              </div>
            </div>
          </div>
        )


        ) : <p>Nothing to Display...You haven't uploaded any books yet!!!</p>}
      </div>

    </>
  )
}

export default BookStatus
