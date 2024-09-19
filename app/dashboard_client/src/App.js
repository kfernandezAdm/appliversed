// App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Main } from './components/pages/Main';
import { Marketing } from './components/pages/Marketing';
import { Personal } from './components/pages/Personal';
import { Finanzas } from './components/pages/Finanzas';
import { Ventas } from './components/pages/Ventas';
import { Proyectos } from './components/pages/Proyectos';
import { Productos } from './components/pages/Productos';
import { Quejas } from './components/pages/Quejas';
import Sidebar from './components/organisms/Sidebar';
import Header from './components/organisms/Header';
import { Container } from 'reactstrap';


import './App.css';


function App() {

  return (
    <main>
      <Router>
    <Header />
    <div className="pageWrapper d-lg-flex">
      <aside className="sidebarArea shadow" id="sidebarArea">
        <Sidebar />
      </aside>
      <div className="contentArea">
        <Container className="p-4" fluid>
          <Routes>
            <Route path="/dashboard/main" element={<Main />} />
            <Route path="/dashboard/marketing" element={<Marketing />} />
            <Route path="/dashboard/personal" element={<Personal />} />
            <Route path="/dashboard/finanzas" element={<Finanzas />} />
            <Route path="/dashboard/ventas" element={<Ventas />} />
            <Route path="/dashboard/productos" element={<Productos />} />
            <Route path="/dashboard/proyectos" element={<Proyectos />} />
            <Route path="/dashboard/quejas" element={<Quejas />} />
          </Routes>
        </Container>
      </div>
    </div>
    </Router>
    </main>
  )
}

export default App;

