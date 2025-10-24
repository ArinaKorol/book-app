import styled from '@emotion/styled'
const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 3px solid #6f73c0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  max-width: 370px;
  padding: 15px
`

const BookMain = styled.div`
  display: flex;
   gap: 15px;
`

const BookCover = styled.img`
height: 250px;
border-radius: 5px;
`

const BookInfo = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
  font-size: 1rem;
  font-weight: 500;
  justify-content: space-between
`

const BookDetails = styled.div`
display: flex;
flex-direction: row;
gap: 7px;
width: max-content;
`
const EditBtn = styled.button`
  width: fit-content;
`

const BookInfoText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

const BookNameOfDetail = styled.p`
  font-weight: 500
`
export function BookCard() {
    return <>
        <Card>
          <BookMain>
          <BookCover src="book1.jpg" alt="book"></BookCover>
          <BookInfo>
            <BookInfoText>
              <BookDetails>
                <BookNameOfDetail>Title:</BookNameOfDetail>
                <p>The Goldfinch</p>
              </BookDetails>
              <BookDetails>
                <BookNameOfDetail>Author:</BookNameOfDetail>
                <p>Donna Tartt</p>
              </BookDetails>
              <BookDetails >
                <BookNameOfDetail>Date:</BookNameOfDetail>
                <p>22/09/25</p>
              </BookDetails>
            </BookInfoText>
             <EditBtn>Edit info</EditBtn>
          </BookInfo>
          </BookMain>
         
        </Card>
    </>
}

