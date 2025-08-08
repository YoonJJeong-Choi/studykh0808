import React from 'react';
import styled from 'styled-components';
import Header from '../components/common/Header';
import Aside from '../components/common/Aside';
import Footer from '../components/common/Footer';
import BookInsert from '../components/book/BookInsert';
import BookList from '../components/book/BookList';
import { Route, Routes } from 'react-router-dom';

const LayoutDiv = styled('div')`
  width: 100vw;
  height: 100vh;
  display: grid;
  grid-template-rows: 150px 1fr 100px;
  grid-template-columns: 1fr;
  place-items: center center;
`;

const MainDiv = styled('div')`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-rows: 1fr;
  grid-template-columns: 100px 1fr 100px;
  place-items: center center;
`;

const MainLayout = () => {
  return (
    <LayoutDiv>
      <Header />
      <MainDiv>
        <Aside />
        <Routes>
          <Route path='book/insert' element={<BookInsert />} />
          <Route path='book/list' element={<BookList />} />
          <Route path='auth/member/mypage' element={<h1>마이페이지</h1>} />
        </Routes>
        <Aside />
      </MainDiv>
      <Footer />
    </LayoutDiv>
  );
};

export default MainLayout;
