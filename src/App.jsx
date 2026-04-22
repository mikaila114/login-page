/*import { useEffect, useState } from "react";
import { Component } from "./Component";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function App() {
  const [password, setPasswords] = useState('');
  const [indecator, setIndecator] = useState('');
  const navigate = useNavigate();

  function inputChange(even) {
    setPasswords(even.target.value)
    if(password.trim().length < 8){
      setIndecator('This password is week, atlist 8 charactars!')
    }else {
      setIndecator('')
    }
  }

  function handleSignIn() {
   if(password.trim().length < 8){
    setIndecator('Please Try again!');
    console.log(password)
  }else {
      navigate("/home");
  }
  }

  return(
    <>
    <div className="login-page">
    <div className="heading-page">
    <h3>Sign In</h3>
    </div>

    <div className="form">
    <div className="first-input">
    <label>Username</label><br />
    <input type="text" /><br />
</div>
    <div className="second-input">
    <label>Password</label><br />
    <input className="second-input" type='text' onChange={inputChange}/> <br />
    </div>
    <p className="indecator">
   {indecator}
    </p>

    <a href="#">Forgot Password ?</a><br />

    <button onClick={handleSignIn} 
    href='Component'
    >Sign In</button><br />

    <p>Don't have an account yet ? <span>Sign Up</span></p>
    </div>
 </div>
    </>
  )
}
export default*/ 
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Component from "./Component";

function LoginPage() {
  const [password, setPasswords] = useState('');
  const [indecator, setIndecator] = useState('');
  const navigate = useNavigate();

  function inputChange(event) {
    const value = event.target.value;
    setPasswords(value);

    if (value.trim().length < 8) {
      setIndecator('This password is weak, at least 8 characters!');
    } else {
      setIndecator('');
    }
  }

  function handleSignIn() {
    if (password.trim().length < 8) {
      setIndecator('Please Try again!');
    } else {
      navigate("/home");
    }
  }

  return (
    <div className="login-page">
      <div className="heading-page">
        <h3>Sign In</h3>
      </div>

      <div className="form">
        <div className="first-input">
          <label>Username</label><br />
          <input type="text" /><br />
        </div>

        <div className="second-input">
          <label>Password</label><br />
          <input
            className="second-input"
            type="text"
            onChange={inputChange}
          />
          <br />
        </div>

        <p className="indecator">{indecator}</p>

        <a href="#">Forgot Password ?</a><br />

        <button onClick={handleSignIn}>
          Sign In
        </button><br />

        <p>Don't have an account yet ? <span>Sign Up</span></p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<Component />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

