import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faMagnifyingGlass, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';

function UpperNav() {
    return (
        <div className='bg-warning container-fluid fixed-top uppernav'>
            <div className="container py-1">
                <div className="outerText  d-flex">
                    <div className="d-flex align-items-center justify-content-center gap-5">
                        <a href="#" className="contact d-flex align-items-center justify-content-center gap-2 text-decoration-none text-reset">
                            <FontAwesomeIcon icon={faPhone} /> +91 94788 97206
                        </a>
                        <a href="#" className="contact d-flex align-items-center justify-content-center gap-2 text-decoration-none text-reset">
                            <FontAwesomeIcon icon={faLocationDot} /> Anandpur sahib road, main bazar, Nangal, Bhanopli, Punjab 140133
                        </a>
                    </div>

                    <div className="d-flex align-items-center justify-content-center gap-4 ms-auto rightSideUpperNavSocialLinks">
                        <a href="#" className="contact d-flex align-items-center justify-content-center text-decoration-none text-reset">
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>
                        <a href="#" className="contact d-flex align-items-center justify-content-center text-decoration-none text-reset">
                            <FontAwesomeIcon icon={faYoutube} />
                        </a>
                        <a href="#" className="contact d-flex align-items-center justify-content-center text-decoration-none text-reset">
                            <FontAwesomeIcon icon={faMagnifyingGlass} />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UpperNav;
