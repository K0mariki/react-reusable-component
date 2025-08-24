import PropTypes from "prop-types";

Instruction.propTypes = {
  showInstructions: PropTypes.bool,
};

function Instruction({ showInstructions }) {
  return (
    <div className={`app-instructions ${showInstructions ? "open" : ""}`}>
      <h3>Как использовать</h3>
      <p>Чтобы использовать эти компоненты в вашем проекте:</p>
      <ol>
        <li>
          Импортируйте компонент:{" "}
          <code>{`import Button from './Button';`}</code>
        </li>
        <li>Изменяйте компонент с помощью props значений:</li>
      </ol>
      <table>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>children</code>
            </td>
            <td>node</td>
            <td>
              <code>string</code>
            </td>
            <td>
              Содержимое, отображаемое внутри кнопки (текст, иконки, тэги).
            </td>
          </tr>
          <tr>
            <td>
              <code>size</code>
            </td>
            <td>string</td>
            <td>
              <code>&quot;medium&quot;</code>
            </td>
            <td>
              Размеры кнопок: <code>&quot;small&quot;</code>,{" "}
              <code>&quot;medium&quot;</code> или <code>&quot;large&quot;</code>
              .
            </td>
          </tr>
          <tr>
            <td>
              <code>variant</code>
            </td>
            <td>string</td>
            <td>
              <code>&quot;primary&quot;</code>
            </td>
            <td>
              Стили кнопок: <code>&quot;primary&quot;</code>,{" "}
              <code>&quot;secondary&quot;</code>,{" "}
              <code>&quot;danger&quot;</code>, <code>&quot;outline&quot;</code>{" "}
              или <code>&quot;gradient&quot;</code>.
            </td>
          </tr>
          <tr>
            <td>
              <code>isDisabled</code>
            </td>
            <td>boolean</td>
            <td>
              <code>false</code>
            </td>
            <td>
              Добавляет для кнопки состояние disables <code>true</code>.
            </td>
          </tr>
          <tr>
            <td>
              <code>fullWidth</code>
            </td>
            <td>boolean</td>
            <td>
              <code>false</code>
            </td>
            <td>
              Растягивает кнопку на 100% ширину контейнера{" "}
              <code>true</code>.
            </td>
          </tr>
          <tr>
            <td>
              <code>onClick</code>
            </td>
            <td>function</td>
            <td>
              <code>null</code>
            </td>
            <td>Callback function используемая при нажатии на кнопку.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Пример использования:{" "}
        <code>{`<Button size="large" variant="gradient" isDisabled>Click Me</Button>`}</code>
      </p>
    </div>
  );
}

export default Instruction;
