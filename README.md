# Linklet – URL Shortener

Linklet is a full-stack URL shortener application that allows users to convert long URLs into shorter, easy-to-share links. It provides user authentication, URL management, click analytics, and caching to make URL redirection more efficient.

## Live Demo

**Frontend:** https://linklet-app.netlify.app/

**Backend:** https://linklet-backend-xe1o.onrender.com

## Features

- **User Authentication:** Register and log in using username and password.
- **Google OAuth 2.0:** Sign in using your Google account.
- **URL Shortening:** Generate short links from long URLs.
- **URL Redirection:** Automatically redirect users to the original URL using the generated short link.
- **URL Management:** View and manage your shortened URLs.
- **Click Analytics:** Track clicks on individual shortened URLs.
- **Dashboard Statistics:** View the total number of clicks.
- **Redis Caching:** Use Redis to improve URL lookup and redirection performance.
- **Persistent Storage:** Store user information, URLs, and click events in PostgreSQL.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Axios

### Backend
- Java 23
- Spring Boot 3.4.0
- Spring Web
- Spring Data JPA
- Spring Security
- Spring Validation
- Spring OAuth2 Client
- Spring Data Redis
- JWT Authentication
- Maven

### Database and Caching
- PostgreSQL (Neon)
- Redis (Cloud Hosted)

### Deployment
- Netlify – Frontend hosting
- Render – Backend hosting
- Docker – Backend containerization

## Application Architecture

The application follows a client-server architecture.

1. The React frontend communicates with the Spring Boot backend through REST APIs.
2. Spring Security handles authentication and authorization.
3. JWT is used for token-based authentication.
4. Google OAuth 2.0 provides an alternative authentication method.
5. PostgreSQL stores application data, including users, URL mappings, and click events.
6. Redis is used for caching to reduce repeated database lookups during URL redirection.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/public/register` | Register a new user |
| POST | `/api/auth/public/login` | Authenticate a user |

### URL Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/urls/shorten` | Create a shortened URL |
| GET | `/api/urls/myurls` | Retrieve the user's URLs |
| GET | `/api/urls/analytics/{shortUrl}` | Retrieve analytics for a short URL |
| GET | `/api/urls/totalClicks` | Retrieve total clicks |
| DELETE | `/api/urls/{id}` | Delete a URL mapping |

### URL Redirection

| Method | Endpoint | Description |
|---|---|---|
| GET | `/{shortUrl}` | Redirect to the original URL |

## Local Development Setup

### Prerequisites

Make sure you have the following installed:

- Java 23
- Node.js and npm
- Docker Desktop (optional, for containerized backend execution)
- PostgreSQL database
- Redis instance

### 1. Clone the repository

```bash
git clone https://github.com/RaTiO432/url-shortener-app.git
cd url-shortener-app
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd url-shortener-sb
```

Configure the required application properties or environment variables for:

- PostgreSQL connection
- Redis connection
- Google OAuth Client ID and Client Secret
- JWT secret
- Frontend URL

Start the Spring Boot application:

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

**Linux/macOS:**

```bash
./mvnw spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd url-shortener-react
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_BACKEND_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## Docker

The backend includes a Dockerfile for building and running the Spring Boot application inside a container.

Build the Docker image from the backend directory:

```bash
docker build -t linklet-backend .
```

Run the container:

```bash
docker run -p 8080:8080 linklet-backend
```

Make sure the required database, Redis, authentication, and application configuration values are supplied to the container before running it.

## Environment Configuration

The backend requires configuration for the following environment variables:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL JDBC connection URL |
| `DATABASE_USERNAME` | Database username |
| `DATABASE_PASSWORD` | Database password |
| `DATABASE_DIALECT` | Hibernate database dialect |
| `REDIS_HOST` | Redis host |
| `REDIS_PORT` | Redis port |
| `REDIS_USERNAME` | Redis username |
| `REDIS_PASSWORD` | Redis password |
| `REDIS_SSL` | Enable or disable Redis SSL |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `JWT_SECRET` | Secret used for JWT operations |
| `FRONTEND_URL` | Frontend application URL |
| `SPRING_PROFILES_ACTIVE` | Active Spring profile |

**Important:** Never commit database credentials, OAuth secrets, JWT secrets, or other sensitive configuration values to GitHub.

## Deployment

The application is deployed using separate hosting services for the frontend and backend.

- The React frontend is deployed on Netlify.
- The Spring Boot backend is containerized using Docker and deployed on Render.
- Neon PostgreSQL provides hosted database storage.
- Cloud-hosted Redis provides caching.

The frontend communicates with the deployed backend through the `VITE_BACKEND_URL` environment variable.

## Project Structure

```text
url-shortener-project-main/
├── url-shortener-sb/               # Spring Boot backend
│   ├── Dockerfile                  # Multi-stage JDK -> JRE Docker build
│   ├── .dockerignore
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/url/shortener/
│       │   ├── controller/         # AuthController, UrlMappingController, RedirectController
│       │   ├── dtos/               # LoginRequest, RegisterRequest, ShortenUrlRequest, DTOs
│       │   ├── models/             # User, UrlMapping, ClickEvent
│       │   ├── repository/         # JPA repositories
│       │   ├── security/           # WebSecurityConfig, WebConfig, JWT & OAuth2 handlers
│       │   ├── service/            # UserService, UrlMappingService, ClickTrackingService
│       │   └── utils/              # Base62Encoder
│       └── resources/
│           └── application.yml     # Environment-driven configuration
├── url-shortener-react/            # React + Vite frontend
│   ├── public/
│   │   ├── _redirects              # Netlify SPA routing fallback
│   │   └── favicon.svg
│   └── src/
│       ├── api/                    # Axios instance & JWT/401 interceptors
│       ├── components/             # UI primitives, layout, auth, and dashboard components
│       ├── contextApi/             # Auth token state & expiration check
│       ├── hooks/                  # React Query hooks
│       ├── pages/                  # Landing, About, Auth, Dashboard, Links, Redirect, Error
│       └── utils/                  # Date range & subdomain routing helpers
├── ROADMAP.md
└── README.md
```

## Future Improvements

- Custom short URL aliases.
- Expiration dates for shortened URLs.
- More detailed analytics and visualizations.
- QR code generation.
- Improved monitoring and application observability.

---

**Linklet** – Making long URLs shorter and easier to share.