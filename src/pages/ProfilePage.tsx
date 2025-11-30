import styled from '@emotion/styled';
import { observer } from 'mobx-react-lite';
import { Header } from "../components/Header";
import { RegistrationModal } from "../components/modals/RegistrationModal";
import { useModal } from "../hooks/useModal";
import { AuthModalsManager } from "../components/modals/AutoModalManager";
import { userStore } from '../components/stores/userStore'; 
import { bookStore } from '../components/stores/bookStore';
import { ProgressBar } from "../components/ProgressBar";

const ProfileContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  min-height: 80vh;
`;

const ProfileHeader = styled.div`
  background-color: #2d2d2d;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  border: 1px solid #3d3d3d;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
`;

const Avatar = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
`;

const UserDetails = styled.div`
  flex: 1;
`;

const UserName = styled.h1`
  margin: 0 0 8px 0;
  color: #ffffff;
  font-size: 1.8rem;
`;

const UserEmail = styled.p`
  margin: 0;
  color: #b0b0b0;
  font-size: 1.1rem;
`;

const RegistrationDate = styled.p`
  margin: 8px 0 0 0;
  color: #888;
  font-size: 0.9rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  background-color: #3d3d3d;
  padding: 25px;
  border-radius: 12px;
  text-align: center;
  border: 1px solid #4d4d4d;
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #6f73c0;
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: bold;
  color: #6f73c0;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  color: #b0b0b0;
  font-size: 1rem;
`;

const Section = styled.section`
  background-color: #2d2d2d;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 20px;
  border: 1px solid #3d3d3d;
`;

const SectionTitle = styled.h2`
  color: #ffffff;
  margin: 0 0 20px 0;
  font-size: 1.4rem;
  border-bottom: 2px solid #6f73c0;
  padding-bottom: 10px;
`;

const BookList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const BookItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: #3d3d3d;
  border-radius: 8px;
  border-left: 4px solid #6f73c0;
`;

const BookTitle = styled.span`
  color: #ffffff;
  font-weight: 500;
`;

const BookMeta = styled.span`
  color: #b0b0b0;
  font-size: 0.9rem;
`;

const EmptyMessage = styled.div`
  text-align: center;
  color: #888;
  padding: 40px;
  font-style: italic;
`;

const ProgressSection = styled.div`
  margin-bottom: 30px;
`;

export const ProfilePage = observer(() => {
  const { currentModal, openModal, closeModal } = useModal();
  const { currentUser, isAuthenticated } = userStore;
  const { userBooks, readBooks, favoriteBooks, totalReadPages, readingProgress } = bookStore;

  if (!isAuthenticated || !currentUser) {
    return (
      <>
        <Header />
        <AuthModalsManager />
        <ProfileContainer>
          <EmptyMessage>
            Пожалуйста, войдите в систему для просмотра профиля
          </EmptyMessage>
        </ProfileContainer>
        <RegistrationModal
          isOpen={currentModal === "register"}
          onClose={closeModal}
        />
      </>
    );
  }

  // Получаем последние 5 книг
  const recentBooks = userBooks.slice(0, 5);
  const favoriteBooksList = favoriteBooks.slice(0, 5);

  return (
    <>
      <Header />
      <AuthModalsManager />
      
      <ProfileContainer>
        {/* Основная информация о пользователе */}
        <ProfileHeader>
          <UserInfo>
            <Avatar src="/avatar-dark-theme.svg" alt="Аватар пользователя" />
            <UserDetails>
              <UserName>
                {currentUser.firstName} {currentUser.lastName}
              </UserName>
              <UserEmail>{currentUser.email}</UserEmail>
              <RegistrationDate>
                Зарегистрирован: {new Date(currentUser.createdAt).toLocaleDateString('ru-RU')}
              </RegistrationDate>
            </UserDetails>
          </UserInfo>
        </ProfileHeader>

        {/* Прогресс-бар */}
        <ProgressSection>
          <ProgressBar />
        </ProgressSection>

        {/* Статистика */}
        <StatsGrid>
          <StatCard>
            <StatNumber>{userBooks.length}</StatNumber>
            <StatLabel>Всего книг</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{readBooks.length}</StatNumber>
            <StatLabel>Прочитано</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{favoriteBooks.length}</StatNumber>
            <StatLabel>Любимых книг</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{readingProgress}%</StatNumber>
            <StatLabel>Прогресс чтения</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{totalReadPages}</StatNumber>
            <StatLabel>Страниц прочитано</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>
              {userBooks.length > 0 
                ? Math.round(userBooks.reduce((sum, book) => sum + book.pages, 0) / userBooks.length)
                : 0
              }
            </StatNumber>
            <StatLabel>Средний объем книги</StatLabel>
          </StatCard>
        </StatsGrid>

        {/* Последние добавленные книги */}
        <Section>
          <SectionTitle>Последние добавленные книги</SectionTitle>
          {recentBooks.length > 0 ? (
            <BookList>
              {recentBooks.map(book => (
                <BookItem key={book.id}>
                  <div>
                    <BookTitle>{book.title}</BookTitle>
                    <div style={{ color: '#888', fontSize: '0.85rem', marginTop: '4px' }}>
                      {book.author} • {book.year} • {book.pages} стр.
                    </div>
                  </div>
                  <BookMeta>
                    {book.isRead ? '✅ Прочитана' : '📖 В процессе'}
                    {book.isFavorite && ' • ⭐ Любимая'}
                  </BookMeta>
                </BookItem>
              ))}
            </BookList>
          ) : (
            <EmptyMessage>Нет добавленных книг</EmptyMessage>
          )}
        </Section>

        {/* Любимые книги */}
        <Section>
          <SectionTitle>Любимые книги</SectionTitle>
          {favoriteBooksList.length > 0 ? (
            <BookList>
              {favoriteBooksList.map(book => (
                <BookItem key={book.id} style={{ borderLeftColor: '#ffd700' }}>
                  <div>
                    <BookTitle>{book.title}</BookTitle>
                    <div style={{ color: '#888', fontSize: '0.85rem', marginTop: '4px' }}>
                      {book.author} • {book.year}
                    </div>
                  </div>
                  <BookMeta>
                    {book.isRead ? '✅ Прочитана' : '📖 В процессе'}
                  </BookMeta>
                </BookItem>
              ))}
            </BookList>
          ) : (
            <EmptyMessage>Нет любимых книг</EmptyMessage>
          )}
        </Section>

        {/* Кнопка регистрации (для демонстрации) */}
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button 
            onClick={() => openModal("register")}
            style={{
              backgroundColor: '#6f73c0',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Тест: Открыть регистрацию
          </button>
        </div>
      </ProfileContainer>

      <RegistrationModal
        isOpen={currentModal === "register"}
        onClose={closeModal}
      />
    </>
  );
});