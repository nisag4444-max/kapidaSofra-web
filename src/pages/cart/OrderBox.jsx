const OrderBox = ({ cart }) => {
  const totalAmount = cart.reduce((total, i) => total + i.amount, 0);
  const totalPrice = cart.reduce((total, i) => total + i.amount * i.price, 0);

  return (
    <div className="p-5 rounded-md border h-fit">
      <h2 className="font-semibold text-xl">Sipariş Detayları</h2>

      <p className="flex items-center gap-2 my-4">
        <span className="text-gray-600">Ürün Adedi:</span>
        <span className="text-lg font-bold text-emerald-600">{totalAmount}</span>
      </p>

      <p className="flex items-center gap-2 my-4">
        <span className="text-gray-600">Toplam Fiyat:</span>
        <span className="text-lg font-bold text-emerald-600">
          {totalPrice.toFixed(2)}$
        </span>
      </p>

      <button className="bg-emerald-600 p-1 px-3 rounded-md text-white hover:bg-emerald-500 transition">
        Siparişi Onayla
      </button>
    </div>
  );
};

export default OrderBox;
