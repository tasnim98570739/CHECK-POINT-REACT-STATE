import React from 'react';
import './App.css';
class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "A passionate software developer with 5 years of experience in web development. Love working with React and building amazing user interfaces.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Software Developer"
      },
      shows: false,
      mountTime: new Date(),
      timeSinceMount: 0
    };
  }

  // Toggle show state
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  // Component lifecycle methods
  componentDidMount() {
    // Set up interval to update time since mount
    this.interval = setInterval(() => {
      const currentTime = new Date();
      const timeDiff = Math.floor((currentTime - this.state.mountTime) / 1000); // in seconds
      this.setState({
        timeSinceMount: timeDiff
      });
    }, 1000);
  }

  componentWillUnmount() {
    // Clean up the interval when component unmounts
    clearInterval(this.interval);
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile App</h1>
          
          {/* Time since mount display */}
          <div className="time-display">
            <p>Time since component mounted: {timeSinceMount} seconds</p>
          </div>

          {/* Toggle button */}
          <button onClick={this.toggleShow} className="toggle-btn">
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {/* Person profile */}
          {shows && (
            <div className="profile-card">
              <div className="profile-image">
                <img src={person.imgSrc} alt={person.fullName} />
              </div>
              <div className="profile-info">
                <h2>{person.fullName}</h2>
                <p className="profession">{person.profession}</p>
                <p className="bio">{person.bio}</p>
              </div>
            </div>
          )}
        </header>
      </div>
    );
  }
}


export default App;
