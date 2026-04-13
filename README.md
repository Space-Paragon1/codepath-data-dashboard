# Web Development Project 5 - *Brewery Dashboard*

Submitted by: **Alex Umeasalugo**

This web app: **A data dashboard that fetches and displays U.S. brewery information from the Open Brewery DB API. Users can browse 200+ breweries, view summary statistics, and filter the list by name/city, brewery type, and state simultaneously.**

Time spent: **2** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - The dashboard displays 200 breweries fetched from the Open Brewery DB API, one per row
  - Each row includes the brewery name (with website link), type badge, location (city + state), phone number, and street address
- [x] **`useEffect` React hook and `async`/`await` are used**
- [x] **The app dashboard includes at least three summary statistics about the data** 
  - The app dashboard includes five summary statistics:
    - *Total number of breweries fetched*
    - *Number of unique U.S. states covered*
    - *Most common brewery type (with count)*
    - *Top state by brewery count*
    - *Percentage of breweries that have a website*
- [x] **A search bar allows the user to search for an item in the fetched data**
  - The search bar filters by brewery name or city
  - The list of results dynamically updates as the user types into the search bar
- [x] **An additional filter allows the user to restrict displayed items by specified categories**
  - A brewery type dropdown filters by type (micro, nano, regional, brewpub, large, etc.)
  - The dashboard list dynamically updates as the user adjusts the filter

The following **optional** features are implemented:

- [x] Multiple filters can be applied simultaneously
- [x] Filters use different input types
  - Text input (search bar) and dropdown selects (type filter, state filter)

The following **additional** features are implemented:

* [x] Color-coded brewery type badges for quick visual identification
* [x] Second dropdown filter for U.S. state, applied alongside the type filter and search
* [x] Live results count showing how many breweries match the current filters
* [x] Clickable "Visit site ↗" links for breweries that have a website
* [x] Phone numbers are auto-formatted to `(XXX) XXX-XXXX` format
* [x] Clear (✕) button to quickly reset the search input
* [x] Loading spinner and error state handling

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='https://imgur.com/a/IjcAeDS' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ...  
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

Describe any challenges encountered while building the app.

## License

    Copyright 2026 Your Name Here

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
