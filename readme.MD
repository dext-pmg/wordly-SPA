# Search Results Application

A simple single page application that allows users to search for words and view their definitions and  audio pronunciations.

## resources
-HTML-structure of the application
-CSS-style of the application
-JavaSccript
-fetch API


## Features

- Search : Search for words using a simple search form
- Results: View word definitions in a clean, organized layout
- Audio : Listen to word pronunciations with the play audio button
- Error Handling: error messages for failed requests



## Installation

1. Clone or download the project files
2. Run index.html in your web browser
3. Ensure your API is running and accessible

## Usage

1. Enter a word you want to search in the search input field
2. Click the "Search" button or press Enter
3. View the search results displayed below
4. Click "Play Audio" to listen to word pronunciations

## API Endpoints

The application expects the following API endpoints:

- `GET /search?query={query}` - Returns search results
- `GET /audio?word={word}` - Returns audio file for a word
![working spa](<working SPA.png>)