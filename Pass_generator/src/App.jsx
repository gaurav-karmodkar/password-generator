import { useCallback, useState, useEffect, useRef } from 'react';

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null)
    const generatePassword = useCallback(() =>{
      
      let pass =""
      let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

      if(numberAllowed) str += '0123456789'
      if(charAllowed)   str += '!@#*$%^&()_+'
   
      for (let i =1; i < length; i++){
        const char = Math.floor(Math.random() * str.length + 1)
        pass += str.charAt(char)
      }

      setPassword(pass)
    }, [length, numberAllowed, charAllowed])

   useEffect(() =>{
      generatePassword()
   },[length, numberAllowed, charAllowed])

   const copyPassword = () =>{
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()
   }
  

  return (
    <>
      <div
        className="container d-flex justify-content-center align-items-center min-vh-100"
        style={{ backgroundColor: '#0f172a' }}
      >
        <div
          className="shadow rounded-3 p-4 w-100"
          style={{ maxWidth: '35rem', backgroundColor: '#2d3748' }}
        >
          <h2 className="text-center text-warning mb-4">Password Generator</h2>

          {/* Input and copy button */}
          <div className="input-group mb-4 shadow rounded-3 overflow-hidden">
            <input
              type="text"
              value={password}
              className="form-control"
              placeholder="Password"
              readOnly
              ref={passwordRef}
              style={{ backgroundColor: 'white' }}
            />
            <button 
              className="btn btn-primary"
                onClick={copyPassword}
               >copy</button>

            <button 
                 className="btn btn-warning"
                 onClick={generatePassword}
                 >Try Again</button>
          </div>

      
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
        
            <div className="d-flex align-items-center gap-2">
              <input
                type="range"
                min={6}
                max={100}
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="form-range"
                style={{ width: "100px", minWidth: "100px" }}
              />
              <label className="text-warning fw-bold text-end ">Length: {length}</label>
            </div>

        
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="numberCheck"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
              />
              <label className="form-check-label text-warning" htmlFor="numberCheck">
                Numbers
              </label>
            </div>

         
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="charCheck"
                defaultChecked={charAllowed}
                onChange={() => {
                  setCharAllowed((prev) => !prev)
                }}
              />
              <label className="form-check-label text-warning" htmlFor="charInput">
                Character
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
