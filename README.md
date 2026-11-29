# Automatic System for Detecting Trends in Fashion

An AI-powered fashion trend detection system that analyses fashion images and historical H&M sales data to identify popular clothing categories, patterns and colour palettes.

## About the Project

The Automatic System for Detecting Trends in Fashion combines image-based analysis and historical sales information to identify fashion trends.

The system processes existing fashion datasets, analyses clothing attributes, calculates combined trend scores and uses Google Gemini to generate natural-language explanations and recommendations.

An interactive React dashboard allows users to explore fashion trends, sales patterns and AI-generated insights.

## Key Features

- **Fashion Image Analysis:** Analyses fashion images to identify clothing categories, patterns and colours.
- **Trend Detection:** Identifies frequently occurring fashion categories and patterns.
- **Historical Sales Analysis:** Analyses H&M sales data to understand product popularity and sales patterns.
- **Combined Trend Analysis:** Combines image-based and sales-based percentages to calculate trend scores.
- **AI-Powered Insights:** Uses Google Gemini to generate trend explanations and recommendations.
- **Interactive Dashboard:** Displays fashion trends, charts, sales information and AI insights.
- **Automated Update Configuration:** Uses APScheduler to configure periodic updates at three-day intervals.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React 18, JavaScript, Vite |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Icons | Lucide React |
| API Communication | Axios |
| Backend | Python, Flask |
| Image Analysis | CLIP, Python |
| Data Processing | Pandas |
| Database | SQLite |
| AI Insights | Google Gemini API |
| Scheduling | APScheduler |

## Datasets

The project uses existing datasets and does not rely on live social-media scraping.

### 1. Fashionpedia

- Source: Hugging Face – `divyaswamy/fashionpedia_subset`
- Used for fashion image analysis and clothing attribute identification.
- Analysed a subset of 115 image records during initial experimentation.

### 2. H&M Historical Sales Dataset

- Used to analyse historical product sales and popularity.
- Helps identify sales patterns across clothing categories, colours and patterns.

## How the System Works

1. Existing fashion images and historical sales data are collected.
2. Fashion images are analysed to identify clothing categories, patterns and colours.
3. Historical sales information is processed using Python and Pandas.
4. Image-based and sales-based results are combined to calculate trend scores.
5. Google Gemini generates explanations and recommendations from the analysis.
6. The results are displayed through an interactive React dashboard.

## Combined Trend Score Calculation

The system combines image-based percentages and sales-based percentages with equal weightage.

**Formula:**

Combined Trend Score = (Image Percentage × 0.5) + (Sales Percentage × 0.5)

The scores represent the datasets used in this project and should not be interpreted as percentages of the entire global fashion market.

## Application Pages

### 1. Dashboard
- Displays an overview of the project.
- Shows record counters for image tags, trends and sales data.
- Presents top-ranking trends and AI highlights.

### 2. Fashion Trends
- Clothing category distribution chart.
- Pattern distribution chart.
- Clothing colour distribution chart.

### 3. Combined Trend Analysis
- Displays top-ranked fashion categories and patterns.
- Compares image detection percentages with H&M sales percentages.
- Provides a sortable trend comparison table.

### 4. H&M Sales Analysis
- Monthly sales distribution.
- Monthly growth analysis.
- Category popularity rankings.
- Summary statistics.

### 5. AI Insights
- Displays Gemini-generated trend analysis.
- Provides trend explanations and merchandising recommendations.

### 6. Image Tags
- Displays image-tag records.
- Supports searching and filtering.
- Includes a form to add new image-tag records.

## Backend API Endpoints

The React frontend communicates with the Flask backend through the following endpoints.

| Endpoint | Method | Purpose |
|---|---|---|
| `/` | GET | Backend status |
| `/api/image-tags` | GET / POST | Retrieve and add image tags |
| `/api/fashionpedia` | GET | Fashionpedia results |
| `/api/trends` | GET / POST | Fashion trend records |
| `/api/combined-trends` | GET | Combined trend scores |
| `/api/hm-sales` | GET | Historical sales data |
| `/api/hm-monthly-sales` | GET | Monthly sales information |
| `/api/hm-growth` | GET | Monthly growth information |
| `/api/hm-comparisons` | GET | Sales and trend comparisons |
| `/api/hm-popularity` | GET | Product popularity scores |
| `/api/ai-analysis` | GET | Gemini AI analysis |

## Project Structure

```text
Fashion-Trend-Detection/
│
├── Backend/
│   ├── app.py
│   ├── database.py
│   ├── init_db.py
│   ├── import_fashionpedia.py
│   ├── import_hm_data.py
│   ├── import_image_tags.py
│   ├── trend_detector.py
│   ├── combined_trend_detector.py
│   ├── trend_analyzer.py
│   ├── scheduler.py
│   └── requirements.txt
│
├── fashion/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Python installed
- Node.js and npm installed
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Rishitha-2008/Fashion-Trend-Detection.git
cd Fashion-Trend-Detection
```

### 2. Set Up the Backend

```bash
cd Backend
py -m pip install -r requirements.txt
```

Initialize the database:

```bash
py init_db.py
```

Configure your Gemini API key in a `.env` file inside the `Backend` folder:

```env
GEMINI_API_KEY=your_api_key_here
```

Prepare the required dataset files in their expected directories and run the corresponding import scripts before starting the application.

Run the required trend detection scripts to generate trend records.

### 3. Start the Backend

From the `Backend` directory:

```bash
py app.py
```

Backend address:

`http://127.0.0.1:5000/`

### 4. Set Up the Frontend

Open another terminal and navigate to the frontend folder:

```bash
cd fashion
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173/`

Keep both frontend and backend running while using the application.

### 5. Production Build

To generate an optimized frontend build:

```bash
npm run build
```

The generated files will be placed in the `dist/` directory.

## Future Enhancements

- Improve image classification accuracy.
- Expand the range of fashion categories and attributes.
- Include more historical fashion datasets