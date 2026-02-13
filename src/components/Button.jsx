import React from 'react'

const Button = ({ type="button", onClick, children, variant="primary" }) => {

const baseStyle= "px-4 py-2 rounded font-medium transition-colors duration-300"
const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-200 text-black hover:bg-gray-300",
    success: "bg-green-500 text-white hover:bg-green-600"
};

  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]}`} >
        {children}  
    </button>
  )
}

export default Button
