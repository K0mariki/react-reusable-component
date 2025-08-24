import Button from "./Button/Button";

function Main() {
  return (
    <main className="component-showcase">
      <section className="component-group">
        <h2>Варианты кнопок</h2>
        <div className="component-card">
          <Button variant={"primary"}>Primary</Button>
          <Button variant={"secondary"}>Secondary</Button>
          <Button variant={"danger"}>Danger</Button>
          <Button variant={"gradient"}>Gradient</Button>
          <Button variant={"outline"}>Outline</Button>
        </div>
      </section>
      <section className="component-group">
        <h2>Размеры кнопок</h2>
        <div className="component-card">
          <Button size={"small"}>Small</Button>
          <Button size={"medium"}>Medium</Button>
          <Button size={"large"}>Large</Button>
        </div>
      </section>

      <section className="component-group">
        <h2>Состояния кнопок</h2>
        <div className="component-card">
          <Button>Default</Button>
          <Button isDisabled>Disabled</Button>
        </div>
      </section>

      <section className="component-group">
        <h2>Кнопка на всю ширину блока</h2>
        <div className="component-card">
          <Button fullWidth>Full Width</Button>
        </div>
      </section>
    </main>
  );
}

export default Main;
