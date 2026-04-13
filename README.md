# Web Development Project 6 - Brewery Dashboard

Submitted by: Alex Umeasalugo

This web app: A data dashboard that fetches and displays U.S. brewery information from the Open Brewery DB API. Users can browse 200+ breweries, filter by name/city, type, and state, view summary statistics, explore two data visualizations, and click into a detail page for any brewery — each with its own unique URL.

Time spent: **4** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Clicking on an item in the list view displays more details about it**
  - Clicking on a brewery name in the dashboard navigates to a detail view for that brewery
  - Detail view includes full address, phone, website, coordinates with a Google Maps link, brewery type description, and DB record ID — none of which appear in the dashboard list
  - The same sidebar (with stats and filters) is displayed in the detail view as in the dashboard view
- [x] **Each detail view of an item has a direct, unique URL link to that item's detail view page**
  - URLs follow the pattern `/brewery/:id` (e.g. `/brewery/madtree-brewing-cincinnati`)
- [x] **The app includes at least two unique charts developed using the fetched data that tell an interesting story**
  - **Breweries by Type** — horizontal bar chart showing the count per brewery type, color-coded by category
  - **Top 10 States** — horizontal bar chart showing which U.S. states have the most breweries
  - Both charts are incorporated into the dashboard view above the brewery list


The following **optional** features are implemented:

- [x] The site's customized dashboard contains more content that explains what is interesting about the data
  - Each detail page includes a brewery type description blurb explaining what that type of brewery means
  - A "More Breweries in [City]" section on each detail page surfaces related breweries in the same city
- [x] The site allows users to toggle between different data visualizations
  - A "Hide Charts / Show Charts" button toggles the chart section on and off

  
The following **additional** features are implemented:

* [x] Persistent sidebar with stats and filters — shown on both the dashboard and every detail page
* [x] Multiple filters (search by name/city, brewery type dropdown, state dropdown) can be applied simultaneously
* [x] Color-coded brewery type badges for quick visual identification
* [x] Live results count showing how many breweries match the current filters
* [x] Clickable "Visit site ↗" links for breweries that have a website
* [x] Google Maps link on detail page when latitude/longitude data is available
* [x] Phone numbers are auto-formatted to `(XXX) XXX-XXXX` format
* [x] Clear (✕) button to quickly reset the search input
* [x] Loading spinner and error state handling

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='https://imgur.com/a/DUW8Pyf' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ...  
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

Describe any challenges encountered while building the app.

## License

    Copyright 2026 Alex Umeasalugo

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
