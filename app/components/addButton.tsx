'use client'
import { Loader2 } from "lucide-react";

interface btnParams {
    label: string
    className?: string
    isLoading?: boolean
    onClick: ()=>void
}

export default function Button(params:btnParams) {

    if (params.isLoading){
        return (
        <button onClick={params.onClick}  className={params.className + ' ' + 'w-fit px-5 py-3 rounded-full border-none  hover:bg-gray-100 text-black'}>
             {params.isLoading ? <span className="flex items-center justify-center">
                <Loader2 className="animate-spin mr-5" /> 
                <p>
                    Loading
                </p>
             </span>   : params.label }
        </button>
    );
    }

    return (
        <button onClick={params.onClick} className={params.className + ' ' + 'w-full px-5 py-3 fixed bottom-0  border-none  text-black'}>
            {params.label}
        </button>
    );

}