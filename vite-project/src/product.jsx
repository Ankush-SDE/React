import"./product.css"
function product({title,price,features}){
  const list =features.map((feature)=><li>(feature)</li>);
  return (
    <div className="product">
      <h3>(title)</h3>
      <h5>price:{price}</h5>
      {price > 30000 ?<p>"Discount of 5%"</p>: <a href="/">Get Discount</a>}
      
    </div>
  );

}
export default product;