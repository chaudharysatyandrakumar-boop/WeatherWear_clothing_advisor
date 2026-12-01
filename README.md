# WeatherWear – Weather-Based Clothing Advisor

## About the Project

WeatherWear is a web application that helps people choose what to wear based on the weather.

I wanted to create something useful for everyday life. Sometimes it is difficult to decide what to wear, especially when the weather changes during the day. I thought it would be interesting to combine weather information with clothing recommendations.

With WeatherWear, users can search for a city, check the weather and get suggestions about what to wear. They can also add their own clothes to a digital wardrobe and save their favourite outfits.

## Project Goals

My main goal was to practice JavaScript and learn how to use external libraries and APIs in a real project.

I also wanted to improve my skills in:

- Working with external APIs.
- Using AJAX to get information without reloading the page.
- Using jQuery for events and DOM manipulation.
- Creating a responsive website with Bootstrap.
- Saving information with localStorage.
- Writing JavaScript functions for clothing recommendations.

## Features

### 1. Weather Search

Users can search for a city and see its current weather. The application displays temperature, feels-like temperature, humidity, wind speed and precipitation.

### 2. Clothing Recommendations

The application suggests suitable clothes based on the weather. It considers temperature, rain, wind and snow when making recommendations.

### 3. Weekly Forecast

Users can check the weather forecast for the next seven days. This makes it easier to plan what to wear in advance.

### 4. My Wardrobe

Users can add their own clothing items to the application. They can include the item name, category, colour, season, suitable temperature range and an image.

They can also edit, delete, search and filter their clothing items.

### 5. Favourite Outfits

Users can save their favourite outfit recommendations. They can also remove outfits from their favourites.

### 6. Saving Information

The application uses localStorage to save wardrobe items and favourite outfits. The information stays saved in the same browser even after refreshing the page.

## Technologies Used

I used these technologies to build the application:

- **HTML5** – for the structure of the website.
- **CSS3** – for the design and styling.
- **JavaScript** – for the application functionality.
- **jQuery** – for event handling, AJAX requests and DOM manipulation.
- **Bootstrap 5** – for the responsive layout.
- **Open-Meteo API** – for weather and city information.
- **localStorage** – for saving wardrobe items and favourite outfits.

## Weather API

WeatherWear uses the Open-Meteo API to get weather information.

First, the Geocoding API finds the coordinates of the city entered by the user. Then, the Weather Forecast API uses those coordinates to get the current weather and seven-day forecast.

I use jQuery AJAX requests to get this information without reloading the page.

## How to Run the Application

To run the application on your computer:

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Start a local server using Live Server or a similar tool.
4. Open the application in your browser.
5. Search for a city to see the weather and clothing recommendations.

A local server is recommended because the application uses AJAX requests.

## Project Structure

```text
weatherwear/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    ├── app.js
    ├── weather.js
    ├── recommendations.js
    ├── wardrobe.js
    ├── favourites.js
    └── storage.js
```

## Use of AI

During development, I used AI to help me with coding. It was useful when I needed help with JavaScript, jQuery, AJAX and fixing errors. I also asked for explanations when I did not understand something.

I used this help to build the application step by step. I tested the code and checked that the features worked. AI made some technical parts easier, but the original idea and concept of WeatherWear were mine.

## References

I used the following websites and documentation during the project:

- Open-Meteo Weather API: [https://open-meteo.com/en/docs](https://open-meteo.com/en/docs)
- Open-Meteo Geocoding API: [https://open-meteo.com/en/docs/geocoding-api](https://open-meteo.com/en/docs/geocoding-api)
- jQuery Documentation: [https://api.jquery.com/](https://api.jquery.com/)
- Bootstrap Documentation: [https://getbootstrap.com/docs/5.3/](https://getbootstrap.com/docs/5.3/)



## Project Links

- **GitHub Repository:**
https://github.com/chaudharysatyandrakumar-boop/WeatherWear_clothing_advisor.git 

- **Published Application:** 
https://weatherwear-clothing-advisor.netlify.app 

- **Demo Video:** 
https://drive.google.com/file/d/1IRnGNWZz4O5Hima-c7Ec-9hU85pIMk4v/view?usp=sharing

## Author

This project was created as part of the JavaScript Application Using External Libraries assignment at Laurea University of Applied Sciences.
