import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

interface ImagesSideBySideProps {
    /** Describe what the image shows; empty marks it decorative. */
    alt?: string
    imageUrl1: string
    imageUrl2: string

}


export default function ImagesSideBySide({
    alt = "",
    imageUrl1,
    imageUrl2,
    

}: ImagesSideBySideProps) {
    return (
        <ScrollReveal>
        <div className="case-wrap flex flex-col md:flex-row overflow-hidden space-x-8">
            <img   
                className="
                            pb-4
                            block
                            w-full h-full sm:w-1/2 object-cover
                            "
                src={imageUrl1}
                alt={alt}
                
            /> 
            <img   
                className="
                            pb-4
                            block
                            w-full h-full sm:w-1/2 object-cover
                            "
                src={imageUrl2}
                alt={alt}
                
            />  
        </div>    
        </ScrollReveal>
    )
}