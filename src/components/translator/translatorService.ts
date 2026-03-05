
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

console.log('API_BASE_URL:', API_BASE_URL)

// Create axios instance with 250 seconds timeout
const axiosInstance = axios.create({
  timeout: 250000, // 250 seconds in milliseconds
})

export const translateText = async (text: string) => {
  try {
    const url = `${API_BASE_URL}/tinglish-service/v1/translations`
    console.log('Making request to:', url)
    console.log('Request payload:', { text })
    
    const response = await axiosInstance.post(url, { text })
    
    console.log('Response received:', response.data)
    
    return response.data.translatedText || response.data
  } catch (error) {
    console.error('Translation API error:', error)
    if (axios.isAxiosError(error)) {
      console.error('Response status:', error.response?.status)
      console.error('Response data:', error.response?.data)
      console.error('Error message:', error.message)
    }
    throw error
  }
}

