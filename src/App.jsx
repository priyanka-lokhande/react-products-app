


import React from 'react'
import Propsbasic from './Components/propsbasic';
import mobileimg from './assets/images/mobile.jpg';
import laptopimg from './assets/images/laptop.jpg';
import ipadimg from './assets/images/ipad.jpg';
import smartwatchimg from './assets/images/watch.jpg';
import moniterimg from './assets/images/moniter.jpg';
import spearkerimg from './assets/images/spaeker.jpg';
import powerbanlimg from './assets/images/powerbank.jpg';
import headphone from './assets/images/headphone.jpg';

const App = () => {
    const products = [
    { id: 1, title: "Mobile", price: 15000, image : mobileimg, buttontext:'Buy Now',category: "mobile",},
    { id: 2, title: "Laptop", price: 55000, image: laptopimg, buttontext:'Buy Now',category:"Laptop"},
    { id: 3, title: "ipad", price: 3000, image: ipadimg , buttontext:'Buy Now',category:"ipad"},
    {id:4,title:"smartwatch", price:1200, image:smartwatchimg, buttontext:'Buy Now',category:"smartwatch"},
       {id:5,title:"Moniter", price:9000, image:moniterimg, buttontext:'Buy Now',category:"Moniter"},
          {id:6,title:"spearker", price:10000, image:spearkerimg, buttontext:'Buy Now',category:"speaker"},
            
                {id:8,title:"powerbank", price:1000, image:powerbanlimg,buttontext:'Buy Now',category:"powebank"},
                   {id:4,title:"headphone", price:1200, image:headphone,buttontext:'Buy Now',category:"headphone"},

    

  ];
        
  return (
    <div >
      <h1 style={{textAlign:'center',fontSize:'50px',color:'red'}}>props-example</h1>
      <h3 style={{textAlign:'center',fontSize:'30px',color:'gray'}}>Product</h3>

      <div style={containerStyle}>
       {products.map((item)=>(
             <Propsbasic

             key={item.id}
             title ={item.title}
             price ={item.price}
             image ={item.image}
             buttontext={item.buttontext}
             category={item.category}
       
            />
        ))}
        </div>
 
  </div>
  )
}

export default App;

const containerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "50px",          
  padding: "24px",
  height: "80vh",
  overflowY: "auto",
  justifyItems: "center",
  
};
