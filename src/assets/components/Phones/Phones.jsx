import axios from "axios";
import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { RotatingTriangles } from 'react-loader-spinner'

const Phones = () => {
  const [phones, setPhones] = useState([]);
  const[isLoading,setIsLoading] = useState(true)
  console.log(phones);

  useEffect(() => {
    setTimeout(() => {
        axios
      .get("https://openapi.programming-hero.com/api/phones?search=iphone")
      .then((data) => {
        const phones = data.data.data;
        const fakeData = phones.map((phone) => {
          const newObj = {
            name: phone.phone_name,
            price: parseInt(phone.slug.split("-")[1]),
          };
          return newObj;
        });
        setPhones(fakeData);
    });
    setIsLoading(false);  
}, 2000);
  }, []);
  return <div></div>;
};

export default Phones;