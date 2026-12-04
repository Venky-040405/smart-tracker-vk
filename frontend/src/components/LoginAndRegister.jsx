import React from 'react'

const LoginAndRegister = (props) => {
  return (
    <>
    <div className="container">
        <div className="title">
            <h1 className="title1">
                smart tracking system
            </h1>
        </div>
        <div className="login">
            {props.usable ? 
            <div>
                <div className="titlelogin"><h1>Register</h1></div>
                <form onSubmit={props.handleRegister}>
                <input 
                type="text" 
                placeholder='username' 
                className='input'
                value={props.name}
                onChange={(e)=>{props.setName(e.target.value)}}
                />
                <input 
                type="password" 
                placeholder='password' 
                className='input'
                value={props.password}
                onChange={(e)=>{props.setPassword(e.target.value)}}
                />
                <button className='btn' type='submit' >Register</button>
                <h4>already have an <em onClick={()=>{props.setUsable(false)}}>account?</em></h4>
            </form>
            
            </div>
            :
            <div>
                <div className="titlelogin"><h1>Login</h1></div>
                <form onSubmit={props.handleLogin}>
                <input type="text" 
                placeholder='username' 
                className='input'
                value={props.name}
                onChange={(e)=>{props.setName(e.target.value)}}
                />
                <input type="password" 
                placeholder='password' 
                className='input'
                value={props.password}
                onChange={(e)=>{props.setPassword(e.target.value)}}
                />
                <button className='btn' type="submit">Login</button>
                <h4>you don`t have an <em onClick={()=> {props.setUsable(true)}}>account?</em></h4>
                </form>
            </div>
            }
        </div>
        <div className={props.error === "" ? "none" : "error"}>
            <p>{props.error}</p>
        </div>
    </div>
    </>
  )
}

export default LoginAndRegister;