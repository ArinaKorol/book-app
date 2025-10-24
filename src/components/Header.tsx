import styled from '@emotion/styled'

const Header = styled.div`
  display: flex;
  width: 1280px;
  justify-content: space-between;
  align-items: center;
  align-content: space-between;
  font-size: 1.1rem;
`

const Logo = styled.img`
  height: 60px;
  gap: 10px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 5px;
  transition: background-color 0.3s;

  &:hover{
    background-color: rgba(52, 73, 94, 0.2);
  }
`
const Avatar = styled.img`
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
`
const PersonalAccount = styled.div`
  display: flex;
  align-items: center;
  height: 40px;
  gap: 10px;
  cursor: pointer;
  padding: 30px 20px;
  border-radius: 5px;
  transition: background-color 0.3s;
  &:hover{
    background-color: rgba(52, 73, 94, 0.2);
  }
`
const PersonalAccountInfo = styled.div`
display: flex;
  align-items: center;
`
interface HeaderProps {
  name: string;

}
  
export const HeaderComponent = (props: HeaderProps) => {
    return <>
        <Header>
            <a href="#" title="main-page">
                <Logo src="/logo-dark-theme.svg" alt="The Reading Room"></Logo>
            </a>
            <PersonalAccount>
                <Avatar src="/avatar-dark-theme.svg" alt="avatar"></Avatar>
            <PersonalAccountInfo>{props.name}</PersonalAccountInfo>
            </PersonalAccount>
        </Header>
     </>
}