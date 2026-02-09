import React, { Component } from 'react'; // 리액트를 구현할 수 있는 플러그인을 연결
import Footer from './components/Footer';
import Header from './components/Header';
import Main from './components/Main';

function App() {
  return (
    <div>
      <Header />
      <Main name="chanyb" />
      <Footer />
    </div>
  );
}

export default App;
