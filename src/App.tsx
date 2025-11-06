import "./App.css";
import Description from "./components/Description";
import ProfileSections from "./components/ProfileSections";

function App() {
  return (
    <>
      {/* передавать в виде пропсов (получать сюда из констант и userProfile и sections) */}
      <Description />
      <ProfileSections />
    </>
  );
}

export default App;
