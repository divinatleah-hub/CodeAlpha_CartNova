# CartNova – E-Commerce Website

CartNova is a full-stack e-commerce web application developed using Java Spring Boot, MySQL, HTML, CSS, and JavaScript. It allows customers to browse products, search by category, add products to their cart, and place orders. It also provides an admin panel to manage products and view customer orders.

## Features

### Customer Features
- Browse products.
- Search products.
- Filter products by category.
- View product images and prices.
- Add products to cart.
- Update and manage cart.
- Checkout and place orders.
- View order confirmation.

### Admin Features
- Admin login authentication.
- Add new products.
- Edit existing products.
- Delete products.
- View total product count.
- View customer orders.
- View order statistics and revenue.
- Admin logout.

## Technologies Used

- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- MySQL
- HTML5
- CSS3
- JavaScript
- Maven

## Database

Database Name: `cartnova_db`

The application uses MySQL to store product and order information.

## Project Structure

```text
cartnova/
├── src/
│   ├── main/
│   │   ├── java/com/cartnova/
│   │   │   ├── config/
│   │   │   ├── controller/
│   │   │   ├── entity/
│   │   │   └── repository/
│   │   └── resources/
│   │       └── static/
│   └── test/
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## How to Run the Project

1. Install Java 17 or later.
2. Install MySQL and create a database named `cartnova_db`.
3. Configure your MySQL username and password in `application.properties`.
4. Open the project folder in VS Code.
5. Open the terminal in the project directory.
6. Run the following command:

```powershell
.\mvnw.cmd spring-boot:run
```

7. Open your browser and visit:

`http://localhost:8080/`

## Admin Access

Open the admin login page:

`http://localhost:8080/admin-login.html`

Admin credentials are configured in the application's security configuration.

## Author

Developed as a Full Stack Development project for CodeAlpha Internship.