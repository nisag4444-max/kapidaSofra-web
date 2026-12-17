import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/Loader";
import Error from "../../components/Error";
import Warning from "./Warning";
import Card from "./Card";
import OrderBox from "./OrderBox";
import { getBasket } from "../../redux/actions/basketActions";

const Cart = () => {
  const { cart, isLoading, error } = useSelector((store) => store.cartReducer);
  const dispatch = useDispatch();

  const retry = () => dispatch(getBasket());

  return (
    <div className="container">
      <h1 className="text-2xl font-bold mb-5">SEPET</h1>

      <div className="grid md:grid-cols-[1fr_300px] gap-4">
        <div>
          {isLoading ? (
            <Loader />
          ) : error ? (
            <Error info={error} retry={retry} />
          ) : cart.length === 0 ? (
            <Warning />
          ) : (
            cart.map((item) => <Card key={item.id} product={item} />)
          )}
        </div>

        {!isLoading && !error && cart.length > 0 && <OrderBox cart={cart} />}
      </div>
    </div>
  );
};

export default Cart;
