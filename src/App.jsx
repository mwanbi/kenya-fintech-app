import React, { useState, useEffect, useRef, useMemo, useCallback, Fragment } from 'react';
export default function App() {
  return (
    <div className="w-full min-h-screen bg-white flex flex-col">
      <header className="bg-black text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Web Designer Portfolio</h1>
        <nav>
          <ul className="flex space-x-4">
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main className="flex-grow p-8">
        <section id="home" className="text-center">
          <h2 className="text-4xl font-bold mb-4">Home</h2>
          <p>Welcome to my web designer portfolio. Explore my work and learn more about me.</p>
        </section>

        <section id="projects" className="mb-8">
          <h2 className="text-4xl font-bold mb-4">Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="card p-4 rounded-xl transition-all duration-200 hover:bg-gray-100">
              <h3 className="text-xl font-bold mb-2">Project 1</h3>
              <p>This is a description of Project 1.</p>
              <a href="#" className="btn">View Project</a>
            </div>
            <div className="card p-4 rounded-xl transition-all duration-200 hover:bg-gray-100">
              <h3 className="text-xl font-bold mb-2">Project 2</h3>
              <p>This is a description of Project 2.</p>
              <a href="#" className="btn">View Project</a>
            </div>
            <div className="card p-4 rounded-xl transition-all duration-200 hover:bg-gray-100">
              <h3 className="text-xl font-bold mb-2">Project 3</h3>
              <p>This is a description of Project 3.</p>
              <a href="#" className="btn">View Project</a>
            </div>
            <div className="card p-4 rounded-xl transition-all duration-200 hover:bg-gray-100">
              <h3 className="text-xl font-bold mb-2">Project 4</h3>
              <p>This is a description of Project 4.</p>
              <a href="#" className="btn">View Project</a>
            </div>
          </div>
        </section>

        <section id="about" className="mb-8">
          <h2 className="text-4xl font-bold mb-4">About</h2>
          <p>Learn more about me as a web designer.</p>
        </section>

        <section id="contact" className="mb-8">
          <h2 className="text-4xl font-bold mb-4">Contact</h2>
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Name" className="input" />
            <input type="email" placeholder="Email" className="input" />
            <textarea placeholder="Message" className="textarea"></textarea>
            <button type="submit" className="btn">Send</button>
          </form>
        </section>
      </main>

      <footer className="bg-black text-white p-4 text-center">
        <p>&copy; 2023 Your Name</p>
      </footer>
    </div>
  );
}