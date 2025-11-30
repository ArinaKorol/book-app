// components/ProgressBar.tsx
import React from 'react';
import styled from '@emotion/styled';
import { observer } from 'mobx-react-lite';
import { bookStore } from './stores/bookStore';

const ProgressContainer = styled.div`
  background-color: #2d2d2d;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #3d3d3d;
`;

const ProgressHeader = styled.h3`
  color: #ffffff;
  margin: 0 0 16px 0;
  font-size: 1.1rem;
`;

const ProgressStats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  color: #b0b0b0;
  font-size: 0.9rem;
`;

const ProgressBarWrapper = styled.div`
  width: 100%;
  height: 12px;
  background-color: #3d3d3d;
  border-radius: 6px;
  overflow: hidden;
`;

const ProgressFill = styled.div<{ progress: number }>`
  height: 100%;
  background: linear-gradient(90deg, #6f73c0, #8a6fc0);
  border-radius: 6px;
  width: ${props => props.progress}%;
  transition: width 0.5s ease-in-out;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    animation: shimmer 2s infinite;
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

const ProgressDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 16px;
  color: #888;
  font-size: 0.85rem;
`;

const DetailItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #3d3d3d;
`;

export const ProgressBar = observer(() => {
  const { userBooks, readBooks, unreadBooks, readingProgress, totalReadPages } = bookStore;
  
  if (userBooks.length === 0) {
    return (
      <ProgressContainer>
        <ProgressHeader>Прогресс чтения</ProgressHeader>
        <div style={{ color: '#888', textAlign: 'center' }}>
          Добавьте книги, чтобы отслеживать прогресс
        </div>
      </ProgressContainer>
    );
  }

  const totalPages = userBooks.reduce((total, book) => total + book.pages, 0);
  const averagePages = Math.round(totalPages / userBooks.length);

  return (
    <ProgressContainer>
      <ProgressHeader>Прогресс чтения</ProgressHeader>
      
      <ProgressStats>
        <span>Прочитано: {readBooks.length} из {userBooks.length}</span>
        <span>{readingProgress}%</span>
      </ProgressStats>
      
      <ProgressBarWrapper>
        <ProgressFill progress={readingProgress} />
      </ProgressBarWrapper>
      
      <ProgressDetails>
        <DetailItem>
          <span>Прочитано:</span>
          <span>{readBooks.length}</span>
        </DetailItem>
        <DetailItem>
          <span>Осталось:</span>
          <span>{unreadBooks.length}</span>
        </DetailItem>
        <DetailItem>
          <span>Страниц прочитано:</span>
          <span>{totalReadPages}</span>
        </DetailItem>
        <DetailItem>
          <span>Средний объем:</span>
          <span>{averagePages} стр.</span>
        </DetailItem>
      </ProgressDetails>
    </ProgressContainer>
  );
});