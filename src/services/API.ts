import axios from 'axios'

export const weFoodAPI = axios.create({
    baseURL: 'https://api.wefood.dev/',
    headers: {
        'Content-Type': 'application/json',
    },
})
