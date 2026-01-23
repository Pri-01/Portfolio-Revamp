import React from 'react'
import './App.css'
import Home from './components/home/Home'
import Services from './components/services/Services'
import Skills from './components/skills/Skills'
import Portfolio from './components/portfolio/Portfolio'
import Resume from './components/resume/Resume'
import Blog from './components/blog/Blog'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import Header from './components/header/Header'

function App() {
// const observer = new IntersectionObserver((entries) ={
//   entries.forEach((entry) => {
//     if(entry.isIntersecting){
//       entry.target.classList.add("show-items")
//     }
//     else{
//       entry.target.classList.remove("show-items")
//     }
//   });
// });

// const scrollScale = 
  return (
    <main className="main">
        <Header/>
        <Home/>
        <Services/>
        <Skills/>
        <Portfolio/>
        <Resume/>
        <Blog/>
        <Contact/>
  <Footer/>
    </main>
  )
}

export default App
