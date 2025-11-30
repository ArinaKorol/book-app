import { CreateBookModal } from "./modals/CreateBookModal";
import { useModal } from "../hooks/useModal";
import styled from "@emotion/styled";
import { observer } from "mobx-react-lite";
import { bookStore, type SortOption } from "./stores/bookStore";

const Filter = styled.section`
  padding: 1rem 1rem;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  justify-content: space-between;
  position: relative;
`;

const Buttons = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FilterTabs = styled.div`
  display: flex;
  gap: 8px;
`;

const Tab = styled.button<{ active: boolean }>`
  padding: 8px 16px;
  border: 1px solid ${props => props.active ? '#6f73c0' : '#3d3d3d'};
  background-color: ${props => props.active ? '#6f73c0' : 'transparent'};
  color: ${props => props.active ? '#ffffff' : '#b0b0b0'};
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;

  &:hover {
    border-color: #6f73c0;
    background-color: ${props => props.active ? '#5a5eaa' : 'rgba(111, 115, 192, 0.1)'};
  }
`;

const CreateButton = styled.button`
  padding: 8px 16px;
  background-color: #6f73c0;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #5a5eaa;
  }
`;

const SortAndSearchSection = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const SortSelect = styled.select`
  padding: 6px 12px;
  border: 1px solid #3d3d3d;
  border-radius: 6px;
  background-color: #2d2d2d;
  color: #e0e0e0;
  font-size: 0.9rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #6f73c0;
  }
`;

const BooksCounter = styled.span`
  color: #888;
  font-size: 0.85rem;
  margin-left: auto;
`;

const SortInfo = styled.span`
  color: #6f73c0;
  font-size: 0.85rem;
`;

export const Filters = observer(() => {
  const { currentModal, openModal, closeModal } = useModal();

  const handleAllBooksClick = () => {
    if (bookStore.showOnlyFavorites) {
      bookStore.toggleShowOnlyFavorites();
    }
  };

  const handleFavoriteClick = () => {
    if (!bookStore.showOnlyFavorites) {
      bookStore.toggleShowOnlyFavorites();
    }
  };

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    bookStore.setSortBy(event.target.value as SortOption);
  };

  const getBooksCountText = () => {
    const totalBooks = bookStore.userBooks.length;
    const favoriteBooks = bookStore.favoriteBooks.length;
    
    if (bookStore.showOnlyFavorites) {
      return `Показано ${favoriteBooks} из ${totalBooks} книг`;
    }
    return `Всего книг: ${totalBooks}`;
  };

  return (
    <>
      <Filter>
        <Buttons>
          <FilterTabs>
            <Tab 
              active={!bookStore.showOnlyFavorites}
              onClick={handleAllBooksClick}
            >
              Все книги
            </Tab>
            <Tab 
              active={bookStore.showOnlyFavorites}
              onClick={handleFavoriteClick}
            >
              Любимые
            </Tab>
          </FilterTabs>
          
          <CreateButton onClick={() => openModal("createBook")}>
            Создать книгу
          </CreateButton>
        </Buttons>

        <SortAndSearchSection>
          <SortSelect 
            title="sort by"
            value={bookStore.sortBy}
            onChange={handleSortChange}
          >
            <option value="title">По названию</option>
            <option value="author">По автору</option>
            <option value="description">По описанию</option>
            <option value="createdAt">По дате создания</option>
          </SortSelect>

          <SortInfo>
            {bookStore.sortDisplayName}
          </SortInfo>
          
          <BooksCounter>
            {getBooksCountText()}
          </BooksCounter>
        </SortAndSearchSection>
      </Filter>

      <CreateBookModal
        isOpen={currentModal === "createBook"}
        onClose={closeModal}
      />
    </>
  );
});