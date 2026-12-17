import { IoWarningOutline } from "react-icons/io5";

const Error = ({ info, retry }) => {
  return (
    <div className="my-20">
      <div className="flex flex-col items-center gap-4 bg-red-500 text-white p-5 rounded-md max-w-md mx-auto text-center">
        <IoWarningOutline className="text-4xl" />
        <div>
          <h2 className="font-semibold text-lg">Üzgünüz bir sorun oluştu</h2>
          {info && <p className="text-sm mt-1 opacity-90">{info}</p>}
        </div>

        {retry && (
          <button
            onClick={retry}
            className="border border-white px-4 py-1.5 rounded hover:bg-white hover:text-red-500 transition font-medium"
          >
            Tekrar Dene
          </button>
        )}
      </div>
    </div>
  );
};

export default Error;
