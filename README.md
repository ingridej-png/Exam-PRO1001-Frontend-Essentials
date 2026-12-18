# Dance Classes By Ingrid J

## Project Description

Dance Classes By Ingrid J is a responsive website developed as part of a WebApp Development and Design course at Oslo Nye Fagskole.

The website presents an independent dance instructor, offering dance classes for adults aged 18 and above. The concept focuses on creating a welcoming and inclusive environment where adults can enjoy dancing, develop their skills and connect with others.

The purpose of the project was to develop a user-friendly and accessible website that presents the dance classes and allows users to explore available courses and submit a booking request.

## Website Pages

The website consists of four main pages:

- **Home (`index.html`):** Introduces the dance concept and provides navigation to the other pages.
- **About Me (`about.html`):** Presents the instructor, her experience and the idea behind the dance classes.
- **Classes (`classes.html`):** Displays the class schedule, dance styles, course descriptions, levels and prices.
- **Booking/Contact (`booking.html`):** Allows users to select classes, enter their contact details and submit a booking request. It also provides contact information and an interactive map showing the studio location.

## Features and Functionality

The website includes the following features:

- Responsive layout for desktop and mobile devices.
- Navigation between the four website pages.
- Expandable class descriptions using the HTML `<details>` and `<summary>` elements.
- Interactive booking form with required fields and client-side validation.
- Checkbox selection for courses, drop-in classes and open classes.
- Confirmation message after a valid booking request.
- Interactive map displaying the studio location.
- Keyboard-accessible form controls and navigation.

## Technologies Used

The project was developed using:

- **HTML5:** Used to structure the website and organise its content using semantic elements.
- **CSS3:** Used for styling, responsive layouts, typography, colours and visual design.
- **JavaScript (ES6+):** Used for interactive features, form validation, navigation, expandable content and API integration.
- **Leaflet:** JavaScript library used to display the interactive map.
- **Nominatim API:** Used to search for the studio address and retrieve geographical coordinates.
- **OpenStreetMap:** Used as the map tile provider.
- **Google Fonts:** DM Sans and DM Serif Display.
- **Visual Studio Code:** Used as the development environment.
- **Git and GitHub:** Used for version control and project storage.

## API Integration

The project uses the Nominatim API from OpenStreetMap to convert the studio address into geographical coordinates (latitude and longitude).

The integration uses JavaScript's `fetch()` method together with `async/await` to request and process the API response.

The retrieved coordinates are then used with Leaflet to display an interactive map. A marker identifies the studio location, and a popup displays the name of the dance classes.

The map is loaded dynamically when the booking page is opened.

### API Error Handling

The API integration includes error handling using `try...catch`.

The implementation checks whether the response is successful and whether the address was found. If the request fails or the address cannot be located, an error message is displayed instead of the map.

No API key is required for the Nominatim search request used in this project.

## API Limitations

The map relies on external services, including Nominatim and OpenStreetMap. An internet connection is therefore required to retrieve the address and display the map.

The public Nominatim service has a usage policy that includes a maximum request rate of one request per second. It is intended for limited use and is not designed for high-volume commercial applications.

The OpenStreetMap tile service also has its own usage policy. Map tiles may not always be available, and the service should not be treated as a guaranteed production solution.

For a larger or fully operational website, a dedicated geocoding or mapping service may be more suitable.

## Form Functionality and Limitations

The booking form includes client-side validation to ensure that users enter the required contact information and select at least one class before submitting.

After a valid submission, a confirmation message is displayed and the form is reset.

However, the project is a frontend-only implementation. The form does not send booking information to a server, store user data in a database or automatically send confirmation emails.

In a fully developed solution, a backend system could process booking requests and send an email containing booking details and payment information.

## Accessibility and Responsive Design

Accessibility and usability were considered throughout the development process.

The website uses semantic HTML elements, descriptive labels for form fields, alternative text for image and native interactive elements.

The layout is responsive and adapts to different screen sizes using CSS media queries, Flexbox and Grid.

Keyboard navigation and visible focus states have also been considered.

Lighthouse was used to evaluate performance, accessibility, best practices and SEO.

## Setup and Installation

To run the project locally:

1. Download or clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install and use the Live Server extension.
4. Right-click `index.html` and select **Open with Live Server**.
5. The website will open in your browser.

An internet connection is required for external resources such as Google Fonts, Leaflet, Nominatim and OpenStreetMap map tiles.

## Known Limitations

- The booking form is a frontend demonstration and does not process or store actual bookings.
- Confirmation emails and payment processing are not implemented.
- The website does not include a backend or database.
- The interactive map depends on external services and an internet connection.
- The schedule and booking options are static and must be updated manually.

## Future Improvements

Possible improvements for a future version include:

- Implementing a backend to process and store booking requests.
- Adding automated booking confirmation emails.
- Integrating an online payment solution.
- Creating an administration system to manage classes and availability.
- Making the class schedule dynamic.
- Improving the booking process with real-time availability.

## Sources and References

- MDN Web Docs. (n.d.). *Fetch API*. [https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- Leaflet. (n.d.). *Leaflet documentation*. [https://leafletjs.com/reference.html](https://leafletjs.com/reference.html)
- OpenStreetMap. (n.d.). *Nominatim documentation*. [https://nominatim.org/release-docs/latest/](https://nominatim.org/release-docs/latest/)
- OpenStreetMap Foundation. (n.d.). *Nominatim usage policy*. [https://operations.osmfoundation.org/policies/nominatim/](https://operations.osmfoundation.org/policies/nominatim/)
- OpenStreetMap Foundation. (n.d.). *Tile usage policy*. [https://operations.osmfoundation.org/policies/tiles/](https://operations.osmfoundation.org/policies/tiles/)
- Google Fonts. (n.d.). *Google Fonts*. [https://fonts.google.com/](https://fonts.google.com/)

---

**Project:** Exam-PRO1001-Frontend-Essentials
**Course:** WebApp Development and Design
**Institution:** Oslo Nye Fagskole
