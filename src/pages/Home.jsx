import { easeIn, motion, spring } from 'motion/react'
import bg from '../assets/bg.png'
import { useNavigate } from 'react-router-dom'
export default function Home(){
    const navigate = useNavigate()
    const handleClick = ()=>{
        navigate("/dashboard")
    }
    return(
        <motion.div style={{ backgroundImage: `url(${bg})` }} className='h-screen w-screen text-[#ffffff] flex flex-col justify-center items-center overflow-hidden'>
            <motion.div className='heading text-5xl font-bold tracking-tight flex flex-col items-center' initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.1,stiffness:50,damping:18,type:spring}}>
                <motion.h1 >Lexume — Illuminate the Code:</motion.h1>
                <motion.h1> From Tokens to Meaning.</motion.h1>
            </motion.div>
            <motion.button onClick={handleClick} initial={{opacity:0}} animate={{opacity:1}} className="bg-[#4954fd] text-2xl p-3 mt-2 rounded-3xl hover:cursor-pointer hover:bg-[#414dd8] mb-5">Get Started</motion.button>
        </motion.div>
    )
}