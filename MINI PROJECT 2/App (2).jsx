import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import NavBar from '../components/NavBar';
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Router from '../routes/Router';
// import LoginForm from '../components/LoginForm';
import {Routes, Route} from 'react-router-dom';
import Cards from '../components/Card';

function App() {
 
  return (
    <>
     <style type="text/css">
        {`
    .btn-flat {
      background-color: red;
      color: white;
    }

    .btn-xxl {
      padding: 1rem 1.5rem;
      font-size: 1.5rem;
    }
    `}
      </style>

      <Button variant="flat" size="xxl">
        Join Community
      </Button>
       <Container>
      <Row>
        <Col>
      <h1>
        Huncho's Corner 
      </h1>
      <p>Welcome to Hunchos sports corner where all data is shared and no edges are missed.
      </p>
      </Col>
      </Row>
      </Container>    
      <NavBar/>
      <Router/>
      
      <div className='main-content'>
        <header>
          <h1 style={{ color: "red" }}>Daily Rotation</h1>
        </header>
        <Cards/>
        <h1 style = {{ color: "red" }}>CHECK IN DAILY FOR MORE AT HUNCHOS CORNER</h1>
        </div>  
      </> 
      
    

  )
}

export default App
