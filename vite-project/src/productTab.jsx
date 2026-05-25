import product from "./product.jsx";


function productTab(){
  let options =["hi-tech","durable","fast"];
  let option2 ={a:"hi-tech",b:"durable",c:"fast"};
  return (
    <>
    <product title="phone" price={3000} features={options} features2={option2}/>
    <product title="laptop" price={40000}/>
    <product title="pen" price={1}/>
    </>
  );
}
export default productTab;