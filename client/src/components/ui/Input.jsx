import React, { forwardRef } from 'react';

const Input = forwardRef(({ label, id, name, type = 'text', placeholder, error, className = '', ...props }, ref) => {
    return (
        <div className={className}>
            {label && (
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={id}>
                    {label}
                </label>
            )}
            <input
                type={type}
                id={id}
                name={name}
                ref={ref}
                className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${error ? 'border-red-500' : ''}`}
                placeholder={placeholder}
                {...props}
            />
            {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
