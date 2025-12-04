import { Component } from "react";
import User from "./user";
import UserComp from "./UserComp";

class AboutUs extends Component {
  constructor(props) {
    super(props);
    console.log("Parent constructor...!");
  }

  componentDidMount(){
    console.log("Parent component mount...!")
  }

  render() {
    console.log("Parent render...!");
    return (
      <div className="home">
        <h1>About Us - HUNGRY JAWS</h1>
        <p>
          <b>Who We Are</b>
          At Hungry Jaws, we believe that great food should be just a tap away.
          Whether you're craving comfort food, exploring new cuisines, or
          planning a group meal, we make it easy to discover, book, and enjoy
          your favorite dishes—anytime, anywhere.
        </p>
        <p>
          <b>Our Mission</b>
          To connect food lovers with the best local restaurants, cloud
          kitchens, and culinary experiences—seamlessly and reliably. We’re here
          to simplify your dining decisions and make every meal memorable.
        </p>
        <div>
          <b>What We Offer</b>
          <ul>
            <li>🍽️ Instant Table Booking at top-rated restaurants</li>
            <li>📦 Pre-order & Pickup for busy schedules</li>
            <li>🚚 Real-time Delivery Tracking</li>
            <li>💳 Secure Payments & Exclusive Deals</li>
            <li>🌟 Curated Recommendations based on your taste</li>
          </ul>
        </div>
        <p>
          <b>Our Story</b>
          Founded by a team of foodies and tech enthusiasts, Hungry Jaws was
          born out of a simple idea: make dining out (or in) effortless. We
          started with a few restaurants and a big dream—and today, we’re proud
          to serve thousands of happy customers across country.
        </p>
        <p>
          <b>Join Us</b>
          Whether you're a hungry customer, foody or a passionate restaurant
          owner, we invite you to be part of our journey. Let’s redefine how the
          world eats—one booking at a time
        </p>
        {/*<User name="Sudhakar" age="45" industry="Technology"/>
      <UserComp name="Sudhakar" age="45" industry="Technology"/>*/}
      <UserComp /> 
      </div>
    );
  }
}

export default AboutUs;
