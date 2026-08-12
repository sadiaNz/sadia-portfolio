// ======================================================
// Reusable Button Component
//
// Props:
// - children : What appears inside the button.
// - variant  : Controls the button style.
//
// Example:
// <Button>View My Work</Button>
//
// <Button variant="outline">
//   Download Resume
// </Button>
// ======================================================

function Button({ children, variant = "primary" }) {

    // Default (primary) button style
    let buttonStyle = `
      bg-blue-600
      hover:bg-blue-700
      text-white
      px-6
      py-3
      rounded-xl
      font-semibold
      transition-colors
      duration-300
    `;
  
    // If variant="outline", replace the style
    if (variant === "outline") {
      buttonStyle = `
        border
        border-slate-500
        text-white
        px-6
        py-3
        rounded-xl
        hover:bg-slate-800
        transition-colors
        duration-300
      `;
    }
  
    return (
      <button className={buttonStyle}>
        {children}
      </button>
    );
  }
  
  export default Button;