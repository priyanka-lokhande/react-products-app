import React from 'react'

const Propsbasic = ({title,price,image,buttontext}) => {
  return (
    <div >
    
      <div style={cardStyle}>

       <img src={image} alt={title} style={imgStyle} />
        <h1>{title}</h1>
        <p>{price}</p>
        <button style={btnStyle}>{buttontext}</button>

      </div>
</div>
    
  )
}
const cardStyle = {
  width: "250px",
  border: "1px solid #ccc",
  padding: "16px",
  borderRadius: "8px",
  textAlign: "center",
};

const btnStyle = {
  backgroundColor: "blue",
  color: "white",
  padding: "8px",
  border: "none",
  cursor: "pointer",
};
const imgStyle = {
  width: "100%",
  height: "250px",
  objectFit: "cover",
  borderRadius: "6px",
};
export default Propsbasic;
