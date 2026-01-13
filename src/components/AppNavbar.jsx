import Container from 'react-bootstrap/Container';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import '../App.css'

function AppNavbar() {
    return (
        <Navbar expand="lg" className="bg-dark fixed-top navbar-offset-top">
            <Container>
                <Navbar.Brand href="#home" className='mainLogo'>SoodCCTV</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" className='bg-light' />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto ms-auto gap-4">
                        <Nav.Link href="#home" className='text-light2'>Home</Nav.Link>
                        <Nav.Link href="#link" className='text-light2'>Pages</Nav.Link>
                        <Nav.Link href="#link" className='text-light2'>Services</Nav.Link>
                        <Nav.Link href="#link" className='text-light2'>Projects</Nav.Link>
                        <Nav.Link href="#link" className='text-light2'>Blog</Nav.Link>
                        <Nav.Link href="#link" className='text-light2'>Contact us</Nav.Link>
                        <Nav.Link href="#" className='text-light2'><FontAwesomeIcon icon={faWhatsapp} className='me-2' />Chat with us</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default AppNavbar;
