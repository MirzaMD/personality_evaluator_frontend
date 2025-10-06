"use client"
import { easeIn, motion, Variants } from "framer-motion"
import React from "react"

interface Tdata{
    question:string,
    ans:string,
    setAns: React.Dispatch<React.SetStateAction<string>>
}
export function Card({question,ans,setAns}:Tdata){
    const fromTop:Variants={
        hide:{opacity:0, y:80},
        show:{opacity:1, y:0,
            transition:{
                ease:easeIn,
                duration:0.5,
            }
        }
    }
    const fromBottom:Variants={
        hide:{opacity:0, y:-80},
        show:{opacity:1, y:0,
            transition:{
                ease:easeIn,
                duration:0.5,
            }
        }
    }
    return(
        <div className={`w-full flex flex-col justify-center items-center gap-y-4 `}>
            <motion.label 
            variants={fromTop}
            initial="hide"
            animate="show"
            className={`text-sm sm:text-3xl text-stone-200 font-serif font-light m-4 cursor-pointer`}
            htmlFor={question} style={{textShadow:`2px 2px 2px black`}}>
                {question}
            </motion.label>
            <motion.textarea
            id={question}
             variants={fromBottom}
            initial="hide"
            animate="show"
            value = {ans}
            onChange={(e)=>setAns(e.target.value)}
            className={`text-sm sm:text-xl font-serif text-stone-50 border-2 border-[white]
                rounded-lg w-[90%] active:border-white py-4 bg-[#ffffff18]`}
            placeholder={"answer the question"}    
            style={{boxShadow:`4px 4px 4px aqua`,
                    textShadow:`1px 1px 1px black`
                    }}/>
        </div>    
    )
}