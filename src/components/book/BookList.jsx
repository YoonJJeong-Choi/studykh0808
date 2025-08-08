import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';

const BookList = () => {
  const [bookVoList, setBookVoList] = useState([]);

  const str = localStorage.getItem('bookVoList');
  const temp = JSON.parse(str);

  useEffect(() => {
    setBookVoList(temp);
  }, []);

  return (
    <div>
      <h1>도서 목록</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>제목</th>
            <th>가격</th>
          </tr>
        </thead>
        <tbody>
          {bookVoList.map((vo) => {
            return (
              <tr>
                <td>{vo.title}</td>
                <td>{vo.price}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default BookList;
