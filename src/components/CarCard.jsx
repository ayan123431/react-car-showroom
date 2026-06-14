function CarCard(props) {

  return (
    <div className="card">

      <h3>{props.name}</h3>
      <p>Model: {props.model}</p>
      <p>Color: {props.color}</p>
      <p>Price: {props.price}</p>

    </div>
  );
}

export default CarCard;