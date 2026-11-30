import axios from 'axios'

const axiosInstance = axios.create({
   // baseURL:'http://localhost:4000',
    baseURL:'https://bookstore-ooha.onrender.com',
    timeout:10000
})

//request interceptors : handling token by Headers
axiosInstance.interceptors.request.use(
    (config)=>{
        const token = sessionStorage.getItem("token")

        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)



//response interceptors : handling Global/common errors
axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("Response Received!!!");
        return response  
    },
    (error)=>{
        if(error.response){
            const status = error.response.status
            if(status==401){
                console.log("Unauthorized Access - Redirect to Login Page" );   
            }else if(status==404){
                console.log("API not Found!");
            }else if(status==500){
                console.log("Server Error!!");   
            }else if(error.request){
                console.log("Client Error");
                return error.request
                //console.log("No response from server")
            }else{
                console.log("Error :" + error.message);
            }
            return Promise.reject(error)
        }
    }
)

export default axiosInstance