import { Component } from "react";
import Profile from "./components/Profile";
import ToggleButton from "./components/ToggleButton";
import Timer from "./components/Timer";
import mariaImg from "./images/maria.jpg";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Maria",
        bio: "Anime enthusiast, process engineering student and aspiring web developer.",
        imgSrc: mariaImg,
        profession: "Process Engineering student , Full Stack Web Developer",
      },
      shows: false,
    };
  }

  toggleProfile = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows } = this.state;

    return (
      <div
        style={{
          background: "linear-gradient(to bottom, #0b0c10, #1c1e22)",
          color: "#fff",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "40px",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        <h1
          style={{
            color: "#3992ebff",
            fontSize: "3rem",
            marginBottom: "20px",
            textShadow: "2px 2px 8px #000",
          }}
        >
          My Profile App
        </h1>

        <ToggleButton shows={shows} toggle={this.toggleProfile} />

        {shows && <Profile person={person} />}

        <Timer />
      </div>
    );
  }
}

export default App;
