const Input = ({ type, placeholder, value, onChange, name, label }) => {
  return (
    <div className="mb-6">
      {label && (
        <label className="block text-gray-700 text-sm font-semibold mb-2 transition-colors duration-200 hover:text-blue-600">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight transition-all duration-200 
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:border-blue-300
        placeholder:text-gray-400 bg-white"
      />
    </div>
  );
};

export default Input;