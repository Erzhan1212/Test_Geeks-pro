import { useEffect, useState } from "react";
import Carts from "./components/Carts";

function App() {
  const [user, setUser] = useState([]);
  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon/ ")
      .then((res) => res.json())
      .then((data) => setUser(data.res))
      .catch((err) => console.error(err));
  }, []);
  return (
    <>
      <Carts users={user} />
    </>
  );
}

export default App;
