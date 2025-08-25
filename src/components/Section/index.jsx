import PropTypes from "prop-types";
import "./style.css"

Section.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
};

function Section({ title, children }) {
  return (
    <section className="component-group">
      <h2>{title}</h2>
      <div className="component-card">{children}</div>
    </section>
  );
}

export default Section;
