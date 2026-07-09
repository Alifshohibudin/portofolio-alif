import React from 'react'
import { navLinks } from '../constants/index.js'

const NavBar = () => {
  return (
    <header className="navbar">
        <div className="inner">
            <a className="logo" href="#hero">
                alverse.io
            </a>

            <nav className="desktop">
                <ul>
                    {navLinks.map(({ link, name })=>(
                        <li key={name} className="group">
                            <a href={link}>
                                <span>{name}</span>
                                <span className="underline"/>
                            </a>

                        </li>
                    )
                    
                    )}
                </ul>
            </nav>

            <a
            href="https://wa.me/6281311810147"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn group"
            >
            <div className="inner">
                <span>Contact Me</span>
            </div>
            </a>

        </div>

    </header>
  )
}

export default NavBar