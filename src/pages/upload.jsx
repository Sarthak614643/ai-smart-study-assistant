import Navbar from "../components/Navbar";

export default function Upload() {
  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">
          Upload Notes
        </h1>

        <div className="bg-white p-6 rounded shadow w-96">
          <input type="file" className="mb-4" />

          <button className="bg-green-500 text-white px-4 py-2 rounded w-full">
            Upload
          </button>
        </div>
      </div>
    </>
  );
}