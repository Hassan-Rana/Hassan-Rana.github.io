import type { Project } from './types';

/**
 * Projects shown in the "Featured projects" section, in this order.
 *
 * Honesty rules used on this site:
 *  - status "placeholder" = the project still needs real details from you;
 *    the card shows a clear "details to confirm" badge.
 *  - outcomes with verified: false are labelled "unverified" on the card.
 *  - links with href: null show as "link coming soon" instead of a broken link.
 *
 * To add a project, copy one block, give it a new unique slug, and edit the text.
 * To add a screenshot, put it in /public/images/projects/ and set
 *   image: { src: '/images/projects/your-file.png', alt: 'What the image shows' }
 */
export const projects: Project[] = [
  {
    slug: 'flat-watch-debrecen',
    title: 'Flat-Watch Debrecen — Rental Matching Platform',
    period: 'Fall 2026',
    status: 'completed',
    summary:
      'A team project started at an agentic AI hackathon: a platform that matches tenants in Debrecen with apartments, private rooms and bed spaces, and explains why each place fits.',
    problem:
      'Students and newcomers in Debrecen search through scattered rental ads, lose time on places that don’t fit and risk rental scams. Landlords get many unsuitable enquiries.',
    methodology:
      'Built an agent pipeline that reads listing text, works out the real monthly cost and the commute to campus, flags scam signs and gives each listing an explained match score, with saved-search alerts and in-app chat between tenants and landlords.',
    technologies: ['Python', 'Streamlit', 'Agentic AI', 'OpenStreetMap', 'SQLite'],
    outcomes: [
      { text: 'Working prototype with tenant, landlord and moderator roles and 50 automated tests.', verified: true },
    ],
    links: [{ label: 'Source code on GitHub', href: 'https://github.com/Pelusharaz/Flat_watch' }],
  },
  {
    slug: 'nlp-multi-agent-synthesizer',
    title: 'NLP Multi-Agent Synthesizer & Reviewer',
    period: 'Spring 2026',
    status: 'completed',
    featured: true,
    summary:
      'A multi-agent NLP pipeline on Llama 3.1 (8B), where specialised agents analyse a text, judge its tone, write a report and check each other’s work.',
    problem:
      'A single prompt to a language model can miss details, make unchecked claims or misread the tone of a text. The question was whether splitting the work across specialised, cross-checking agents gives better results than one prompt.',
    methodology:
      'Built Analyst, Tone, Synthesizer and Reviewer agents running on Llama 3.1 (8B) through Ollama. The Tone agent judges sentiment, formality, politeness, confidence and emotions, and an independent rule-based tone checker cross-validates it. The Reviewer sends drafts back until they are faithful to the source, and the pipeline is benchmarked against a single-prompt baseline on a labelled set of texts.',
    technologies: ['Python', 'Llama 3.1 (8B)', 'Ollama', 'Multi-agent pipeline', 'Tone analysis', 'Streamlit'],
    outcomes: [
      {
        text: 'Benchmark comparison against the single-prompt baseline — results to be added.',
        verified: false,
      },
    ],
    links: [
      { label: 'Source code on GitHub', href: 'https://github.com/Hassan-Rana/nlp-multi-agent-reviewer' },
      { label: 'Project report', href: '/reports/nlp-multi-agent.html' },
    ],
  },
  {
    slug: 'air-quality-aqi-rapidminer',
    title: 'Air Quality Assessment & AQI Prediction',
    period: 'Fall 2025',
    status: 'completed',
    summary:
      'Predicts the Air Quality Index for today and the next two days in six cities of the Indian subcontinent from historical and current data, taking into account festivals, events and seasons that add to pollution.',
    problem:
      'Air quality in South Asian cities swings sharply around occasions such as Diwali, New Year and Shab-e-Barat fireworks, Lohri bonfires and the crop-burning and winter smog seasons. The aim was to predict AQI from past and current pollution data while accounting for these events.',
    methodology:
      'Combined more than three years of daily PM2.5, PM10 and other pollutant data with weather and a festival and season calendar, then trained gradient-boosted models to forecast PM2.5 and PM10 and convert them to the national AQI scale. Tested on a held-out final year against persistence and a version without the event features.',
    technologies: ['Python', 'scikit-learn', 'Time-series forecasting', 'Feature engineering', 'Open-Meteo API', 'Streamlit'],
    outcomes: [
      {
        text: 'On a held-out year (Nov 2025 – Nov 2026), next-day AQI was off by 21.8 points on average and in the right AQI category on 73% of days. Error was 8% lower than a "same as today" forecast at 1 day ahead and 21% lower at 3 days ahead.',
        verified: true,
      },
      {
        text: 'Finding: with the modelled (satellite-based) data used here, the festival and event features did not improve accuracy, because that data smooths out one-night spikes such as Diwali fireworks. Ground-station data would be needed to capture them.',
        verified: true,
      },
    ],
    links: [
      { label: 'Source code on GitHub', href: 'https://github.com/Hassan-Rana/aqi-forecast-south-asia' },
      { label: 'Project report', href: '/reports/aqi-forecast.html' },
    ],
  },
  {
    slug: 'rag-study-assistant',
    title: 'Local RAG Study Assistant',
    period: 'Fall 2026',
    status: 'completed',
    summary:
      'Ask questions about your own lecture notes and PDFs and get short answers with a citation to the exact file and page, all running offline on your own computer with Llama 3.1 (8B).',
    problem:
      'General chatbots answer study questions from their own training data, may invent details and can’t point to where in your course material an answer comes from. Students need answers grounded in their own notes that they can check.',
    methodology:
      'Splits PDFs and notes into passages that keep their file, page and heading, then finds the best matches with a hybrid of keyword search (BM25) and meaning-based search (embeddings), merged with Reciprocal Rank Fusion. Llama 3.1 runs locally through Ollama and must answer only from those passages and cite each sentence; a final check flags weakly supported sentences, and out-of-scope questions get “I can’t find this in your notes.”',
    technologies: ['Python', 'Retrieval-augmented generation', 'Llama 3.1 (8B)', 'Ollama', 'BM25 + embeddings', 'Streamlit'],
    outcomes: [
      {
        text: 'On 29 labelled questions about the sample notes, keyword search alone put the right passage first 93% of the time and in the top five every time, including questions asked in different words.',
        verified: true,
      },
    ],
    links: [
      { label: 'How to use it on your PC', href: '/reports/rag-study-assistant.html' },
      { label: 'Source code on GitHub', href: 'https://github.com/Hassan-Rana/rag-study-assistant' },
    ],
  },
  {
    slug: 'var-backtesting',
    title: 'Value-at-Risk Model Backtesting (1926 – 2026)',
    period: 'Fall 2026',
    status: 'completed',
    featured: true,
    summary:
      'Forecasts one-day 99% Value-at-Risk and 97.5% Expected Shortfall for the US stock market every trading day since 1934 with six risk models, then judges them with the backtests banks and regulators use.',
    problem:
      'Banks set capital and trading limits from VaR models, but a model that looks fine in calm years can fail badly in a crash. The question was which common models would have survived nearly 100 years of real market history, including 1987, 2008 and 2020.',
    methodology:
      'Built historical simulation (250 and 500 days), normal, EWMA (RiskMetrics), GARCH(1,1) with Student-t errors fitted by maximum likelihood, and filtered historical simulation. Each forecast uses only data up to the day before. Judged 23,860 daily forecasts with the Kupiec and Christoffersen tests, the Basel traffic light and the Acerbi–Szekely test for Expected Shortfall. GitHub Actions downloads fresh data and reruns everything every month.',
    technologies: ['Python', 'NumPy', 'SciPy', 'pandas', 'GARCH', 'Risk management', 'GitHub Actions'],
    outcomes: [
      {
        text: 'Filtered historical simulation was breached on 1.01% of days (241 breaches against 239 expected), had no Basel red-zone year in 95 test years and passed the Expected Shortfall test. Historical simulation, the most common bank model, was breached on 1.64% of days and its breaches clustered in crises.',
        verified: true,
      },
    ],
    links: [{ label: 'Source code and results on GitHub', href: 'https://github.com/Hassan-Rana/var-backtesting' }],
  },
  {
    slug: 'option-pricing-engine',
    title: 'Option Pricing Engine',
    period: 'Fall 2026',
    status: 'completed',
    summary:
      'Prices the same options four independent ways — Black–Scholes, binomial trees, Monte Carlo and Longstaff–Schwartz regression — checks that they agree, and measures how much risk is left after delta hedging.',
    problem:
      'Pricing methods trade speed against flexibility, and a trader who sells an option is left with risk even after hedging. The aim was to build each method from scratch, test them against each other and quantify hedging error.',
    methodology:
      'Implemented Black–Scholes prices, all five Greeks and implied volatility; Cox–Ross–Rubinstein trees for European and American options; Monte Carlo with antithetic and control variates, including Asian options; Longstaff–Schwartz for American puts; and a simulation of a short call hedged at different frequencies. 11 automated tests check textbook values, put–call parity and the Greeks against finite differences.',
    technologies: ['Python', 'NumPy', 'SciPy', 'Monte Carlo simulation', 'Derivatives pricing'],
    outcomes: [
      {
        text: 'A geometric-Asian control variate gave the accuracy of about 2,000× more simulation paths. Hedging error fell with the square root of the number of rebalances (measured slope −0.486, theory −0.5).',
        verified: true,
      },
    ],
    links: [{ label: 'Source code and results on GitHub', href: 'https://github.com/Hassan-Rana/option-pricing-engine' }],
  },
  {
    slug: 'portfolio-backtest',
    title: 'Portfolio Construction Backtest',
    period: 'Fall 2026',
    status: 'completed',
    summary:
      'Do portfolio optimisers beat simply splitting money equally? A walk-forward test of six allocation rules on 95 years of US industry returns, after trading costs.',
    problem:
      'Optimised portfolios look best on the data they were fitted to, but their inputs — especially expected returns — are very noisy. The question was which rules still add value out of sample once transaction costs are counted.',
    methodology:
      'Compared equal weights, inverse volatility, minimum variance and maximum Sharpe (both with Ledoit–Wolf shrinkage), risk parity and Hierarchical Risk Parity on Ken French’s 12 industry portfolios, 1931–2026. Each month the rules see only the past 60 months; weights drift between rebalances and trades cost 10 bps. Sharpe-ratio differences were tested with a block bootstrap and checked across sub-periods, window lengths and cost levels.',
    technologies: ['Python', 'pandas', 'SciPy', 'Portfolio optimisation', 'Bootstrap statistics'],
    outcomes: [
      {
        text: 'Equal weighting proved very hard to beat. Minimum variance had the best Sharpe ratio (0.548 vs 0.496) with about a quarter less volatility; maximum Sharpe traded ten times as much and did worse.',
        verified: true,
      },
    ],
    links: [{ label: 'Source code and results on GitHub', href: 'https://github.com/Hassan-Rana/portfolio-backtest' }],
  },
  {
    slug: 'chest-xray-diffusion',
    title: 'Synthetic Chest X-rays for Data Augmentation',
    period: 'Fall 2026',
    status: 'completed',
    summary:
      'A class-conditional diffusion model that generates synthetic chest X-rays of normal lungs and pneumonia, used to test whether synthetic images help a pneumonia classifier.',
    problem:
      'Medical image datasets are small and imbalanced. Generative models can create extra training images, but they only help if the images are realistic, varied and not copies of the training data.',
    methodology:
      'Trained a 9-million-parameter conditional U-Net (DDPM with classifier-free guidance) in PyTorch on the Kaggle pneumonia dataset. Generated 10,000 synthetic images, checked them for memorisation and scored them with FID, then trained a ResNet-18 classifier on real, real + synthetic and synthetic-only data over three seeds.',
    technologies: ['Python', 'PyTorch', 'Diffusion models', 'Computer vision', 'Google Colab'],
    outcomes: [
      {
        text: 'With only 10% of the real data, adding synthetic images raised balanced accuracy from 0.856 to 0.881. A classifier trained on synthetic images alone reached 0.863 on real test X-rays. Synthetic images were further from their nearest training image than real test images were, so the model was not copying.',
        verified: true,
      },
    ],
    links: [{ label: 'Source code and notebooks on GitHub', href: 'https://github.com/Hassan-Rana/chest-xray-diffusion' }],
  },
  {
    slug: 'mlops-model-serving',
    title: 'MLOps: Model Serving & Drift Monitoring',
    period: 'Fall 2026',
    status: 'completed',
    summary:
      'What happens to a model after the notebook: reproducible training, a versioned model registry, a FastAPI service in Docker, CI tests and monitoring that detects data drift without waiting for labels.',
    problem:
      'Most models never reach production, and those that do can silently degrade when incoming data changes. The aim was to build the full path from training to a monitored service in a small, testable example.',
    methodology:
      'Trained and compared models with cross-validation, saved them in a versioned registry with metrics and data fingerprints, and served predictions with explanations over a FastAPI API packaged in Docker, with tests in GitHub Actions. A simulation recalibrates the "scanner" so some measurements arrive about 25% high, to see whether the drift monitor notices.',
    technologies: ['Python', 'scikit-learn', 'FastAPI', 'Docker', 'GitHub Actions', 'Drift monitoring'],
    outcomes: [
      {
        text: 'Held-out ROC-AUC 0.997. In the simulation the monitor flagged exactly the three shifted features from inputs alone, while accuracy fell from 98.2% to 94.7%.',
        verified: true,
      },
    ],
    links: [{ label: 'Source code on GitHub', href: 'https://github.com/Hassan-Rana/mlops-model-serving' }],
  },
  /*{
    slug: 'bokeh-air-quality-dashboard',
    title: 'Interactive Air-Quality Dashboard',
    period: null,
    status: 'completed',
    summary:
      'An interactive dashboard built with Bokeh for exploring air-quality measurements. Placeholder entry — description to be confirmed.',
    problem: 'To be added: what question the dashboard helps answer, and for whom.',
    methodology: 'To be added: data source, the views and interactions in the dashboard.',
    technologies: ['Python', 'Bokeh'],
    outcomes: [],
    links: [
      { label: 'Source code on GitHub', href: null },
      { label: 'Live dashboard demo', href: null },
    ],
  },*?
  /*{
    slug: 'student-performance-ml',
    title: 'Student Performance Analysis with Machine Learning',
    period: null,
    status: 'placeholder',
    summary:
      'Machine-learning analysis of factors related to student performance. Placeholder entry — description to be confirmed.',
    problem: 'To be added: the dataset and the question being studied.',
    methodology: 'To be added: models used and how they were evaluated.',
    technologies: ['Python', 'Scikit-learn'],
    outcomes: [],
    links: [{ label: 'Source code on GitHub', href: null }],
  },*/
 /* {
    slug: 'healthcare-data-project',
    title: 'Healthcare Data Project (Sleep Disorders / Medical Fraud)',
    period: null,
    status: 'placeholder',
    summary:
      'A data project on health-related data — either sleep-disorder analysis or medical-fraud detection. Placeholder entry — choose the topic and add details.',
    problem: 'To be added.',
    methodology: 'To be added.',
    technologies: ['Python'],
    outcomes: [],
    links: [{ label: 'Source code on GitHub', href: null }],
  },*/
  {
    slug: 'posture-recognition-fall-detection',
    title: 'Posture Recognition & Fall Detection with mm-Wave Radar',
    period: '2022 – 2023',
    status: 'completed',
    featured: true,
    summary:
      'Undergraduate final-year project and research-assistant work: combining mm-wave radar sensing with machine learning to tell different postures apart and detect falls.',
    problem:
      'Detecting falls and recognising posture usually relies on cameras or wearables. Radar offers a contact-free alternative, but its signals need careful processing before a model can use them.',
    methodology:
      'Recorded 150 sessions of 5 volunteers with a TI AWR2243 FMCW radar, capturing the raw signals with a DCA1000 board. Processed the raw data in MATLAB with range and Doppler FFTs into frequency-domain graphs, then classified those graphs with a support vector machine (SVM) using a linear kernel.',
    technologies: ['mm-Wave radar (TI AWR2243)', 'DCA1000EVM', 'MATLAB', 'Signal processing (FFT)', 'Linear-kernel SVM'],
    outcomes: [
      { text: 'About 90% classification accuracy on the recorded postures, using radar signals only.', verified: true },
      { text: 'Awarded $1,000 NGIRI Ignite funding for the final-year project.', verified: true },
    ],
    links: [{ label: 'Project report (PDF)', href: '/reports/mmWave_Radar_Report_Muhammad_Hassan.pdf' }],
  },
];
