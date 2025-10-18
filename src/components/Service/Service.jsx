// export default function Service() {
//     return(
//         <li></li>
//     )
// }

export default function Service({ service }) {
    return (
      <li className="service-item">
        {/* <h4>{service.name}</h4> */}
        <p>{service.serviceType} - {service.description}</p>
        <p>Duration: {service.duration} min</p>
        <p>Price: {service.price} BYN</p>
      </li>
    );
  }
  