const Input = ({ value, onChange, placeholder }) => {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="max-w-1/2 flex flex-wrap gap-4 mb-3 p-2 border rounded"
    />
  );
};

export default Input;