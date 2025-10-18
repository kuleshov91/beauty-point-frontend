// import Service from '../Service/Service'
// import './Services.css'
// // import { fetchServices } from '../service/FetchServices'

// export default function Services(services) {

//     console.log(services)

//     return(
//         <div id="services-container">
//             <ul>
//                 <Service />
//                 <Service />
//                 <Service />
//                 <Service />
//                 <Service />
//             </ul>
//         </div>
//     )
// }

import Service from '../Service/Service';
import './Services.css';

export default function Services({ services }) {
  if (!services || services.length === 0) {
    return <div id="services-container">No services available.</div>;
  }

  return (
    <div id="services-container">
      <ul>
        {services.map((service, index) => (
          <Service key={index} service={service} />
        ))}
      </ul>
    </div>
  );
}
