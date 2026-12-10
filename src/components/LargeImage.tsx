import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { clsx } from 'clsx'

interface LargeImageProps {
    /** Describe what the image shows; empty marks it decorative. */
    alt?: string
    imageUrl: string
    variant?: 'default' | 'rounded'

}

const variantStyles = {
    default: 'rounded-none',
    rounded: 'rounded-none',
}

export default function LargeImage({
    alt = "",
    imageUrl,
    variant= 'default'

    

}: LargeImageProps) {
    return (
        <ScrollReveal>
        <div className="case-wrap pb-4 overflow-hidden">
            <img   
                className={clsx(" block w-full h-full object-cover border-neutral-200", variantStyles[variant])}
                src={imageUrl}
                alt={alt}
                
            />  
        </div>
        </ScrollReveal>
    )
}

