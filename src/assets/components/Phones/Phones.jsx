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
  return <div></div>;
};

export default Phones;