 import axios from 'axios';
 const USERAPI = axios.create({
     baseURL: 'http://localhost:3150/api/user',
  timeout: 5000,
  withCredentials:true,
  headers: {'X-Custom-Header': 'foobar'}
 });
export default USERAPI;