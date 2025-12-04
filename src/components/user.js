import { useState } from "react";

const User = (props) => {
    const [count, setCount] = useState(0);
    const [count1, setCount1] = useState(1);
    return(
        <div className="User-Card">
            <h4>Count: {count} Count1: {count1}</h4>
            <h5>Name: {props.name}</h5>
            <h5>Address: AAA BBBB Fe Trail 000</h5>
            <h5>Profile Pic:Our React Js</h5>
            <h5>Age: {props.age}</h5>
            <h5>Industry: {props.industry}</h5>
        </div>
    )
}
export default User;