HOSPITAL PATIENT MANAGEMENT SYSTEM

Requirements:
- Java 17 or later
- Maven
- MySQL 8

1. Create the database:
   create database hospital_management;

2. Open this folder in VS Code or IntelliJ.
3. In src/main/resources/application.properties, update the MySQL username/password if needed.
4. Run HospitalApplication.java, or run:
   mvn spring-boot:run

Application:
   http://localhost:3018

Postman endpoints:

POST   http://localhost:3018/api/patients
GET    http://localhost:3018/api/patients
GET    http://localhost:3018/api/patients/1
PUT    http://localhost:3018/api/patients/1
DELETE http://localhost:3018/api/patients/1

POST/PUT JSON example:
{
  "patientName": "Padma",
  "age": 25,
  "gender": "Male",
  "phone": "9876543210",
  "disease": "Fever",
  "admissionDate": "2026-12-05"
}

Check database:
   use hospital_management;
   show tables;
   select * from patients;

FRONTEND:
HTML, CSS and JavaScript files are in:
src/main/resources/static/

Run the Spring Boot application, then open:
http://localhost:3018

The frontend uses the same Spring Boot server and calls /api/patients.
Do not open index.html directly as a file; open it through the URL above.

FRONTEND:
HTML, CSS and JavaScript are in src/main/resources/static/
Run the Spring Boot application and open http://localhost:3018
The frontend uses the same Spring Boot server and /api/patients API.
Do not open index.html directly as a file.
