import SideBar from '../Components/SideBar';
import ProductList from '../Components/ProductList';
import "./Home.css";


const Home = () => {
    return (
        <>
            <div className='home'>
                <SideBar />
                <ProductList />
            </div>
        </>
    )
}

export default Home