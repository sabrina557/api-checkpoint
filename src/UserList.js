import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./UserList.css"; // Styles personnalisés pour ce composant

// `UserList` : récupère et affiche une liste d'utilisateurs
// - utilise `useState` pour stocker les utilisateurs
// - utilise `useEffect` pour appeler l'API au montage
const UserList = () => {
  // état local contenant le tableau d'utilisateurs reçus depuis l'API
  const [listOfUser, setListOfUser] = useState([]);

  // Effet exécuté une seule fois au montage (dépendances = [])
  // Il effectue une requête GET vers l'API de démonstration
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      // En cas de succès : on stocke les données reçues dans l'état
      .then((response) => setListOfUser(response.data))
      // En cas d'erreur : on logge l'erreur dans la console
      .catch((error) => console.error("Erreur lors de la récupération :", error));
  }, []); // [] -> exécute l'effet seulement au premier rendu

  return (
    <Container className="mt-5">
      {/* Titre de la page */}
      <h1 className="text-center mb-5 stylish-title">Nos Utilisateurs</h1>

      <Row>
        {/* On parcourt le tableau `listOfUser` et on génère une carte par utilisateur */}
        {listOfUser.map((user) => (
          // `key` doit être unique parmi les éléments listés (ici : user.id)
          <Col md={4} key={user.id} className="mb-4">
            <Card className="user-card shadow-sm">
              {/* Avatar : service tiers générant une image en fonction de l'ID */}
              <Card.Img
                variant="top"
                src={`https://i.pravatar.cc/300?img=${user.id}`}
                className="user-image"
              />

              <Card.Body>
                {/* Nom de l'utilisateur */}
                <Card.Title className="user-name">{user.name}</Card.Title>

                {/* Informations supplémentaires */}
                <p className="user-info">
                  📧 <strong>Email :</strong> {user.email}
                </p>
                <p className="user-info">
                  ☎️ <strong>Téléphone :</strong> {user.phone}
                </p>
                <p className="user-info">
                  📍 <strong>Adresse :</strong> {user.address.city}
                </p>

                {/* Bouton d'exemple (sans comportement pour l'instant) */}
                <button className="view-btn">Voir Profil</button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default UserList;
