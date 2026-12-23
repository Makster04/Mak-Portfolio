import EconomicEvaluation from "../../assets/evaluation_2008_recession.png";
import NBAClustering from "../../assets/NBA_Clustering.png";
import NBAGraph from "../../assets/NBA_Graph.png";
import RegimeScores from "../../assets/ds/regime_classification_scores.webp";
import ProphetJobs from "../../assets/ds/prophet_jobs_forecast.webp";
import RegimeForecast from "../../assets/ds/regime_forecast_summary.webp";
import NBATradeScenario from "../../assets/ds/nba_trade_scenario.webp";
import NBAShapTradeValue from "../../assets/ds/nba_shap_trade_value.webp";
import CouchbaseProcess from "../../assets/ds/couchbase_process_diagram.webp";
import CouchbaseArchitecture from "../../assets/ds/couchbase_data_architecture.webp";
import CouchbaseTailscale from "../../assets/ds/couchbase_tailscale_challenge.webp";
import CouchbaseVsMySQL from "../../assets/ds/couchbase_vs_mysql.webp";
import HousingTierPriceChange from "../../assets/ds/housing_tier_price_change.webp";
import HousingPendingDirection from "../../assets/ds/housing_pending_price_direction.webp";
import HousingPendingBoxplot from "../../assets/ds/housing_pending_boxplot.webp";
import HousingTierQQ from "../../assets/ds/housing_tier_qq_plots.webp";
import HousingMarketShift from "../../assets/ds/housing_market_shift_2022_2025.webp";
import HousingSqftPriceGrowth from "../../assets/ds/housing_sqft_price_growth.webp";
import HousingIncomeByHomeSize from "../../assets/ds/housing_income_by_home_size.webp";
import HousingPriceIncreaseTree from "../../assets/ds/housing_price_increase_tree.webp";
import ExportsEntryRate from "../../assets/ds/exports_entry_rate_by_cutoff.webp";
import ExportsConfusion from "../../assets/ds/exports_confusion_matrices.webp";
import ExportsShortlist from "../../assets/ds/exports_equal_shortlist.webp";
import ExportsFeatureImportance from "../../assets/ds/exports_feature_importance.webp";

const projectData2 = [
  {
    title: "Economic Regime Radar: Macroeconomic Forecasting & Early-Warning System",
    badge: "Capstone Project",
    period: "Apr 2025",
    about: "Forecasting tool that predicts U.S. macroeconomic regimes using hybrid time-series models and SHAP interpretability.",
    role: "Led end-to-end model development, building a hybrid pipeline with XGBoost, Prophet, and VAR; engineered lag features, applied SMOTE balancing, and visualized interpretability with SHAP.",
    metrics: [
      { value: "83.7%", label: "Accuracy on 49 randomly held-out quarters" },
      { value: "0.933", label: "Recession F1 on 7 held-out quarters" },
    ],
    highlights: [
      "Problem: traditional economic forecasts are described as vague and too late to act on, so CFOs, fund managers, and central banks need a clear forward signal of the next quarter's regime (Boom, Stable, Slowdown, Recession).",
      "Approach: built lag and 4-quarter rolling features from FRED and BLS economic indicators, forecast indicators with VAR, Prophet, and XGBoost, then classified regimes with a SMOTE-balanced XGBoost model explained by SHAP.",
      "Result: reproduced the rule-based regime labels on a 49-quarter random holdout with 83.7% accuracy and Recession F1 0.933 (7 quarters); Slowdown was the weakest class at F1 0.692 (13 quarters).",
    ],
    tools: ["XGBoost", "Prophet", "statsmodels", "SHAP", "imbalanced-learn", "scikit-learn", "pandas", "SQLite"],
    images: [
      {
        src: EconomicEvaluation,
        alt: "Evaluation around the 2008 downturn: regime-change detection lead time, SHAP feature importance over time, and classification errors",
      },
      {
        src: RegimeScores,
        alt: "Economic regimes by quarter with the model's regime-change prediction score",
      },
      {
        src: ProphetJobs,
        alt: "Prophet forecast of jobs added after COVID with a 95% interval",
      },
      {
        src: RegimeForecast,
        alt: "2025 regime forecast summary with SHAP drivers",
      },
    ],
    links: [
      {
        type: "presentation",
        label: "Presentation (PDF)",
        href: "https://github.com/Makster04/FINAL_CAPSTONE_PROJECT/blob/main/Final_Capstone_Project_Presentation.pdf?raw=1",
      },
      {
        type: "notebook",
        label: "Notebook",
        href: "https://github.com/Makster04/FINAL_CAPSTONE_PROJECT/blob/main/Notebook.ipynb",
      },
      {
        type: "github",
        label: "GitHub Repo",
        href: "https://github.com/Makster04/FINAL_CAPSTONE_PROJECT",
      },
    ],
  },
  {
    title: "Data-Driven Trade Secrets: NBA Player Archetype Clustering & Trade Valuation",
    badge: "Phase 4 Project",
    period: "Mar 2025",
    about: "Machine learning project that evaluates NBA trade fairness by clustering players into archetypes and calculating interpretable trade value metrics.",
    role: "Designed unsupervised clustering and supervised trade-value models; built interpretable insights using SHAP and dimensionality reduction (PCA, t-SNE).",
    metrics: [
      { value: "0.972", label: "Trade Value Index R², 10-fold CV, 184 players" },
      { value: "0.960", label: "Salary Cap Impact test R², tuned, 184 players" },
      { value: "0.927", label: "Player Fit Index test R², from 184 players" },
    ],
    highlights: [
      "Problem: existing NBA trade models are often subjective and lack transparency, so front offices need an objective way to judge trade fairness across player performance, team fit, and salary.",
      "Approach: merged Basketball-Reference stats, team ratings, and contracts for 184 players in SQLite, clustered 18 scaled stats into 3 archetypes with K-Means, and scored players with three formula-based indices.",
      "Result: Random Forests predicted the indices with R² of 0.927 (Player Fit, test split), 0.972 (Trade Value, 10-fold CV), and 0.960 (Salary Cap Impact, test split); SHAP plots show which inputs raise or lower each score.",
    ],
    tools: ["pandas", "SQLite", "scikit-learn", "SHAP", "Matplotlib", "seaborn", "NumPy"],
    images: [
      {
        src: NBAClustering,
        alt: "K-Means player clusters shown with PCA and t-SNE",
      },
      {
        src: NBATradeScenario,
        alt: "Trade scenario chart plotting Trade Value Index against Player Fit Index for example players",
      },
      {
        src: NBAShapTradeValue,
        alt: "SHAP summary of the features driving the Trade Value Index",
      },
    ],
    links: [
      {
        type: "presentation",
        label: "Presentation (PDF)",
        href: "https://github.com/Makster04/Phase_4_Project/blob/main/PowerPoint_Phase4Project.pdf?raw=1",
      },
      {
        type: "notebook",
        label: "Notebook",
        href: "https://github.com/Makster04/Phase_4_Project/blob/main/Project.ipynb",
      },
      {
        type: "github",
        label: "GitHub Repo",
        href: "https://github.com/Makster04/Phase_4_Project",
      },
    ],
  },
  {
    title: "NBA Trade Markets: Team Trade & Salary-Cap Analytics Dashboard",
    badge: "Tableau Dashboard",
    period: "",
    about: "Interactive Tableau dashboard that benchmarks team trade positioning across player talent, contract efficiency, and financial flexibility.",
    role: "Designed and implemented the dashboard architecture.",
    metrics: [],
    highlights: [
      "Purpose: benchmark each team's trade positioning across player talent, contract efficiency, and financial flexibility.",
      "Metric: a Trade Health Index (THI) built from Z-scored KPIs.",
      "Interactivity: dynamic filters plus LOD and parameter controls.",
    ],
    tools: ["Tableau", "SQL", "Excel / CSV", "Python (data prep)"],
    images: [
      {
        src: NBAGraph,
        alt: "Chart of cap space versus payroll tax burden for each NBA team",
      },
    ],
    links: [
      {
        type: "dashboard",
        label: "View Live Dashboard",
        href: "https://public.tableau.com/app/profile/mak.trnka/viz/NBATradeMarkets/Dashboard2",
      },
    ],
  },
  {
    title: "The Talent Database: Using Couchbase to Find Recruitment Leads",
    badge: "DATS 6102 Couchbase Project",
    period: "Fall 2026",
    about: "NoSQL recruitment-lead database in Couchbase that stores 400 synthetic LinkedIn-style candidate profiles and 1,000 company records as JSON documents, queried with SQL++ so recruiters can find matching candidates faster.",
    role: "Group 3 team project with Galileo Perricone, Arpita Gonnade, Constantine Zhang, and Alexei Kiliakov. Contributed to the Couchbase data model, SQL++ recruitment queries, and the slide deck.",
    metrics: [
      { value: "1,400", label: "JSON documents in two Couchbase collections (1,000 companies, 400 profiles)" },
      { value: "216", label: "Candidates with at least two employers and two distinct roles" },
      { value: "149", label: "Candidates ranked by how many of four company skill keywords they match" },
    ],
    highlights: [
      "Problem: staffing agencies and recruiters spend too much time searching for candidates who match a hiring need, so the goal was a database that surfaces recruitment leads faster.",
      "Approach: started from the Kaggle LinkedIn Professional Profiles dataset, used the Python Faker library to replace personally identifiable information with 400 synthetic profiles, and loaded them with 1,000 company records into a Couchbase bucket (scope LinkedIn_datafinal). Teammates shared one database over a private Tailscale network.",
      "Queries: four SQL++ recruiter scenarios found candidates with varied work history (216 profiles), ranked the most active LinkedIn posters (184 with at least one post), shortlisted 9 candidates matching three or more skill keywords from OptiMetrics' profile, and ranked 149 candidates by match percentage with their missing skills.",
      "Comparison: weighed Couchbase against MySQL and MongoDB. Couchbase added fields without schema changes and returned a profile with its embedded work history in one lookup, while MySQL needs a column and a join. AI tools were used only to troubleshoot the Tailscale setup.",
    ],
    tools: ["Couchbase", "SQL++", "NoSQL", "Python", "Faker", "Tailscale", "JSON"],
    images: [
      {
        src: CouchbaseProcess,
        alt: "Process diagram: Kaggle people and company CSVs become 400 synthetic profiles and 1,000 company records, loaded into Couchbase and queried with SQL++",
      },
      {
        src: CouchbaseArchitecture,
        alt: "Couchbase data architecture: bucket_project, scope LinkedIn_datafinal, with company_information (1,000 documents) and people_profiles (400 documents) collections",
      },
      {
        src: CouchbaseTailscale,
        alt: "Challenge and solution slide: sharing the database across team networks was solved with a private Tailscale network",
      },
      {
        src: CouchbaseVsMySQL,
        alt: "Comparison table of Couchbase NoSQL versus MySQL for adding fields, profile lookups, resume search, and query language",
      },
    ],
    links: [],
  },
  {
    title: "Real-Estate in Motion: Post-COVID U.S. Housing Market Analysis (Part #1)",
    badge: "DATS 6101 Project 1",
    period: "Fall 2026",
    about: "Statistical analysis of Realtors.com MLS housing data for U.S. metro areas, testing how listing prices, pending ratios, price reductions, and seasonal listing counts changed from June 2023 to August 2026.",
    role: "Team project with Mia Alecia Goins. Cleaned the data in R, engineered features, and ran the ANOVA, Tukey, and chi-square hypothesis tests behind four SMART questions.",
    metrics: [
      { value: "F = 29.8", label: "ANOVA on price growth across four metro size tiers (p = 3.77e-18)" },
      { value: "+6.01% vs +2.78%", label: "Avg. price change in metros with rising vs falling pending ratio (p = 0.045)" },
      { value: "925", label: "Metro areas analyzed, Realtors.com data from June 2017 to August 2026" },
    ],
    highlights: [
      "Problem: how did the post-COVID housing market move across metro sizes, market heat, states, and seasons, and were those differences statistically real?",
      "Approach: cleaned the raw Realtors.com metro data in R, added price-increase, state, month, and year fields, log-transformed skewed variables, then tested four SMART questions with ANOVA, Tukey post-hoc comparisons, and chi-square tests at alpha 0.05.",
      "Result: price growth differed by metro size, with the largest metros rising significantly less than all three smaller tiers; metros with a rising pending ratio saw prices rise about twice as much, and 67.9% of them saw prices go up versus 55.5% of the rest.",
      "Also found: average price-reduction share differed across the 925 metros (F = 26.2) and across states (F = 148), and monthly total listings varied across the year (F = 5.93, p = 9.8e-10).",
    ],
    tools: ["R", "R Markdown", "ANOVA", "Tukey HSD", "Chi-square", "ggplot2"],
    images: [
      {
        src: HousingTierPriceChange,
        alt: "Bar chart of average percent change in median listing price by metro-size tier: Tier 1 -3.53%, Tier 2 3.59%, Tier 3 5.57%, Tier 4 8.42%",
      },
      {
        src: HousingPendingDirection,
        alt: "Stacked bars: 67.9% of metros with a rising pending ratio saw prices increase versus 55.5% of metros with a falling pending ratio",
      },
      {
        src: HousingPendingBoxplot,
        alt: "Boxplot of log listing-price change for metros with increased versus decreased pending ratio",
      },
      {
        src: HousingTierQQ,
        alt: "Q-Q plots of log listing-price change for each of the four metro-size tiers",
      },
    ],
    links: [
      {
        type: "notebook",
        label: "Summary Paper (HTML)",
        href: "https://makster04.github.io/DATS6101_Project1/Project_1_Summary_Paper.html",
      },
      {
        type: "presentation",
        label: "Summary Paper (PDF)",
        href: "https://github.com/Makster04/DATS6101_Project1/blob/main/Project_1_Summary_Paper.pdf?raw=1",
      },
      {
        type: "github",
        label: "GitHub Repo",
        href: "https://github.com/Makster04/DATS6101_Project1",
      },
    ],
  },
  {
    title: "Real-Estate in Motion: Post-COVID U.S. Housing Market Analysis (Part #2)",
    badge: "DATS 6101 Project 2",
    period: "Fall 2026",
    about: "Regression and classification models that join Realtor.com metro listings with U.S. Census income and household-size data to find what is linked to listing-price growth, price cuts, and price increases across metro areas.",
    role: "Team project with Mia Alecia Goins. Built and compared the linear regression, logistic regression, and decision-tree models in R and co-wrote the summary paper.",
    metrics: [
      { value: "+0.87 pts", label: "Price growth per extra point of yearly square-footage growth (Jun 2022 to Jun 2025)" },
      { value: "86%", label: "Decision-tree test accuracy predicting price increases, vs 81% for always guessing increase" },
      { value: "V = 0.19", label: "Cramér's V between home size and income tier: a real but weak link" },
    ],
    highlights: [
      "Problem: after Part 1 showed prices moved differently by metro, which housing and household factors are actually linked to listing-price growth, price cuts, and price increases?",
      "Approach: joined Realtor.com listings with Census ACS median household income (inflation-adjusted with the CPI) and household size, then ran multiple linear regression, a regression tree, a chi-square test, multinomial logistic regression, and classification trees.",
      "Result: square-footage growth had the strongest link to price growth, while real income growth was not significant (p = 0.58). Home size alone placed a metro in its income tier 38% of the time versus 29% for a baseline.",
      "Price cuts and increases: active listing count had the strongest link to price-reduction share, and higher-income metros had slightly fewer cuts, though the model explains only about 5% of the variation. The best logistic model reached an ROC AUC of 0.904, and the full tree caught 95% of price increases but often missed the cases without one.",
    ],
    tools: ["R", "R Markdown", "Linear regression", "Logistic regression", "Decision trees (rpart)", "caret", "ggplot2"],
    images: [
      {
        src: HousingMarketShift,
        alt: "Bar charts comparing median listing price, square footage, pending ratio, and real household income across matched metros in June 2022 and June 2025",
      },
      {
        src: HousingSqftPriceGrowth,
        alt: "Scatterplot of annual square-footage growth against annual listing-price growth by metro, with an upward trend line",
      },
      {
        src: HousingIncomeByHomeSize,
        alt: "Heatmap of the share of metros in each household-income tier for each square-footage tier",
      },
      {
        src: HousingPriceIncreaseTree,
        alt: "Decision tree predicting whether a metro has a price increase, splitting on total listing count and renter-occupied household size",
      },
    ],
    links: [
      {
        type: "notebook",
        label: "Summary Paper (HTML)",
        href: "https://makster04.github.io/DATS6101_Project1/Project_2_Summary_Paper.html",
      },
      {
        type: "presentation",
        label: "Summary Paper (PDF)",
        href: "https://github.com/Makster04/DATS6101_Project1/blob/main/Project_2_Summary_Paper.pdf?raw=1",
      },
      {
        type: "github",
        label: "GitHub Repo",
        href: "https://github.com/Makster04/DATS6101_Project1",
      },
    ],
  },
  {
    title: "Forecasting the Next Breakout Exports: Predictive Analytics & Classification",
    badge: "DATS 6103 Final Project",
    period: "Fall 2026",
    about: "Machine-learning forecast of which commodities will break into a country's top 10% of exports the next year, built from UN Global Commodity Trade Statistics for 100 reporting countries (2003 to 2016) to help export-promotion agencies and development banks build a watchlist.",
    role: "Team project with Galileo Frank Perricone and Miguel Sanchez Zanella. Co-built the logistic regression and random forest pipeline in Python, compared both against a one-below-the-cutoff rule, and co-presented the results.",
    metrics: [
      { value: "42.8%", label: "Next-year entry rate for products ranked just below the top-10% cutoff, vs 1.6% overall" },
      { value: "0.192", label: "Random forest F1 on 2013 to 2016 test years (logistic regression 0.181; cutoff rule 0.073)" },
      { value: "42 vs 27", label: "Breakouts found in an equal 92-product 2016 shortlist: cutoff rule vs random forest" },
    ],
    highlights: [
      "Problem: export-promotion agencies and market-research teams have limited time to investigate products, and current rankings only show existing leaders. Which products now outside a country's top 10% of exports by value will enter it next year?",
      "Approach: built 660,438 country-commodity modeling rows from 1.7M export records, using only information available before the outcome year (value and weight shares, growth, and commodity category). Trained through 2010, validated on 2011 to 2012, and tested on 2013 to 2016.",
      "Result: both logistic regression and a random forest beat the majority-class and cutoff baselines on F1 in every test year (ROC AUC 0.863 and 0.872), and a product's current share of national export value was the strongest signal while recent growth added little.",
      "Takeaway: models suit broad screening (the forest flagged 324 of 2,498 products to catch the 2016 entrants), but with a small review budget the cutoff rule finds more breakouts. Predicted probabilities are uncalibrated and the results are associations, not causal.",
    ],
    tools: ["Python", "scikit-learn", "Logistic regression", "Random forest", "pandas", "Jupyter"],
    images: [
      {
        src: ExportsEntryRate,
        alt: "Bar chart of next-year entry rate by distance below the top-10% cutoff: 42.8% for one rank below, falling to 0.4% for more than 100 ranks below",
      },
      {
        src: ExportsConfusion,
        alt: "Confusion matrices for logistic regression and random forest on 2013 to 2016 test years: logistic caught 37.4% of entrants, random forest 32.1%",
      },
      {
        src: ExportsShortlist,
        alt: "Bar chart of actual breakouts found in an equal 92-product 2016 shortlist: closest to cutoff 42, random forest 27, logistic regression 17",
      },
      {
        src: ExportsFeatureImportance,
        alt: "Logistic regression coefficients and random forest feature importance; current value share is the strongest predictor in both",
      },
    ],
    links: [
      {
        type: "notebook",
        label: "Summary Paper (HTML)",
        href: "https://htmlpreview.github.io/?https://github.com/Makster04/DATS6103_PROJECT/blob/main/breakout-exports-report.html",
      },
      {
        type: "presentation",
        label: "Summary Paper (PDF)",
        href: "https://github.com/Makster04/DATS6103_PROJECT/blob/main/Final_Project_%20DATS%206103.pdf?raw=1",
      },
      {
        type: "github",
        label: "GitHub Repo",
        href: "https://github.com/Makster04/DATS6103_PROJECT",
      },
    ],
  },
];

export default projectData2;
