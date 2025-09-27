# Movie Collection Application

## Features

### Movie Search
- Real-time search with debouncing
- Custom validation (minimum 3 characters, alphanumeric only)
- Pagination for search results
- Movie selection with checkboxes
- Display of movie Details

### Movie Details
- Popup with movie information(Title,Overview,Poster,Budget,Release Data,Revenuee,Vote Average,Vote Count and Spoken Languages)
- Movie rating with guest session

### Collections
- Create custom movie collections
- Add movies to collections from search results
- View and manage collections
- Remove movies from collections
- Local storage persistence

## Technology Stack

- **Angular 18.2.0**
- **Angular Material**
- **RxJS**
- **LESS** - Less Preprocessor
- **Local Storage** - For Data persistence

## Getting Started

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   ng serve
   ```

## API Configuration

The application uses The Movie Database API. To set up:

1. Get your API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Replace `YOUR_TMDB_API_KEY_HERE` with your actual API key in these files:
   - `src/environments/environment.ts`
   - `src/environments/environment.prod.ts`

   ```typescript
   apiKey: 'your_actual_api_key_here'
   ```

- **Base URL**: `https://api.themoviedb.org/3`

## Mat-Icons
THe applications uses Material Icons from Google Fonts

## Project Structure

```
src
├── app
│   ├── components            # UI components (pages, dialogs, shared)
│   │   ├── add-to-collection-dialog
│   │   ├── collection-detail
│   │   ├── collections-page
│   │   ├── create-collection
│   │   ├── movie-details
│   │   ├── search-page
│   │   └── shared            # Shared dialogs (confirmation, error)
│   │       ├── confirmation-dialog
│   │       └── error-dialog
│   ├── directives            # Custom Angular directives
│   ├── interceptors          # HTTP interceptors (e.g., error handling)
│   ├── models                # TypeScript interfaces and models
│   └── services              # Business logic and API services
├── assets
│   └── i18n                  # Translation files for i18n
└── environments              # Environment-specific configs
```

## Extra Key Features Implementation

### Collection Service
- Manages movie collections with CRUD operations and local storage

### Error Handling Interceptor
- Catches HTTP errors globally and displays user-friendly error dialogs
- Centralizes error management for a better user experience

### Internationalization (i18n)
- Supports multiple languages using translation files in `assets/i18n`
- Language switcher in the UI for language change during runtime

### Dialog Services
- **Confirmation Dialog**: For user confirmations (e.g., deleting a collection)
- **Error Dialog**: For displaying error messages in a consistent way

### Styling Approach
- **LESS Preprocessor** - All styles use the LESS preprocessor
- **Global styles** - The `src/styles.less` file is used for global styling across the application
- **Component-scoped styles** - Each component has its own `.less` file
- **Material Design** - Consistent UI using Angular Material components

## Usage

1. **Search Movies**: Use the search bar on the home page to find movies
2. **View Details**: Click on movie posters or titles to see detailed information
3. **Rate Movies**: Use the rating system in movie details
4. **Create Collections**: Navigate to Collections page and create new collections
5. **Add Movies**: Select movies from search results and add them to collections
6. **Manage Collections**: View, edit, and delete your collections

## Notes & Reflections


- **Styling:**
  - Simple styling based on Material default collections.

- **Future Improvements:**
  - Add automated tests for all major features.
  - Improve the visual design in a more modern way.
  - Improve the state management with more user-friendly navigation and deeplinking.