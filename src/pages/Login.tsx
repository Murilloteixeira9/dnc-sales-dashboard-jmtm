import styled from 'styled-components'


const LoginArea = styled.div`
    background: #white;
`

const LoginImage = styled.div`
    background-image: url(/login-image.svg);
    bacground-size: cover;
    height: 100vh;
    width: 50vw;
`

function Login() {


  return (
    <>
      <LoginArea>Login</LoginArea>
      <LoginImage/>
    </>
  )
}

export default Login
