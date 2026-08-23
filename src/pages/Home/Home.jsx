import Navbar from "../../layouts/Navbar"
import Footer from "../../layouts/Footer"
import Hero from "../../components/home/Hero";
import Products from "../../components/home/Products";
import WhyChooseUs from "../../components/home/WhyChooseUs";

const Home = () => {
    return(
        <>
            <div className="max-w-7xl mx-auto">
                <Navbar />
                <Hero />
                <Products />
                <WhyChooseUs />
                <Footer />
            </div>
            
        </>
    )
        
}

export default Home;