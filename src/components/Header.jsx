import PropTypes from "prop-types";
import downloadButtonFile from "./../utils/downloadButtonFile";

Header.propTypes = {
  toggleInstructions: PropTypes.func,
  showInstructions: PropTypes.bool,
};

function Header({ toggleInstructions, showInstructions }) {
  return (
    <header className="app-header">
      <h1>UI библиотека компонентов кнопки</h1>
      <p>Изучите повторно используемые и настраиваемые компоненты</p>
      <div className="header-buttons">
        <button className="accordion-button" onClick={toggleInstructions}>
          {showInstructions ? "Скрыть инструкцию" : "Показать инструкцию"}
        </button>
        <button onClick={downloadButtonFile} className="download-button">
          Скачать Button.js
        </button>
      </div>
    </header>
  );
}

export default Header;
