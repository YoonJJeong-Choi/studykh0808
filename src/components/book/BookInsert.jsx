import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BookInsert = () => {
  const navi = useNavigate();
  const [bookVo, setBookVo] = useState({
    title: '',
    price: 0,
  });

  function handleSubmit(evt) {
    evt.preventDefault();
    const str = localStorage.getItem('bookVoList');
    const bookVoList = str ? JSON.parse(str) : [];
    bookVoList.push(bookVo);
    localStorage.setItem('bookVoList', JSON.stringify(bookVoList));
    alert('도서 등록 완료 !');
    navi('/book/list');
  }
  function handleChange(evt) {
    setBookVo({
      ...bookVo,
      [evt.target.name]: evt.target.value,
    });
  }
  return (
    <div>
      <h1>도서 등록</h1>
      <form onSubmit={handleSubmit}>
        <input
          type='text'
          name='title'
          placeholder='제목'
          onChange={handleChange}
          value={bookVo.title}
        />
        <br />
        <input
          type='text'
          name='price'
          placeholder='가격'
          onChange={handleChange}
          value={bookVo.price}
        />
        <br />
        <input type='submit' value={'도서등록'} />
      </form>
    </div>
  );
};

export default BookInsert;
