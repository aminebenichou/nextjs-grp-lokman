"use client"
import { useState } from "react"

export default function ItemCard() {
    const [isChecked, setIsChecked] = useState(false)

    return (
        <div className="bg-white p-3 w-fit text-black flex 
        items-center rounded-md m-10">
            <input onChange={() => setIsChecked(!isChecked)}
                type="checkbox" className="mr-5" />
            <p
                style={isChecked ? {
                    textDecoration: 'line-through',
                    color: 'gray'
                } : { textDecoration: 'none' }}>
                Lorem ipsum dolor sit amet.</p>
        </div>
    )
}