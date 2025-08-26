import React from 'react'

export const Navbar = () => {
    return (
        <>
            <nav classname="navbar navbar-expand-lg bg-body-tertiary">
                <div classname="container-fluid">
                    <a classname="navbar-brand" href="#">Navbar w/ text</a>
                    <button classname="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                        <span classname="navbar-toggler-icon"></span>
                    </button>
                    <div classname="collapse navbar-collapse" id="navbarText">
                        <ul classname="navbar-nav me-auto mb-2 mb-lg-0">
                            <li classname="nav-item">
                                <a classname="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li classname="nav-item">
                                <a classname="nav-link" href="#">Features</a>
                            </li>
                            <li classname="nav-item">
                                <a classname="nav-link" href="#">Pricing</a>
                            </li>
                        </ul>
                        <span classname="navbar-text">
                            Navbar text with an inline element
                        </span>
                    </div>
                </div>
            </nav>
        </>
    )
}
