import PropTypes from "prop-types";
import "./style.css"

Button.propTypes = {
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  variant: PropTypes.oneOf([
    "primary",
    "secondary",
    "danger",
    "outline",
    "gradient",
  ]),
  isDisabled: PropTypes.bool,
  onClick: PropTypes.func,
  fullWidth: PropTypes.bool,
};

function Button({
  children = "Text",
  size = "medium",
  variant = "primary",
  fullWidth = false,
  isDisabled = false,
  onClick,
}) {
  return (
    <button
      className={`button ${variant} ${size} ${isDisabled ? "disabled" : ""} ${
        fullWidth ? "full-width" : ""
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
