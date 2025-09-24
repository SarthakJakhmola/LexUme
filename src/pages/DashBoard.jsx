import bg from '../assets/bg.png'
import { motion } from 'motion/react'
import axios from 'axios'
export default function DashBoard(){
    return(
        <motion.div style={{ backgroundImage: `url(${bg})` }} className=' h-screen w-screen text-[#ffffff] overflow-x-hidden flex flex-col items-center'>
            <motion.nav className='h-[10vh] w-[100%] flex justify-center items-center px-10 mb-5'>
                <motion.h1 className='text-4xl font-bold tracking-tight hover:cursor-pointer hover:scale-125 duration-500'>DashBoard</motion.h1>
            </motion.nav>
            <motion.div>
                <motion.h3 className='text-4xl font-bold tracking-tight'>Upload Your File</motion.h3>
                <motion.input type='file'/>
            </motion.div>
        </motion.div>
    )
}