import { Component } from "react";

class Timer extends Component {
  constructor(props) {
    super(props);
    this.state = { seconds: 0 };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({ seconds: prev.seconds + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return (
      <p
        style={{
          marginTop: "25px",
          color: "#66fcf1",
          fontSize: "1rem",
          fontWeight: "500",
          textShadow: "1px 1px 3px #000",
        }}
      >
        ⏱ Time since component mounted: {this.state.seconds} seconds
      </p>
    );
  }
}

export default Timer;
