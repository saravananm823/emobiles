import React from "react";
import { Link } from "react-router-dom"; 
import { motion } from "framer-motion";




const Productcard = ({ product }) => {

  
  
   
    return (
    <motion.div
      className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
      whileHover={{ scale: 1.05 }} // zoom effect on hover
      whileTap={{ scale: 0.97 }}   // small shrink on click
      initial={{ opacity: 0, y: 50 }} // fade + slide in
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="card h-100 shadow-sm"
        whileHover={{ boxShadow: "0px 8px 20px rgba(0,0,0,0.2)" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <motion.img
          src={product.images[0].image}
          alt={product.name}
          className="card-img-top"
          style={{
            height: "200px",
            objectFit: "contain",
            padding: "10px",
          }}
          whileHover={{ scale: 1.1, rotate: 2 }} // image zoom & tilt
          transition={{ duration: 0.4 }}
        />
        <div className="card-body text-center">
          <motion.h5
            className="card-title"
            whileHover={{ color: "#0d6efd" }} // title turns blue on hover
            transition={{ duration: 0.3 }}
          >
            {product.name}
          </motion.h5>
          <h6 className="card-subtitle mb-2 text-muted">{product.category}</h6>
          <p className="card-text">{product.description}</p>
          <p className="card-text fw-bold">₹ {product.price}</p>

          <motion.div whileHover={{ scale: 1.1 }}>
            <Link
              to={`/products/${product._id}`}
              className="btn btn-sm btn-primary"
            >
              View Details
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};
export default Productcard;
