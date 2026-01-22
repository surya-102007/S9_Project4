import { Link } from "react-router-dom"
import "../components/styles.css"

function Contact() {
  return (
    <div>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/Contact">Contact</Link>
        <br></br>
      </div>
      <div class="main">
        <img src="pic,png.jpg" alt="Contact" style={{ width: "100%", height: "300px" }} />
        <div>
          <h3>Contact</h3>
          <p>Name: A . Surya Prakash </p>
          <p>ID: 2500031008 </p>
          <p>Program: B.tech</p>
          <p>Branch:CSE </p>
          <p>Email: suryaprakasha788@gmail.com</p>
          <p>Phone No:9247101135</p>
          <p>github: https://github.com/surya-102007 </p>
        </div>
      </div>

    </div>
  )
}

export default Contact