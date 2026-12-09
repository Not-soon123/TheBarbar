# BarberWeb - The Gentleman's Barbershop

A responsive barbershop booking website built with React and Vite.

## Features
- Sign up and log in
- Barbers page with a status badge for each barber (available, busy, day off)
- Designs page with haircut styles, prices and durations
- Booking form: choose a barber, design, date and time
- Taken time slots are disabled so two people can't book the same time
- "Your appointments" list with a cancel button
- Mobile-friendly: slide-in side menu that opens with a tap or a swipe

## Built with
- React (components, useState, useEffect, useRef)
- Vite
- Plain CSS: Grid layouts, blurred background, frosted-glass panels
- Browser localStorage for accounts and bookings (no backend yet)

## Run it
npm install
npm run dev

## Future work
- Backend with a database (for example Express and PostgreSQL)
- Hashed passwords and secure login
- Barbers can update their own status