import { Link } from "react-router-dom";
import { FaStar, FaClock } from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";

const Card = ({ restaurant }) => {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className="relative shadow rounded-lg overflow-hidden hover:bg-gray-200 hover:shadow-lg cursor-pointer transition"
    >
      <span className="bg-emerald-600 py-1 px-3 text-sm absolute end-1 top-2 rounded-md text-white">
        {restaurant.distance} km uzakta
      </span>

      <img
        className="w-full object-cover max-h-[300px] lg:h-[220px]"
        src={restaurant.photo}
        alt={restaurant.name}
      />

      <div className="p-3">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl md:text-xl font-semibold">
            {restaurant.name}
          </h3>

          <p className="flex items-center gap-2 text-emerald-600">
            <FaStar />
            {restaurant.rating}
          </p>
        </div>

        <p className="text-sm my-3 text-gray-500">
          <span>{restaurant.minPrice} TL minimum</span>
        </p>

        <div className="flex gap-4 justify-between items-center">
          <p className="flex items-center gap-2 font-semibold">
            <FaClock className="text-emerald-600" />
            <span className="text-gray-500">{restaurant.estimatedDelivery} dk.</span>
          </p>

          {restaurant.isDeliveryFree && (
            <p className="flex items-center gap-2 font-semibold">
              <MdDeliveryDining className="text-emerald-600 text-xl" />
              <span className="text-gray-500">Ücretsiz</span>
            </p>
          )}
        </div>
      </div> 
    </Link>
  );
};

export default Card;
