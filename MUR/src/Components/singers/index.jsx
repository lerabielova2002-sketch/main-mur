import "./Singer.css";
import { Link } from "react-router";
function Singer({name, img, years, city ,discription, href, id}) {
  return (
    <div className="singer">
      <Link to={"/singer/" + id}>
      {/* <img height={250} width={250} src={img} alt="" /> */}
      <div style={{backgroundImage: `url(${img})`, width: "250px", height: "250px", backgroundSize: "cover"}}>
        
      </div>
     </Link>
      
      <div className="discription">
        <h2 className="name">{name}</h2>
        <div className="helper"> 
        <span className="years">{years}років</span>
        <span>{city}</span>
        </div>
        <p>{discription}</p>
        <a className="href" href={href}>Підпишись</a>
      </div>
    </div>
       
  );
}

export default Singer;
