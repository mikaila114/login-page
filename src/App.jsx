import { useRef, useState } from "react"

function App() {
  const [passwords, setPasswords] = useState('');
  const [indecator, setIndecator] = useState('')
  const password = useRef();
  const para = useRef();

  function handleSignIn() {
    setIndecator('This password is week, atlist 8 charactars!')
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
    <input className="second-input" type="text" ref={password} onChange={(e) => setPasswords(e.target.value)}/> <br />
    </div>
    <p className="indecator" ref={para}>
     {passwords.trim().length < 8 ? indecator : ''}
    </p>

    <a href="#">Forgot Password ?</a><br />

    <button onClick={handleSignIn}>Sign In</button><br />

    <p>Don't have an account yet ? <span>Sign Up</span></p>
    </div>
 </div>
    </>
  )
}
export default App