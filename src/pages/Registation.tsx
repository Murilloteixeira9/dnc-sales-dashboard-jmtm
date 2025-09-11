import styled from 'styled-components'


const RegistationArea = styled.div`
    background: #white;
`

const RegistationImage = styled.div`
    background-image: url(/login-image.svg);
    bacground-size: cover;
    height: 100vh;
    width: 50vw;
`

function Registation() {


  return (
    <>
      <RegistationArea>Registation</RegistationArea>
      <RegistationImage/>
    </>
  )
}

export default Registation
