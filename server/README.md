Descrierea proiectului

Aplicația Contact Manager este un serviciu RESTful care permite gestionarea contactelor personale.
Aplicația oferă funcționalități de creare, vizualizare, modificare și ștergere a contactelor, datele
fiind persistate într-o bază de date relațională.

Scopul aplicației este de a oferi o soluție simplă și extensibilă pentru gestionarea contactelor,
care poate fi ulterior integrată cu un frontend de tip SPA și cu servicii externe (ex: Google Contacts).

Aplicația este structurată pe următoarele componente:
Models - definirea entităților și a relațiilor
Controllers - logica de business
Routes - definirea endpoint-urilor REST
Config - configurarea conexiunii la baza de date


Instrucțiuni de rulare: în terminal se va scrie cd server, npm install și npm run dev. Pentru a accesa serverul, http://localhost:3000. Pentru a se testa, folosim extensia Thunder Client, method: POST, URL: http://localhost:3000/contacts, Content Type:json, in body introducem ca exemplu:

{
    "firstName": "Maria Alexandra",
    "lastName": "Nitu",
    "phone": "0726702709",
    "email": "nitumaria23@stud.ase.ro"
}