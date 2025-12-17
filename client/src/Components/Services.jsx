import React from "react";
import {
  FaShippingFast,
  FaHeadset,
  FaExchangeAlt,
  FaWhatsapp,
} from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: <FaShippingFast size={40} />,
      title: "Zero-Fee Shipping",
      description: "Free Delivery Available Nationwide",
    },
    {
      icon: <FaExchangeAlt size={40} />,
      title: "Service Warranty",
      description: "Exchange Valid Within 3 Days of Purchase",
    },
    {
      icon: <FaHeadset size={40} />,
      title: "Friendly Support",
      description: "Respect Is Our First Priority. Feel Easy",
    },
    {
      icon: <FaWhatsapp size={40} />,
      title: "Instant Online Help",
      description: "Get Instant WhatsApp Replies Anytime",
    },
  ];

  return (
    <div className="container py-5">
      <h3 className="text-center mb-4 fw-semibold">Our Services</h3>
      <div className="row text-center">
        {services.map((service, index) => (
          <div key={index} className="col-12 col-md-6 col-lg-3 mb-4">
            <div className="p-3 border rounded h-100 d-flex flex-column align-items-center justify-content-center">
              <div className="mb-3 text-dark">{service.icon}</div>
              <h5 className="fw-bold">{service.title}</h5>
              <p className="text-muted">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
