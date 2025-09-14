# Subhash's Professional Portfolio

This is the source code for Subhash's professional portfolio website, built with Next.js, TypeScript, and Tailwind CSS.

## Overview

This project is a single-page portfolio designed to showcase Subhash's skills, projects, and professional experience as a software engineer. It features a clean, professional design and includes a functional contact form.

## Tech Stack

*   **Frontend:** Next.js 15, React, TypeScript, Tailwind CSS
*   **Backend:** Next.js API Routes (Node.js)
*   **Database:** Instructions included for MongoDB integration.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have Node.js and npm installed on your machine.

*   [Node.js](https://nodejs.org/) (which includes npm)

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/your_username_/your_repository.git
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Run the development server
    ```sh
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Contact Form & Database

The contact form is handled by a Next.js API route located at `app/api/contact/route.ts`. Currently, it logs submissions to the console.

To connect it to a MongoDB database:
1.  Create a `.env.local` file in the root of the project.
2.  Add your MongoDB connection string to this file:
    ```
    MONGODB_URI="your-mongodb-connection-string"
    ```
3.  Uncomment the MongoDB-related code in `app/api/contact/route.ts` to enable saving messages to your database. You will also need to install the mongodb driver: `npm install mongodb`.
