 import axios from 'axios';
 const API = axios.create({
     baseURL: 'http://localhost:3150/api/news',
  timeout: 1000,
  withCredentials:true,
  headers: {'X-Custom-Header': 'foobar'}
 });
export default API;