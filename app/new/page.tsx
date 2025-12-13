'use client'
import { useState } from "react";
import Button from "../components/addButton";
import { useRouter } from "next/navigation";

export default function(){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const router = useRouter()

    const handleSubmit = (e:any)=>{
        e.preventDefault()

        console.log(`Title: ${title}, Description: ${description}`)
        if (title === "" || description === ""){
            setError("Please fill in all fields")
            return
        }

        fetch("/api/create-item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({title, description})
        }).then(res=>res.json()).then(data=>{
            console.log(data)
            setTitle("")
            setDescription("")
            
        }).catch(err=>{
            console.error(err)
            alert("Error adding item")
        })
        router.back()
    }

    return(
        <div className="bg-white h-[100vh] flex flex-col justify-center items-center">
            {error && <p className="text-red-500">{error}</p>}
            <form action="" className="flex flex-col justify-center items-center">
                <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} className="border-2 border-gray-500 p-2 m-5 text-black rounded-xl" placeholder="Title" />
                <input type="text" value={description} onChange={(e)=>setDescription(e.target.value)} className="border-2 border-gray-500 p-2 m-5 text-black rounded-xl" placeholder="Description" />
                <Button label="Add" className="w-full bg-black hover:bg-gray-800 text-white" onClick={handleSubmit} />
            </form>
        </div>
    )
}

