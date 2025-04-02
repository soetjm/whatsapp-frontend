export default function AuthInput({ 
  name, 
  type, 
  placeholder, 
  register, 
  error 
}) {
  // A helper function to render error messages
  const renderError = (error) => error && <p className="text-red-400">{error}</p>;

  // Helper function to create the input field
  const renderInput = () => (
    <input
      className="w-full dark:bg-dark_bg_3 text-base py-2 px-4 rounded-lg outline-none"
      type={type}
      placeholder={placeholder}
      {...register(name)}
    />
  );

  return (
    <div className="mt-8 content-center dark:text-dark_text_1 space-y-1">
      <label htmlFor={name} className="text-sm font-bold tracking-wide">
        {placeholder}
      </label>
      {renderInput()}
      {renderError(error)}
    </div>
  );
}
