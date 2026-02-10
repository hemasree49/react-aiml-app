import { Component } from "react";
import "./App.css";
class App extends Component {
  //initializing the state
  state = {
    count: 0,
  };

  inc = () => {
    this.setState({ count: this.state.count + 1 });
  };
  dec = () => {
    this.setState({ count: this.state.count - 1 });
  };
  rst = () => {
    this.setState({ count: 0 });
  };

  //updates UI
  render() {
    return (
      <>
        <div className="flexCont">
          <h1>Count: {this.state.count}</h1>
          <div>
            <button className="btn" onClick={this.inc}>
              Incrememt{" "}
            </button>

            <button className="btn" onClick={this.dec}>
              Decrememt
            </button>
            <button className="btn" onClick={this.rst}>
              Reset
            </button>
          </div>
        </div>
      </>
    );
  }
}
export default App;
