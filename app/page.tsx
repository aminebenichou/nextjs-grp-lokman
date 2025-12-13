'use client'
import { useEffect, useState } from "react";
import Button from "./components/addButton";
import ItemCard from "./components/itemCard";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter()
  const [data, setData] = useState([])

  const handleClick = ()=>{
    router.push("/new")

  }

  useEffect(()=>{
    fetch("http://localhost:3001/items")
    .then(res=>res.json())
    .then(data=>{
      setData(data)
      console.log(data)
    })
    .catch(err=>{
      console.error(err)
    })
  }, [])

  
  return (
    <div className="flex flex-col justify-center items-center w-full">
      <div className="w-1/2 mt-10">
        {
          data.map((item:any)=><ItemCard key={item.id} item={item} />)
        }
        
      </div>
      <br />
      <Button onClick={handleClick} className="bg-white cursor-pointer sticky" label="Add Item" />
    </div>
  );
}
