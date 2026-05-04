import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";
import Propuesta from "../../components/Propuesta";
import SlideCard from "../../components/SlideCard";
import PromoLayout from "../../components/PromoLayout";
import { DUMMY_PRODUCTS } from "../../dummy/dummy-products";

function HomePage() {
  return (
    <>
      <NavBar />
      
      <main className="container">
        <Propuesta 
          titulo="¡El verdadero sabor de la calle!"
          descripcion="Ingredientes frescos, pan crujiente y porciones contundentes porque hacemos cada pedido al momento y porque sabemos que cuando aprieta el hambre, hay que comer algo weno...    pero weno weno."
          bannerImg={null}
        />

        <PromoLayout />

        <h2 style={{ textAlign: 'center', color: '#ff9800', margin: '40px 0 20px' }}>
          Nuestro Menú Principal
        </h2>

        <div className="products-grid">
          {DUMMY_PRODUCTS.map((producto) => (
            <SlideCard 
              key={producto.id} 
              item={producto} 
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default HomePage;