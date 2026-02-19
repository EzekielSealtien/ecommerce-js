import Produit from "./Produit";

const ProductsGrid = ({ products, loadCart }) => {
  return (
    <>
      <div className="products-grid">
        {products.map((product) => {
          return (
            <Produit key={product.id} product={product} loadCart={loadCart} />
          );
        })}
      </div>
    </>
  );
};

export default ProductsGrid;
