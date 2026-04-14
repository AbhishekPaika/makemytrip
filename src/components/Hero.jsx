function Hero({ hero }) {
  return (
    <section style={{ backgroundImage: `url(${hero.image})` }}>
      <div>{hero.title}</div>
      <div>{hero.subTitle}</div>
    </section>
  );
}

export default Hero;
