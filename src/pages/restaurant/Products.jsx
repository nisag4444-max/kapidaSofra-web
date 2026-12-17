import { useEffect, useState } from "react";
import api from "../../api";
import { useParams } from "react-router-dom";
import Loader from "../../components/Loader";
import Error from "../../components/Error";
import { FaFire } from "react-icons/fa";
import Card from "./Card";

const Products = () => {
  const { id } = useParams();
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/products")
      .then((res) =>
        setProducts(
          res.data.filter((item) => String(item.restaurantId) === String(id))
        )
      )
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <Error info={error} />;

  if (!products) return <Loader />;

  if (products.length === 0) return <p>Restorant servis saatleri dışındadır</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <FaFire className="text-emerald-600" />
        Popüler
      </h2>

      <p className="text-gray-600">Restoranın en çok tercih edilen ürünleri</p>

      <div className="grid lg:grid-cols-2 gap-5 mt-4">
        {products.map((item) => (
          <Card key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
};

export default Products;