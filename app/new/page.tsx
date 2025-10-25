'use client'
import Button from "../components/addButton";

export default function(){
    return(
        <div className="bg-white h-[100vh] flex justify-center items-center">
            <form action="" className="flex flex-col justify-center items-center">
                <input type="text" className="border-2 border-gray-500 p-2 m-5 text-black rounded-xl" placeholder="Title" />
                <input type="text" className="border-2 border-gray-500 p-2 m-5 text-black rounded-xl" placeholder="Description" />
                <Button label="Add" className="w-full bg-black hover:bg-gray-800 text-white" onClick={()=>{}} />
            </form>
        </div>
    )
}