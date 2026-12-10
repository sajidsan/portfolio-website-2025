import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

interface ImagesSideBySideProps {
    /** Describe what the image shows; empty marks it decorative. */
    alt?: string
    imageUrl1: string
    imageUrl2: string
    imageUrl3: string

}


export default function ImagesSideBySide({
    alt = "",
    imageUrl1,
    imageUrl2,
    imageUrl3,
    

}: ImagesSideBySideProps) {
    return (
        
        <div className="case-wrap grid grid-cols-1 md:grid-cols-3 gap-4">
            <ScrollReveal
                delay={.1}
                >
                <img   
                    className="
                                pb-4
                                w-full h-full
                                hidden md:block
                                "
                    src={imageUrl1}
                    alt={alt}
                    
                /> 
            </ScrollReveal>
            <ScrollReveal
                delay={.6}
            >
                <img   
                    className="
                                pb-4
                                
                                w-full h-full
                                hidden md:block
                                "
                    src={imageUrl2}
                    alt={alt}
                    
                />  
            </ScrollReveal>
            <ScrollReveal
                delay={.8}
            >
                <img   
                    className="
                                pb-4
                                
                                w-full h-full
                                "
                    src={imageUrl3}
                    alt={alt}
                    
                />  
            </ScrollReveal>
        </div>    
        
    )
}
