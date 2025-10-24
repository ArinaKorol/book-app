import {BookCard}  from '../components/Book'
import { HeaderComponent } from '../components/Header'
import { Filters } from '../components/Filter'
// import {CreateBookModal} from '../components/modals/CreateBookModal'
import { RegistrationModal } from '../components/modals/RegistrationModal'
import '../App.css'
import { useModal } from '../context'
import { SomeExistingComponent } from '../components/btn'
export const HomePage = () => {
    const { openModal } = useModal();
    return (
        <>
            <HeaderComponent name="sdfaasdfasdfasdfffffsd"></HeaderComponent>
            <SomeExistingComponent/>
            <Filters />
              <main>
                <div className='sort-and-search-section'>
                <select title="sort by">
                    <option value="option1">Option 1</option>
                    <option value="option2">Option 2</option>
                    <option value="option3">Option 3</option>
                </select>
                <div className='search-block'>
                  <input placeholder='Write your text...' className='search-input'></input>
                </div>
                </div>
                <section className='book-cards'>
                  <BookCard/>
                  <BookCard/>
                  <BookCard/>
                  <BookCard/>
                  <BookCard/>
                  <BookCard/>
                  <BookCard/>
                  <BookCard/>
                </section>
              </main>
              <footer>
                  <button>Change Theme</button>
              </footer>
              {/* <CreateBookModal /> */}
              <RegistrationModal/>
              <button onClick={openModal}>Зарегистрироваться</button>
        </>
    )
}