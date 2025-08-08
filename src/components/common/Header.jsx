import React from 'react';
import { styled } from '@mui/material/styles';
import { Link } from 'react-router-dom';

const StyledDiv = styled('div')`
  width: 100vw;
  height: 150px;
  border: 3px solid black;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const StyledNav = styled('nav')`
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  width: 100%;
  height: 100%;
  background-color: black;
  & > a {
    color: white;
    font-size: 1.5em;
    font-weight: 700;
    text-decoration: none;
    &:hover {
      color: gray;
    }
  }
`;

const Header = () => {
  return (
    <StyledDiv>
      <h1>WELCOME</h1>
      <StyledNav>
        <Link to={'/book/insert'}>도서 등록하기</Link>
        <Link to={'/book/list'}>도서 목록조회</Link>
        <Link to={'/auth/member/mypage'}>마이페이지</Link>
      </StyledNav>
    </StyledDiv>
  );
};

export default Header;
