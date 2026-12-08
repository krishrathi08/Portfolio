import { useEffect, useState } from 'react'

const TopScrolledBar = () => {

    const [scrolled, setScrolled] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const innerHeight = window.innerHeight;
            const height = window?.document?.documentElement?.scrollHeight;
            const currentLocation = window.pageYOffset;
            const scrolled = (currentLocation/(height-innerHeight))*100 || 0;
            setScrolled(scrolled)
        }
        window.addEventListener("scroll", handleScroll);
        handleScroll()
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className='mk-top-scrolled'>
            <div className='mk-top-scrolled-highlight'
            style={{
                transform: `translateX(${-100 + scrolled}%)`
            }}
             />
        </div>
    )
}

TopScrolledBar.propTypes = {}

export default TopScrolledBar