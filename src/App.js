import React from "react";
import "./App.css";
import UserCard from "./components/UserCard";
import Counter from "./components/Counter";
import GreetingForm from "./components/GreetingForm";
import UsersList from "./components/UsersList";

function App() {
  return (
    <div className="container">
      <h1>Introduction to React.js</h1>
      <p>Understanding props, state, and event handling in React.</p>

      <section>
        <h2>1. UserCard (Props)</h2>
        <UserCard name="Angel" course="BSc IT" email="angeln@gmail.com" />
        <UserCard name="Aisha" course="Diploma in CS" email="aisha@gmail.com" />
      </section>

      <section>
        <h2>2. Counter (useState & Events)</h2>
        <Counter />
      </section>

      <section>
        <h2>3. Greeting Form (State & Forms)</h2>
        <GreetingForm />
      </section>
      <section>
        <h2>4. Users List (Fetching Data & useEffect)</h2>
        <UsersList />
      </section>
    </div>
  );
}

export default App;

