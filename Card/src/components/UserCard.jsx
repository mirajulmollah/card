
import { FaYoutube, FaFacebook, FaInstagramSquare } from "react-icons/fa";
import { AiFillTwitterCircle } from "react-icons/ai";
import Button from './Button'
import { CiHeart } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
function UserCard() {
    return (
        <div className='shadow-2xl h-100 w-74 overflow-hidden rounded-2xl'>
            <div className='relative w-full h-[35%] bg-blue-500'>
                <img className='h-full rounded-full aspect-square absolute translate-x-1/2 translate-y-[30%] border-4 p-1 bg-white border-blue-500 ' src='https://images.unsplash.com/photo-1695927621677-ec96e048dce2?fm=jpg&q=60&w=3000&auto=format
                &fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFraW5nJTIwc2VsZmllfGVufDB8fDB8fHww' />
            </div>




            <div className='flex flex-col items-center pt-16 font-bold'>
                <h1>Mirajul Mollah</h1>
                <p>Full Stack Developer</p>
                <div className='flex gap-5 pt-1'>
                    <FaYoutube />
                    <FaFacebook />
                    <FaInstagramSquare />
                    <AiFillTwitterCircle />

                </div>


                <div className='flex gap-10 pt-8'>
                    <Button title="Subscribe" />
                    <Button title="Message" />
                </div>



                <div className="flex gap-4 pt-6 text-xl">
                    <div className="flex items-center" >
                        <CiHeart />
                        <span>60k</span>
                    </div>
                    <Line />
                    <div className="flex items-center">
                        <FiMessageCircle />
                        <span>220k</span>
                    </div>
                    <Line />
                    <div className="flex items-center">
                        <CiHeart />
                    <span>160k</span>
                    </div>

                </div>






            </div>
        </div>
    )
}

import React from 'react'

function Line() {
    return (
        <div className='bg-black h-6 w-px'></div>
    )
}


export default UserCard


