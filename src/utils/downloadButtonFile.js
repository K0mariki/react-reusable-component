import JSZip from "jszip";

export default async () => {
  const code = `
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
      className={\`button \${variant} \${size} \${isDisabled ? "disabled" : ""} \${
        fullWidth ? "full-width" : ""
      }\`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;

  `;

  const style = `
  .button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  text-transform: uppercase;
}

/* Размеры кнопок */
.button.small {
  font-size: 0.8rem;
  padding: 8px 16px;
}

.button.medium {
  font-size: 1rem;
  padding: 10px 20px;
}

.button.large {
  font-size: 1.2rem;
  padding: 12px 24px;
}

/* Варианты кнопок */
.button.primary {
  background-color: #50fa7b;
  color: #282a36;
  box-shadow: 0 4px 8px rgba(80, 250, 123, 0.3);
}

.button.primary:hover {
  background-color: #1fca47;
}

.button.secondary {
  background-color: #69bcf3;
  color: #282a36;
  box-shadow: 0 4px 8px rgba(139, 233, 253, 0.3);
}

.button.secondary:hover {
  background-color: #5d8ef8;
}

.button.danger {
  background-color: #ff5555;
  color: #f8f8f2;
  box-shadow: 0 4px 8px rgba(255, 85, 85, 0.3);
}

.button.danger:hover {
  background-color: #fa1c1c;
}

.button.gradient {
  background: linear-gradient(to left, #c020f1, #8633e4, #c020f1);
  background-size: 200%;
  color: white;
  box-shadow: 0 4px 8px rgba(120, 115, 245, 0.3);
  transition: 0.5s ease;
}

.button.gradient:hover {
  background-position: right;
}

.button.outline {
  background: transparent;
  color: #e0e0e0;
  border: 2px solid #e0e0e0;
  box-shadow: none;
}

.button.outline:hover {
  color: #282a36;
  border-color: transparent;
  background-color: #e26d1f;
}

/* Состояние отключенной кнопки */
.button.disabled {
  background-color: #444;
  color: #888888;
  cursor: not-allowed;
  box-shadow: none;
}

.button.disabled:hover {
  transform: none;
}

/* Полная ширина */
.button.full-width {
  width: 100%;
}

.button.full-width:hover {
  transform: unset;
}`;

  function saveFile(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "file-name";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  const zip = new JSZip();
  const blobCode = new Blob([code], { type: "text/javascript" });
  const blobStyle = new Blob([style], { type: "text/css" });
  zip.file("Button.jsx", blobCode);
  zip.file("style.css", blobStyle);
  const content = await zip.generateAsync({ type: "blob" });
  const contentUrl = URL.createObjectURL(content);
  saveFile(contentUrl, "Button.zip");
};
