import React, { Fragment } from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function App() {
  return (
    <Fragment>
      <div className="App">
        {/* Barre de navigation */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">Mon Application</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Accueil</Nav.Link>
                <Nav.Link href="#services">Services</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Titre */}
        <Container className="mt-4 mb-4">
          <h1 className="text-center">Bienvenue sur mon application React</h1>
        </Container>

        {/* Trois cartes */}
        <Container>
          <Row>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>Carte 1</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    Sous-titre 1
                  </Card.Subtitle>
                  <Card.Text>
                    Ceci est le contenu de la première carte, créée avec le
                    composant Card de react-bootstrap.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>Carte 2</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    Sous-titre 2
                  </Card.Subtitle>
                  <Card.Text>
                    Ceci est le contenu de la deuxième carte, créée avec le
                    composant Card de react-bootstrap.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>Carte 3</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    Sous-titre 3
                  </Card.Subtitle>
                  <Card.Text>
                    Ceci est le contenu de la troisième carte, créée avec le
                    composant Card de react-bootstrap.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </Fragment>
  );
}

export default App;
