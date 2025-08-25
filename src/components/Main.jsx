import Section from "./Section";
import Button from "./Button";

function Main() {
  return (
    <main className="component-showcase">
      <Section title="Варианты кнопок">
        <Button variant={"primary"}>Primary</Button>
        <Button variant={"secondary"}>Secondary</Button>
        <Button variant={"danger"}>Danger</Button>
        <Button variant={"gradient"}>Gradient</Button>
        <Button variant={"outline"}>Outline</Button>
      </Section>

      <Section title="Размеры кнопок">
        <Button size={"small"}>Small</Button>
        <Button size={"medium"}>Medium</Button>
        <Button size={"large"}>Large</Button>
      </Section>

      <Section title="Состояния кнопок">
        <Button>Default</Button>
        <Button isDisabled>Disabled</Button>
      </Section>
      
      <Section title="Кнопка на всю ширину блока">
        <Button fullWidth>Full Width</Button>
      </Section>
    </main>
  );
}

export default Main;
