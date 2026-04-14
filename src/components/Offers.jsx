import api from "../api";

function Offers({ offers, setOffers }) {
  const handleDelete = (id) => {
    api
      .delete(`/content/${id}`)
      .then(() => {
        setOffers(offers.filter((offer) => offer._id !== id));
        alert("Offer Deleted");
      })
      .catch((error) => {
        alert(error.response?.data?.message);
      });
  };

  return (
    <section>
      <h2>Offers</h2>
      {offers.map((offer) => (
        <div key={offer._id}>
          <div>{offer.title}</div>
          <div>{offer.description}</div>
          <button onClick={() => handleDelete(offer._id)}>Delete</button>
        </div>
      ))}
    </section>
  );
}

export default Offers;
