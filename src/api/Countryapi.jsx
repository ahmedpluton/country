import React from 'react'
import axios from 'axios'

export const api = axios.create({
  baseURL: "https://restcountries.com/v3.1/all",
});

export const getallcontries=()=>{
return api.get('?fields=name,population,region,capital,flags')
}