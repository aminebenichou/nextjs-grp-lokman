'use client'
import { useState } from "react";
import Button from "./components/addButton";
import ItemCard from "./components/itemCard";
import { useRouter  } from "next/navigation";

export default function Home() {

  const router = useRouter()

  const handleClick = ()=>{
    console.log("Hello");
    router.push("/new")

  }


  return (
    <div className="flex flex-col justify-center items-center">
      <div>
        <ItemCard />
      </div>
      <Button onClick={handleClick} className="bg-white cursor-pointer" label="Add Item" />
    </div>
  );
}
