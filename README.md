# TV Shows

This is a web application that allows users to browse, search, and view details about TV shows. The application is built using Vue.js and fetches data from the [TVmaze API](https://www.tvmaze.com/api).

### Features

- **Browse Shows**: View a paginated list of TV shows, grouped by genre and sorted by rating.
- **Horizontal Scrolling**: Shows within each genre are displayed in a horizontal carousel for easy browsing.
- **Search**: Find TV shows by name with a responsive, debounced search input.
- **Show Details**: Click on any show to see a detailed page with its summary, genres, rating, and other information.
- **Responsive Design**: The application is fully responsive and works on all screen sizes, from mobile to desktop.
- **Internationalization (i18n)**: Supports multiple languages (English and Dutch).

## Installation Setup

### Prerequisites

- **Node.js**: `v22.x` or higher (recommended: `nvm use`)

## Getting Started

1.  **Install dependencies:**

    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.
3.  **Run the test:**
    ```bash
    npm run test
    ```

## Page & Component Architecture

The application follows a modular, feature-based architecture. The core logic is organized under the `src/shows` directory, with globally shared components and utilities in `src/shared`, `src/layout`, and `src/store`.

### Core Directory Structure

- `src/shows`: Contains all components, pages, and logic related to the TV shows feature.
  - `pages/`: Top-level page components (`Listings`, `Search`, `ShowDetails`).
  - `components/`: Reusable components used within the shows feature (e.g., `ShowCard`, `ShowsCarousel`).
  - `composables/`: Vue Composition API functions (`useShows`, `useSearch`) that encapsulate business logic and data fetching.
- `src/shared`: Contains components (`HorizontalScroller`, `LoadingSpinner`) and composables (`useTheme`) that are used across multiple features.
- `src/layout`: Holds main layout components like the `AppHeader`.
- `src/services`: Includes the `api.ts` file, which is an Axios instance configured for the TVmaze API.

### Pages

The application is a Single Page Application (SPA) with three main pages managed by `vue-router`:

#### 1. Listings Page (`/`)

![image](./docs/listings.png)

- **Purpose**: The main dashboard for browsing TV shows.
- **Component**: `src/shows/pages/Listings.vue`
- **Logic**: Managed by the `useShows` composable, which fetches shows, groups them by genre, and sorts them by rating.
- **Key Components**:
  - `GenreTabs`: Allows users to quickly navigate to a specific genre section on the page.
  - `ShowsCarousel`: Displays shows for each genre in a horizontal, virtualized list for optimal performance, powered by `@tanstack/vue-virtual`. It uses the shared `HorizontalScroller` component for its base structure.
  - `Pagination`: Allows users to navigate through the paginated results from the TVmaze API.

#### 2. Search Page (`/search`)

![image](./docs/search.png)

- **Purpose**: Allows users to search for shows by name.
- **Component**: `src/shows/pages/Search.vue`
- **Logic**: Managed by the `useSearch` composable. The search input is debounced by 300ms to avoid excessive API calls while the user is typing.
- **Key Components**:
  - `ShowGrid`: Renders the search results in a responsive grid layout.

#### 3. Show Details Page (`/show/:id`)

![image](./docs/details.png)

- **Purpose**: Displays detailed information about a single show.
- **Component**: `src/shows/pages/ShowDetails.vue`
- **Implementation**: This page is **lazy-loaded** to improve initial application load time. It fetches detailed show information, including cast and crew, using the `useShowDetails` composable.

This structure separates concerns effectively, making the codebase maintainable and scalable. The use of composables for logic and shared components for UI promotes code reuse and follows modern Vue development patterns.

## State Management, API Fetching & Data Modeling

The application uses a robust strategy for state management, separating server-side cache from client-side UI state.

### Server State: TanStack Query (Vue Query)

All asynchronous operations and server-side state are managed by **Vue Query**. This provides a declarative, hook-based API to handle fetching, caching, and updating data, which greatly simplifies the logic.

- **`useShows`**: This composable fetches the main list of shows. To optimize rendering and data access, it transforms the flat array from the API into two more efficient data structures:
  - `showsById`: An object that maps show IDs to show objects (`Record<number, Show>`). This provides O(1) lookup time when retrieving show data by its ID, which is useful when rendering the genre carousels.
  - `genres`: An object that maps a genre name to an array of show IDs belonging to that genre (`Record<string, number[]>`). This structure makes it easy to iterate through genres and then retrieve the corresponding shows from the `showsById` map.
- **`useSearch`**: Manages the search functionality. It fetches data based on the user's query and leverages Vue Query's `enabled` option to prevent API calls for empty queries.
- **`useShowDetails`**: Fetches all necessary data for the details page, including the show's main information, cast, and episode list. It runs multiple queries in parallel for efficiency.

### Client-Side State: Pinia

For simple, global UI state that is not tied to the server, **Pinia** is used. It provides a lightweight and type-safe store.

- `src/store/theme.ts`: Manages the application's current theme (e.g., light/dark mode) and persists the user's choice to `localStorage`.
- `src/store/language.ts`: Manages the application's current language for internationalization (i18n) and also persists the selection.

### API Layer: Axios

All communication with the TVmaze API is centralized in `src/services/api.ts`. This file configures an **Axios** instance with the base URL and exports a set of functions for each API endpoint (e.g., `getShows`, `searchShows`). This approach decouples the data-fetching logic from the components and composables, making the code more modular and easier to test.

## Styling

Tailwind CSS provides a utility-first approach to styling that enables rapid development of responsive, consistent UIs without writing custom CSS. It’s also simple to use.

## Perfomance

- **Virtualization**: The horizontal carousels use **TanStack Virtual** to render only the visible items, ensuring smooth performance even with hundrends of shows.
- **Code Splitting**: Routes are code-split using dynamic `import()` statements, so users only download the code they need for the page they are viewing.

## Testing

The project aims for a high level of test coverage, focusing on unit and component tests to ensure reliability and prevent regressions.

### Test Organization

- All test files end with the `.spec.ts` suffix.
- Tests are co-located with the source code in `__tests__` directories, making it easy to find the tests for a specific component or composable.

### Core Testing Utilities

To streamline the testing process and reduce boilerplate, the project uses custom test utilities found in `src/test/utils`:

- **`mountWithPlugins`**: A helper function that wraps `@vue/test-utils`'s `mount` method. It automatically installs mock versions of `vue-router`, `vue-i18n`, and `pinia` for every component test, providing a consistent testing environment.
- **`renderComposable`**: A utility for testing composables in isolation. It mounts the composable within a small wrapper component, providing it with the necessary Vue context and mock plugins (like `VueQueryPlugin` and `Pinia`) so its behavior can be tested independently of a full page.

1.  **Component Tests**: These tests verify that components render correctly and respond to user interaction as expected. The typical workflow is:

    - Mount the component using the `mountWithPlugins` helper.
    - Find elements in the rendered output.
    - Simulate user events (e.g., clicks) using `.trigger()`.
    - Assert that the component's output or emitted events match the expected outcome.

2.  **Composable Tests**: These tests focus on the business logic encapsulated within composables. The workflow is:
    - Render the composable using the `renderComposable` helper.
    - Call functions returned by the composable.
    - Assert that the reactive state (e.g., `ref` or `computed`) updates correctly.
    - For composables that fetch data, API calls are mocked, and assertions are made on the final state (e.g., `loading`, `error`, `data`).
