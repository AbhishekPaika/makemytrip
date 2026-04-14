function About({ about }) {
  return (
    <section>
      <div>{about.title}</div>
      <div>{about.description}</div>
    </section>
  );
}

export default About;
