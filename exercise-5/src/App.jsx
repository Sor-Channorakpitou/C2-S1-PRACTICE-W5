import ABOUT_ANIMAL from "./data.js"
import Card from "./components/Card";

function App() {
  return <>
    {/* Your code  here */}
    <div className="container">
      {ABOUT_ANIMAL.map((animal) => (
        <Card props={animal} />
      ))}
    </div>
  </>;

}

export default App;
