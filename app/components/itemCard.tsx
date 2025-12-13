"use client"
import { Trash } from "lucide-react"
import { useEffect, useState } from "react"

export default function ItemCard({ item }: { item: any }) {
    const [isChecked, setIsChecked] = useState(false)
    const [toggleDelete, setToggleDelete] = useState(false)
    const [isHidden, setIsHidden] = useState(false)

    useEffect(() => {

        fetch("/api/update-item", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: item.id, isChecked })
        }).then(res => res.json())
            .then(data => {
                console.log(data)
            })
            .catch(err => {
                console.error(err)
                alert("Error updating item")
            })
    }, [isChecked])

    function handleDelete() {
        
        fetch(`/api/delete-item/${item.id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        }).then((res) => {
            console.log('item_deleted')
            setIsHidden(true)
        })
        
    }
    
    if (isHidden) {
        return (<div></div>)
    } else {
        
        return (
            <div className="bg-white p-3 text-black flex 
            items-center rounded-md m-10 w-full justify-between">
            <div className="flex">

                <input onChange={() => setIsChecked(!isChecked)}
                    type="checkbox" className="mr-5 " />
                <div>
                    <p
                        style={isChecked ? {
                            textDecoration: 'line-through',
                            color: 'gray'
                        } : { textDecoration: 'none' }}>
                        {item.title}</p>

                    <p className="text-gray-600" style={isChecked ? {
                        textDecoration: 'line-through',
                        
                    } : { textDecoration: 'none' }}>
                        {item.description}</p>
                </div>
            </div>
            <div>
                <Trash onClick={handleDelete} className="text-red-500" />
            </div>
        </div>
    )
}
}