
import './App.css'

function App() {

  return (
    <>
        <div className="form">
          <h1 className="mb-3 text-4xl">Registration Form</h1>
          <div className="mb-3 gap-3">
            <label htmlFor=""  > Name :</label>
            <input type="text" name='name' />
          </div>
          <div className="mb-3 gap-3">
            <label htmlFor=""  > Email :</label>
            <input type="text" name='email' />
          </div>
          <div className="mb-3 gap-3">
            <label htmlFor=""  > Password :</label>
            <input type="password" name='password' />
          </div>
          <div className="btn mb-3">
            <button type='submit'>Submit</button>
          </div>
        </div>
    </>
  )
}

export default App
