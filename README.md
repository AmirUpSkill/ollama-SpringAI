#  Full-Stack AI ChatBot with Spring AI & Ollama

This project is a complete full-stack AI chatbot application built with a modern technology stack. It features a reactive Spring Boot backend that streams responses from a locally-run Gemma model via Ollama, and a sleek, responsive frontend built with React.

---

## 🚀 Live Demo

Check out the full video demonstration of the application in action on LinkedIn:

**[Watch the Full Demo on LinkedIn](https://www.linkedin.com/posts/abdallah-amir-0b93101b8_the-full-demo-activity-7366065737716707328-Eo44)**

[![Chatbot Demo Thumbnail](https://media.licdn.com/dms/image/D4D22AQGv-cT9tY-0Zg/feedshare-shrink_800/0/1725549335607?e=1728518400&v=beta&t=k6hFwV-oF9zR2s_K2j_X6g_c-w3r_H3y-p5rO4zQ7s8)](https://www.linkedin.com/posts/abdallah-amir-0b93101b8_the-full-demo-activity-7366065737716707328-Eo44)

---

## ✨ Features

- **Real-time Streaming**: AI responses are streamed token-by-token using Server-Sent Events (SSE) for a responsive, real-time feel.
- **Persistent Conversations**: Chat history is saved and can be retrieved, managed, and deleted.
- **Local LLM**: Utilizes Ollama to run the lightweight and powerful `gemma3:270m` model locally.
- **Reactive Backend**: Built on Spring WebFlux for a non-blocking, efficient backend architecture.
- **Modern Frontend**: A clean and aesthetic UI built with React, TypeScript, and TailwindCSS.
- **Containerized**: Docker Compose setup for easy local development and deployment.

## 🛠️ Technology Stack

- **Backend**: Spring Boot, Spring AI, Spring WebFlux, Spring Data JPA
- **Frontend**: React, TypeScript, Vite, TailwindCSS, Shadcn
- **AI Model Provider**: Ollama
- **LLM**: Google Gemma 3 (270M parameters)
- **Database**: Neon DB (Serverless PostgreSQL)
- **Platform**: Git & GitHub

## ⚙️ Getting Started

### Prerequisites

- Java 21+
- Node.js 20+ & pnpm
- Docker & Docker Compose
- Ollama installed locally

### Running the Application

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/AmirUpSkill/ollama-SpringAI.git
    cd ollama-SpringAI
    ```

2.  **Pull the LLM model:**
    ```bash
    ollama pull gemma3:270m
    ```

3.  **Run the application using Docker Compose:**
    ```bash
    docker-compose up --build
    ```

4.  **Access the applications:**
    - **Frontend**: `http://localhost:5173`
    - **Backend API**: `http://localhost:8080`
