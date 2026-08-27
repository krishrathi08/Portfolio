import { useEffect } from 'react';
import { getPalettes } from '../../utils/palettes';

const changeColors = (color) => {
    const root = document.documentElement;
    root.style.setProperty('--themeColor1', color.layer1);
    root.style.setProperty('--themeColor2', color.layer2);
    root.style.setProperty('--themeColor3', color.layer3);
    root.style.setProperty('--themeColor4', color.layer4);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta?.setAttribute && meta?.content !== color.layer2) {
        meta.setAttribute('content', color.layer2)
    }
}

const getColorIndex = () => {
    const height = window.innerHeight;
    const currentLocation = window.pageYOffset;
    const scrollPosition = currentLocation + (height / 2)
    const views = document.getElementsByClassName('view-element');
    let index = 0
    if (!views || views.length === 0) return index
    if (scrollPosition < views[0].scrollHeight) return index
    for (let i = 0; i < views.length; i++) {
        const current = views[i]
        const after = views[i + 1]
        if (!after) {
            index = i
            break
        }
        if (scrollPosition > current.offsetTop && scrollPosition < after?.offsetTop) {
            index = i
            break
        }
    }
    return index
}

const scrollColor = () => {
    const palettes = getPalettes()
    changeColors(palettes[getColorIndex()] || palettes[0])
}

function FullPageScroll() {
    useEffect(() => {
        window.addEventListener("scroll", scrollColor);
        scrollColor()
        return () => window.removeEventListener("scroll", scrollColor);
    }, []);

    return <div />
}

export default FullPageScroll;
