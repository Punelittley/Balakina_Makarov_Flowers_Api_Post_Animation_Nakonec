import { useState } from "react"; 
import Footer from "../components/Footer/Footer"
import Header from "../components/Header/Header"
import ClientsChoice from "./components/ClientsChoice/ClientsChoice"
import Customers from "./components/Customers/Customers"
import OnSale from "./components/OnSale/OnSale"
import Products from "./components/Products/Products"
import Title from "./components/Title/Title"
import AddProducts from "./components/AddProducts/AddProducts"
import ProductsList from "./components/ProductsList/ProductsList" 
import style from "./HomePage.module.css"

function HomePage() {
    const [refreshTrigger, setRefreshTrigger] = useState(0); 

    const handleProductCreated = () => {
        setRefreshTrigger(prev => prev + 1);
    };

    return (
        <>
            <div className={style.html}>
                <Header />
                <main className={style.main}>
                    <Title />
                    <Products/>
                    <ClientsChoice/>
                    <OnSale/>
                    <AddProducts onProductCreated={handleProductCreated} />
                    <ProductsList refreshTrigger={refreshTrigger} />
                    <Customers/>
                    <Footer/>
                </main>
            </div>
        </>
    )
}

export default HomePage