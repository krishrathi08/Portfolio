import HoverImage from '../../components/HoverImage'
import ViewsTitle from '../../components/ViewsTitle'
import Helm from '../../components/SVGs/Helm'
import { useParallax } from 'react-scroll-parallax'

const Paragraph = ({ text }) => (
    <div data-aos="zoom-in-left" className='mk-myself-paragraph'>
        {text}
    </div>
)

const MySelf = ({ data: {
    heading,
    paragraphs,
    image,
} }) => {
    const { ref } = useParallax({
        speed: -20,
        easing: [1, 1.5, 0.5, 2],
        rotate: [0, (360 * 1)],
    });
    return (
        <div className='mk-myself'>
            <div
                ref={ref}
                className='mk-myself-settings-icon'>
                <Helm />
            </div>
            <div className='container'>
                <div
                    data-aos="fade-down-left"
                    className='mk-myself-container'>
                    <ViewsTitle
                        text={heading}
                    />
                    <div className='row justify-content-center'>
                        <div className='col-12 col-md-8'>
                            <div className=''>
                                {(paragraphs || []).map((text, i) => (
                                    <Paragraph
                                        key={i}
                                        text={text}
                                    />
                                ))}

                            </div>
                        </div>
                        <div className='col-12 col-md-4 mt-5 mt-md-0'>
                            <div
                                data-aos="zoom-in-right"
                                className='mk-myself-profile-wrapper d-flex justify-content-center'>
                                <HoverImage
                                    showFilter
                                    showBorder
                                    imageClassName='mk-myself-profile'
                                    parentClassName='mk-myself-profile-parent'
                                    src={image}
                                // layout="fill"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

MySelf.propTypes = {}

export default MySelf