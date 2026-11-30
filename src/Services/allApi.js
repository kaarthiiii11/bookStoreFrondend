import apiService from "../api/apiService";

//registerAPI = called by auth component when register button clicked

export const registerAPI = async(userData)=>{
    return await apiService('POST','/register',userData)
}


//loginAPI = called by auth component when login button clicked

export const loginAPI = async(userData)=>{
    return await apiService('POST','/login',userData)
}


//googleLoginAPI = called by auth component when googlelogin button clicked

export const googleLoginAPI = async(userData)=>{
    return await apiService('POST','/google-login',userData)
}


//userUpdateAPI = called by edit component when update button clicked

export const userUpdateAPI = async(userId,userData)=>{
    return await apiService('PUT',`/edit-user/${userId}`,userData)
}


//addBookAPI = called by uploadbook component when upload button clicked

export const addBookAPI = async(bookDetails)=>{
    return await apiService('POST','/books',bookDetails)
}


//getHomeBooksAPI = called by home component when component loaded 

export const getHomeBooksAPI = async()=>{
    return await apiService('GET','/home-books',{})
}

//getBooksPageAPI = called by books component when component loaded 

export const getBooksPageAPI = async(searchKey)=>{
    return await apiService('GET',`/all-books?search=${searchKey}`,{})
}

//getUserBooksAPI = called by bookstatus component when component loaded 

export const getUserBooksAPI = async()=>{
    return await apiService('GET','/user-books',{})
}

//getUserPurchaseBooksAPI = called by purchaseBooks component when component loaded 

export const getUserPurchaseBooksAPI = async()=>{
    return await apiService('GET','/bought-books',{})
}

//removeUserBooksAPI = called by bookstatus component when delete button clicked  

export const removeUserBooksAPI = async(bookId)=>{
    return await apiService('DELETE',`/books/${bookId}`,{})
}

//viewUserBookAPI: called by view component when the view button is clicked
export const viewUserBookAPI = async(bookId) => {
    return await apiService('GET',`/view-books/${bookId}`,{})
}

//buyBookAPI = called by view component when buy button clicked

export const buyBookAPI = async(id)=>{
    return await apiService('PUT',`/books/${id}/buy`,{})
}

//generateBookAPI = called by upload book component when title typed

export const generateBookAPI = async(title)=>{
    return await apiService('POST',`/books-ai`,{title})
}




//admin

//adminUpdateAPI = called by admin resource component when update button clicked

export const adminUpdateAPI = async(userId,userData)=>{
    return await apiService('PUT',`/profile/${userId}`,userData)
}

//getAllBooksAPI = called by admin resource component when component loaded

export const getAllBooksAPI = async()=>{
    return await apiService('GET',`/books-list`,{})
}

//getAllUsersAPI = called by admin resource component when component loaded

export const getAllUsersAPI = async()=>{
    return await apiService('GET',`/users-list`,{})
}

//updateStatusAPI = called by admin resource component when approved button clicked

export const updateStatusAPI = async(id)=>{
    return await apiService('PUT',`/status/${id}`,{})
}




