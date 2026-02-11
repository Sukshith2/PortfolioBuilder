const Input = ({ value, onChange, placeholder }) => {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full mb-3 p-2 border rounded"
    />
  );
};

export default Input;