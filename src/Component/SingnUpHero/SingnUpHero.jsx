
import { useState,React } from "react"
import { FiMail } from "react-icons/fi"
import { FaGoogle, FaFacebook } from "react-icons/fa"
import "./SingnUpHero.css"
import { FcGoogle } from "react-icons/fc"

export default function SignUpHero() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Submitting email:", email)
    // Add your form submission logic here
  }

  return (
   <div className="SingnUpHero">
     <div className='container'>
      <h1 className='title'>Sign Up for Free</h1>

      <form onSubmit={handleSubmit}>
        <div className='inputWrapper'>
          <span className='inputIcon'>
            <FiMail />
          </span>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='input'
          />
        </div>

        <button type="submit" className='primaryButton'>
          Start earning now
        </button>
      </form>

      <div className='divider'>
        <span>OR</span>
      </div>

      <button className='googleButton'>
        <FcGoogle  />
        Sign Up with Google
      </button>

      <button className='facebookButton'>
        <FaFacebook />
        Sign Up with Facebook
      </button>

      <div className='counter'>
        <span>58588+ sign ups in the past 24 hours</span>
      </div>
    </div>
   </div>
  )
}
