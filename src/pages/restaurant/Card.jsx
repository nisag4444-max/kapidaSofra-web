import { FaPlus } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { createItem, updateItem } from "../../redux/actions/basketActions";

const Card = ({ product }) => {
  const { cart } = useSelector((store) => store.cartReducer);
  const dispatch = useDispatch();

  const found = cart.find(
    (i) => i.productId === product.id || i.id === product.id
  );

  const handleAdd = () => {
    found
      ? dispatch(updateItem(found.id, found.amount + 1))
      : dispatch(createItem(product));
  };

  return (
    <div className="grid grid-cols-[1fr_115px] gap-3 border shadow p-3 rounded-lg hover:bg-emerald-100 hover:scale-[1.02] cursor-pointer transition duration-300">
      <div className="flex flex-col justify-between">
        <div>
          <h1 className="text-xl font-semibold">{product.title}</h1>
          <p className="text-gray-500 my-1">{product.desc}</p>
        </div>

        <p className="text-lg font-semibold">{product.price} ₺</p>
      </div>

      <div className="relative">
        <img
          src={product.photo}
          alt={product.title}
          className="rounded-md object-cover w-full h-full"
        />

        <button
          onClick={handleAdd}
          className="absolute end-2 bottom-2 bg-white rounded-full hover:bg-emerald-100 size-8 grid place-items-center font-bold"
        >
          {found ? <span>{found.amount}</span> : <FaPlus />}
        </button>
      </div>
    </div>
  );
};

export default Card;
