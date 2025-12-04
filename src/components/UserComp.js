import UserContext from "../utils/UserContext"
import { Component } from "react";

//Render Phase
//Parent constructor
//Parent Render
//Child Constructor
//Child Render
//Commit Phase
//React Update DOM and Difs

//Child componentDidMount // to use an API calls...
//Parent componentDidMount

{
  /* Constructor Invoked
    Render Invoked
    Dummy Data Binded
    componentDidMount invoked
    Fetch Data Invoked
    setState Invoked
    Render
    UI updated
    ComponentDidUpdate Inovked
    */
}

class UserComp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userInfo: {
        name: "Dummy User",
        Profile: "Dummy",
        id: 0,
        location: "DummyCity",
      },
      login: "SudhakarGarikipati",
    };
    this.searchtxt = "";
  }

  async componentDidMount() {
    const userInfo = await fetch(
      "https://api.github.com/users/" + this.state.login
    );
    const json = await userInfo.json();
    this.setState({
      userInfo: json,
    });
  }

  //Invoked on set state
  async componentDidUpdate() {
    console.log("Did updated invoked...");
  }

  render() {
    return (
      <div className="border-2 border-solid border-b-gray-600 w-full px-4 ">
        <input
          className="border-2 border-b-blue-500 border-solid rounded-bg mx-4 my-1 px-4 py-1"
          type="text"
          id="txtLogin"
          onChange={(event) => {
            this.searchtxt = event.target.value;
          }}
        />
        <button
          className="bg-blue-600 text-white rounded-bg mx-4 my-1 px-4 py-1"
          onClick={() => {
            this.setState({
              login: this.searchtxt,
            });
          }}
        >
          Search
        </button>
        <h5>Name: {this.state.userInfo.name}</h5>
        <h5>Profile :{this.state.userInfo.login}</h5>
        <h5>Id: {this.state.userInfo.id}</h5>
        <h5>Location: {this.state.userInfo.location}</h5>
        <div className="flex">
          Logged In User: 
          <UserContext.Consumer>
          {(data)=><h5>{ data.loginName}</h5>}
          </UserContext.Consumer>
        </div>
      </div>
    );
  }
}

export default UserComp;
