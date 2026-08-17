import { ImageIcon } from "@phosphor-icons/react"
import type { ReactNode } from "react"

export interface CardProps{
    icone: ReactNode,
    titulo: string,
    imageUrl?: string
}

function Card({icone, titulo, imageUrl}: CardProps) {
  return (
    /*Container do Card */
    <div className=" flex flex-col bg-white border border-slate-200 rounded-lg
    cursor-pointer">

        {/*Imagem do card */}

        <div className="w-full h-48 bg-slate-100 flex
        items-center justify-center overflow-hidden
        ">

            {
                imageUrl ? (
                    <img src={imageUrl}
                    alt={titulo}
                    className="w-full h-full object-cover"/>
                ) : (
                    <ImageIcon
                    size={48}
                    className="text-slate-400"/>
                )
            }


        </div>

        {/*Icone + texto do card */}

        <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2">
                <span className="text-blue-700">
                    {icone}
                </span>
                <h3 className="text-xl font-semibold text bg-white">
                    {titulo}
                </h3>
            </div>
        </div>

    </div>
  )
}

export default Card