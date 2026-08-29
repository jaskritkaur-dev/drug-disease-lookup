# Drug & Disease Lookup

A modern healthcare information web app built with React that allows users to search for drugs and diseases using trusted public medical data sources.

## Live Demo

https://drug-disease-lookup.vercel.app

## Features

- Search for drugs using RxNorm
- View RxCUI, terminology details, and related brand names
- View detailed drug label information from openFDA
- Search for diseases using NLM Clinical Tables
- View ICD-10 codes
- Load detailed disease information from MedlinePlus
- Disease autocomplete suggestions
- Save favorite drugs and diseases
- Recent searches with localStorage persistence
- Restore last search
- Copy drug and disease information
- Loading, error, and no-result states
- Responsive design for mobile, tablet, and desktop
- Medical disclaimer and source attribution

## Tech Stack

- React
- JavaScript
- Vite
- HTML
- CSS
- Fetch API
- localStorage
- Vercel

## APIs Used

### RxNorm
Used for drug terminology, RxCUI identifiers, and related brand concepts.

### openFDA
Used for drug label information including:

- Generic name
- Brand name
- Manufacturer
- Route
- Product type
- Active ingredient
- Purpose
- Uses
- Warnings
- Dosage and administration

### NLM Clinical Tables
Used for disease and condition search results along with ICD-10 codes.

### MedlinePlus Connect
Used to provide trusted health information for selected disease conditions.

## What I Learned

This project helped me practice:

- React components
- State management with `useState`
- Side effects with `useEffect`
- Props
- Conditional rendering
- Event handling
- Async/await
- Fetching and combining data from multiple APIs
- Error handling
- Optional chaining
- Array methods such as `map`, `filter`, `find`, and `some`
- localStorage
- Responsive CSS
- Git and GitHub workflow
- Production deployment with Vercel

## Running Locally

Clone the repository:

```bash
git clone https://github.com/jaskritkaur-dev/drug-disease-lookup.git
```

## Screenshots

### Main Page

![Main Page Screenshot](screenshots/screenshot1.png)

### Drug Search

![Drug Search Screenshot](screenshots/screenshot2.png)

### Disease Search

![Disease Search Screenshot](screenshots/screenshot3.png)