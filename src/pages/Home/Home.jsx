import UpperNav from '../../components/UpperNav'
import Carousel from '../../components/Carousel'
import AppNavbar from '../../components/AppNavbar'
import Products from '../../components/products/Products'
import JoinUsSection from '../../components/joinUsSection'

function Home() {
    return (
        <div>
            <UpperNav />
            <AppNavbar />
            <Carousel />
            <Products />
            <JoinUsSection />
        </div>
    )
}

export default Home
