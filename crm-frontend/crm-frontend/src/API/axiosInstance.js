
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'https://loancrm-backend-1qyx.onrender.com/api',
    timeout: 10000
})

// Request Interceptor
axiosInstance.interceptors.request.use(
    function (config) {
        const token = sessionStorage.getItem('usertoken')

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    function (error) {
        return Promise.reject(error)
    }
)

// Response Interceptor
axiosInstance.interceptors.response.use(
    function (response) {
        console.log('API Response Received.......')
        return response
    },
    function (error) {
        if (error.response) {
            const status = error.response.status

            console.log('Status:', status)
            console.log('Server Response:', error.response.data)

            if (status === 401) {
                console.log('Unauthorized error')
            }
            else if (status === 404) {
                console.log('API is not found')
            }
            else if (status === 500) {
                console.log('Something went wrong on server')
            }
        }
        else if (error.request) {
            console.log('No response from the server')
        }
        else {
            console.log('Error:', error.message)
        }

        return Promise.reject(error)
    }
)

export default axiosInstance
