import styled from "@emotion/styled";
import { observer } from "mobx-react-lite";
import { userStore } from "./stores/userStore";
import { Filters } from "./Filter";
import { Link, useNavigate } from "react-router-dom";

const HeaderComponent = styled.div`
  display: flex;
  flex-direction: column;
  width: 1280px;
  justify-content: space-between;
  align-content: space-between;
  font-size: 1.1rem;
  position: relative;
  padding-block: 10px;
  background-color: #161616;
  z-index: 100;
`;

const HeaderMain = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  align-content: space-between;
  font-size: 1.1rem;
  padding-block: 10px;
  background-color: #161616;
`;

const Logo = styled.img`
  height: 60px;
  gap: 10px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 5px;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgba(52, 73, 94, 0.2);
  }
`;

const Avatar = styled.img`
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PersonalAccount = styled.div`
  display: flex;
  align-items: center;
  height: 40px;
  gap: 10px;
  cursor: pointer;
  padding: 30px 20px;
  border-radius: 5px;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgba(52, 73, 94, 0.2);
  }
`;

const PersonalAccountInfo = styled.div`
  display: flex;
  align-items: center;
  color: #ffffff;
  font-weight: 500;
`;

const LoginButton = styled.button`
  background-color: #6f73c0;
  color: white;
  border: none;
  padding: 7px 14px;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #5a5eaa;
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const LogoutButton = styled.button`
  background-color: transparent;
  color: #ff6b6b;
  border: 1px solid #ff6b6b;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background-color: #ff6b6b;
    color: white;
  }
`;

const ProfileLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
  
  &:hover {
    text-decoration: none;
  }
`;

interface HeaderProps {
  onLoginClick?: () => void;
  onLogoutClick?: () => void;
}

export const Header = observer((props: HeaderProps) => {
  const { currentUser, isAuthenticated, logout } = userStore;
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    props.onLogoutClick?.();
  };

  const handleLogin = () => {
    props.onLoginClick?.();
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  return (
    <HeaderComponent>
      <HeaderMain>
        <Link to="/" title="main-page">
          <Logo src="/logo-dark-theme.svg" alt="The Reading Room" />
        </Link>

        <UserMenu>
          <PersonalAccount>
            <Avatar src="/avatar-dark-theme.svg" alt="avatar" />
            {isAuthenticated && currentUser ? (
              <>
                {/* Кликабельный профиль */}
                <ProfileLink to="/profile" onClick={handleProfileClick}>
                  <PersonalAccountInfo>
                    {currentUser.firstName} {currentUser.lastName}
                  </PersonalAccountInfo>
                </ProfileLink>

                <LogoutButton onClick={handleLogout}>Выйти</LogoutButton>
              </>
            ) : (
              <>
                <PersonalAccountInfo>{"Пользователь"}</PersonalAccountInfo>
                <LoginButton onClick={handleLogin}>Войти</LoginButton>
              </>
            )}
          </PersonalAccount>
        </UserMenu>
      </HeaderMain>
      <Filters />
    </HeaderComponent>
  );
});