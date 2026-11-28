const STORAGE_KEY = "eportfolio-content-v2";
const EDIT_SESSION_KEY = "eportfolio-edit-unlocked";
const OWNER_PASSCODE = "portfolio-admin";

const DEFAULT_ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80";
const LOCAL_PROFILE_IMAGE = "images/natalie-halimi.png";
const LOCAL_TRAVEL_AI_VIDEO = "videos/ai-impact-on-the-online-travel-industry.mp4";
const LOCAL_TRAVEL_AI_PREVIEW_IMAGE = "images/AI transforming global travel industry.png";
const AGENT_COMMUNICATION_TITLE = "Collaborative Discussion 2: Multiagent Communication";
const AGENT_DIALOGUES_REFERENCE_DOI = "https://doi.org/10.1007/3540608052_77";
const AGENT_DIALOGUES_WOOLDRIDGE_REFERENCE = "<p>Wooldridge, M. (2009) <em>An introduction to multiagent systems</em>. 2nd edn. John Wiley &amp; Sons. (Accessed: 26 October 2026)</p>";
const AGENT_DIALOGUES_REFERENCES = `<h3>References</h3>

<p>Mayfield, J., Labrou, Y. and Finin, T. (1996) ‘Evaluation of KQML as an agent communication language’, in M. Wooldridge, J.P. Müller and M. Tambe (eds.) <em>Intelligent agents II: Agent theories, architectures, and languages</em>. Springer, pp. 347–360. Available at: <strong><a href="${AGENT_DIALOGUES_REFERENCE_DOI}" target="_blank" rel="noreferrer">${AGENT_DIALOGUES_REFERENCE_DOI}</a></strong>.</p>`;
const AGENT_DIALOGUES_COMPARISON_SECTION = {
  id: "603ecff1-3b2b-4cd5-bfa3-37b6b76e8158",
  type: "html",
  title: "KQML versus FIPA-ACL",
  body: `<p>FIPA-ACL was developed as part of a broader effort to standardise agent communication and address interoperability challenges associated with earlier ACLs, including KQML. Two important developments were more explicitly standardised communicative acts and interaction protocols. The first involved communicative acts whose formal semantics were defined in terms of agents' mental states, including beliefs, intentions and uncertainty (Wooldridge, 2009). Compared with the KQML message exchange written above, instead of using the performative ‘tell’ to communicate agreement through the message content, FIPA-ACL provides the more specific performative ‘agree’, which explicitly communicates an intention to perform a requested action. In contrast, KQML's ‘tell’ communicates an assertion, requiring additional interpretation of the message’s content to determine whether the sender is agreeing to or refusing a request.</p>

<p>The second development was the standardisation of interaction protocols within the broader FIPA specifications. These define rules governing agent interactions, including message sequencing, permitted responses, conditions for actions, and interaction completion or failure. These protocols improved consistency and interoperability by providing reusable conventions rather than requiring developers to define each interaction independently (Wooldridge, 2009).</p>

<p>While offering improvements in interoperability, FIPA-ACL and the broader FIPA specifications did not resolve all the challenges. First, there is still no guarantee that agents will interpret message content consistently or follow interaction protocols. Second, an agent cannot directly verify another agent's internal mental states, making compliance with mental-state-based semantics difficult to establish. Third, explicitly communicating an intention does not guarantee that the intended action will be completed (Wooldridge, 2009). For example, Agent A may send ‘agree’ but never complete the requested task.</p>

<p>In my view, while FIPA-ACL represented further progress in standardising agent communication, several of the challenges identified in earlier ACLs remained unresolved.</p>`
};
const R_PRACTICE_ARTIFACT_ID = "2fa9f96e-aac3-48c8-8d8c-9a9b067f4062";
const COVID_VISUALISATION_ARTIFACT_ID = "c5162e78-d790-43ec-ab96-bd8c32ca5698";
const HEALTH_STATISTICS_ARTIFACT_ID = "f8a420a6-4a0f-4a66-a1f2-25e4b85d4f91";
const TRAINING_VENDOR_ARTIFACT_ID = "986a28e1-25f9-42c3-9823-5c3e9a94e4ec";
const SALES_STATISTICS_ARTIFACT_ID = "032390bb-e5c7-427f-8686-510100fe5cda";
const NOTTINGHAMSHIRE_VISUALISATION_ARTIFACT_ID = "db7faad3-6be4-46a1-95d4-17f7f35df55a";
const CORRELATION_REGRESSION_ARTIFACT_ID = "9f5f6e83-09bb-48e5-9a3d-79c345f38916";
const INDUSTRY_DATA_INTEGRITY_ARTIFACT_ID = "ad52934b-9dfc-4a2e-a43e-20fe6cce54ef";
const JACCARD_DISTANCE_ARTIFACT_ID = "6c0e7983-7b6d-4af0-9c83-2c257c345383";
const PERCEPTRON_ACTIVITIES_ARTIFACT_ID = "f3db9717-ae01-459d-b8e3-e271c339e6b8";
const KMEANS_CLUSTERING_ARTIFACT_ID = "0f8f6214-7501-4073-8658-324620e50498";
const GRADIENT_COST_FUNCTION_ARTIFACT_ID = "47a67c83-46db-4bd2-bf0e-3e4d0be8f3a4";
const RANKING_MODEL_COMPARISON_ARTIFACT_ID = "0c324961-bc5c-4f70-a9cc-800feef53e85";
const EXPLAINABILITY_TRUST_AI_ARTIFACT_ID = "a147793d-5db0-49e4-a470-6b4b0e2baa92";
const AI_WRITING_REFLECTION_ARTIFACT_ID = "d7306874-2ec2-4cc5-9a97-c48d7d1a88ef";
const FACIAL_RECOGNITION_ETHICS_ARTIFACT_ID = "4201f565-96f0-4a4c-b1c5-497c17cb96cb";
const CNN_MODEL_ACTIVITY_ARTIFACT_ID = "5bd29a03-8c27-40af-a0bc-1df4c897eb63";
const MODEL_PERFORMANCE_ARTIFACT_ID = "e77c6633-bf68-45af-bc69-a6dd4826285d";
const AIRBNB_CONTRIBUTION_ARTIFACT_ID = "8df62713-192b-46a9-a335-177b45903ba2";
const ACCOMMODATION_RANKING_ARTIFACT_ID = "c12a917e-8dea-4fbd-85ef-b2c518ae5039";
const INDUSTRY_4_ML_ARTIFACT_ID = "d9a5bbcd-f056-4b9f-907b-b40b3cb10ace";
const ACADEMIC_PREVIEW_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 720'%3E%3Crect width='1200' height='720' fill='%23efe8dd'/%3E%3Ccircle cx='260' cy='210' r='110' fill='%23e0d4c3'/%3E%3Cpath d='M0 620L240 430L420 530L700 310L930 500L1200 300V720H0Z' fill='%23d9c8b1'/%3E%3Crect x='100' y='92' width='330' height='52' rx='26' fill='%23ffffff' fill-opacity='.65'/%3E%3Crect x='100' y='164' width='250' height='22' rx='11' fill='%23d65c31' fill-opacity='.28'/%3E%3Crect x='100' y='520' width='360' height='34' rx='17' fill='%231e1f1b' fill-opacity='.12'/%3E%3Crect x='100' y='570' width='230' height='22' rx='11' fill='%231e1f1b' fill-opacity='.08'/%3E%3C/svg%3E";
const seedData = {
  site: {
    owner: "Natalie Halimi",
    role: "Researcher, builder, and reflective practitioner",
    intro:
      "This e-portfolio brings together my academic thinking, professional growth, and published writing in one place. It is designed to be easy to browse, while still giving me room to keep refining the story behind the work.",
    footerMessage:
      "A curated space for projects, learning, writing, and professional milestones.",
    aboutTitle: "Designing a career through inquiry, practice, and public work",
    aboutImage: "images/natalie-halimi.png",
    aboutText:
      "I’m a product leader with almost 20 years of experience in the tech industry, currently focused on driving AI innovation at Booking.com. As a Principal Product Manager, I led the launch of the AI Trip Planner, Booking.com’s first major step into Generative AI, and have since been working across teams to shape and scale AI initiatives from early ideation through to product launch.\n\nAlongside building products, I’m deeply committed to continuous learning. I’m currently pursuing a postgraduate degree in Artificial Intelligence at the University of Essex, strengthening the bridge between hands-on product experience and academic foundations. I believe that combining practical execution with robust theory is essential to building responsible, impactful AI systems.\n\nI’m particularly interested in how the current wave of AI is reshaping industries, roles, and ways of working. Those who learn to adapt and evolve will be best positioned to thrive in this new landscape, and I’m passionate about helping individuals and organisations do just that.\n\nBeyond my core role, I’m an advocate for women in tech. I mentor professionals navigating their next career steps and regularly speak at conferences on topics such as AI strategy, product development, and the evolving role of technology in our careers.\n\nOutside of work, I’m drawn to creative and hands-on pursuits that offer a different way of thinking and building. I play both piano and guitar, and occasionally experiment with songwriting. Music, for me, is not just a hobby. It’s a space to explore ideas, patterns, and emotions in a way that feels surprisingly similar to product management. There’s a balance between structure and creativity, between intuition and iteration, and between individual expression and the experience of the audience.\n\nI also enjoy working on personal projects, from interior design to gardening, where I can combine aesthetics, functionality, and storytelling. These projects offer a different kind of problem-solving, one that is less constrained, but still grounded in intention and outcome. Whether it’s designing a space or personalising an ecosystem to a specific plant, I’m drawn to creating things that feel both thoughtful and meaningful.\n\nAt the centre of it all is my family, who keep me grounded and constantly remind me of what truly matters. Balancing a demanding career with a full life outside of work has shaped how I approach both leadership and growth, with curiosity, resilience, and a strong sense of perspective.",
    academicTitle: "Academic artifacts",
    academicDescription:
      "Projects, papers, presentations, prototypes, and discussions developed as part of my studies at the University of Essex.",
    academicTags: ["All", "Intro to Computing", "Intro to AI", "Numerical analysis", "Statistics", "R", "Data visualisation", "Machine Learning", "Intelligent Agents"]
  },
  academicItems: [
    {
      id: "ac65c072-feeb-49f2-a865-bfaa562b5c3a",
      slug: "collaborative-discussion-ml-model-comparison",
      sortOrder: 0,
      title: "Collaborative discussion: ML models comparison",
      description:
        "This discussion explores clustering model selection, comparing K-Means and K-Prototypes, and highlights how preprocessing, fairness, and evaluation choices shape outcomes. It emphasises that model development involves trade-offs, requiring technical expertise alongside a broader understanding of business context, risks, and responsible decision-making.",
      tags: ["All", "Intro to AI", "Module 3", "Discussion"],
      previewMediaType: "image",
      previewMediaUrl: "/images/tech-discussion-data-science.png",
      sections: [
        {
          id: "5ce64794-13d8-4d3a-8662-55b840bf9509",
          type: "text",
          title: "",
          body:
            "This discussion began with a comparison between two similar algorithms, K-Means and K-Prototypes. My initial analysis focused on the model selection phase, shortlisting the choices to unsupervised clustering algorithms that group data around cluster centroids, considering criteria such as business objectives, dataset size, and the availability of labels. Having both categorical and numerical variables further led to the selection of K-Prototypes over K-Means (Soria et al., 2020). While model selection and the mentioned considerations are important, additional considerations later emerged through peer responses, including the preprocessing phase, bias and unfairness risks and mitigations, and the trade-offs involved in model development.\n\nChoices made during the preprocessing phase, as well as the evaluation phase, have a significant impact on the model’s effectiveness and its ability to produce fair and unbiased outputs. For example, feature selection can impact the model’s performance (Heaton, 2016) and ensure the model is less biased and fairer (Grgic-Hlaca et al., 2018; Leslie, 2019). Tasks such as data cleaning and exploratory analysis will help better prepare the data and therefore increase the model’s performance (Bell, 2020; Russell and Norvig, 2021). During evaluation, choosing metrics that reflect not only performance but also fairness will help increase interpretability and fairness (Grgic-Hlaca et al., 2018).\n\nLastly, decisions in model development are not always clear-cut, and in many cases, there will be several options to choose from, each involving trade-offs. For example, Logistic Regression tends to have lower variance, but higher bias (Ayari, Guetari, and Kraiem, 2026). Isaac Shalaan also highlights in his post the trade-off between interpretability and model performance. Even smaller choices, such as selecting the number of clusters (K), can influence the model’s performance and ability to generalise to new data (Theobald, 2024).\n\nThis discussion highlights that model development involves difficult decisions throughout the development pipeline, requiring not only technical knowledge but also a broader understanding of the problem space, commercial aspects, the ability to anticipate potential risks, and a clear approach to mitigation.\n\n## References:\n\nBadouch, M. and Boutaounte, M., (2023). Personalized travel recommendation systems: A study of machine learning approaches in tourism. Journal of Artificial Intelligence Machine Learning and Neural Network, 33, pp.35-45 (Accessed: February 28 2026)\n\nBell, J., (2020). Machine learning: hands-on for developers and technical professionals. John Wiley & Sons. DOI.\n\nRussell, S. and Norvig, P., (2021). Artificial intelligence: A modern approach. 4th edn. Pearson Higher Education. DOI.\n\nSoria, J., Chen, Y. and Stathopoulos, A., (2020). K-prototypes segmentation analysis on large-scale ridesourcing trip data. Transportation Research Record, 2674(9), pp.383-394 (Accessed: March 2 2026)\n\nTheobald, O., (2024) Machine Learning with Python: Unlocking AI Potential with Python and Machine Learning. Birmingham: Packt Publishing. DOI."
        }
      ]
    },
    {
      id: "32e3ed0c-b2dc-47c9-a4bd-48b013cd8ea1",
      slug: "ml-application-business-case",
      sortOrder: 1,
      title: "Scaling Fraud Detection with Machine Learning: From Rule-Based Systems to Intelligent Decisioning",
      description:
        "A strategic exploration of how machine learning can enhance and scale fraud detection, anomaly detection, and customer profiling in fintech. This work evaluates the limitations of rule-based systems, proposes a multi-model ML architecture, and outlines the technical, business, and regulatory considerations required for real-world deployment.",
      tags: ["All", "Intro to AI", "Module 3", "Essay"],
      previewMediaType: "image",
      previewMediaUrl: "/images/Glowing-CPU-on-circuit-board.png",
      sections: [
        {
          id: "7868b6a8-4df3-4360-8d19-df78b4b0bf92",
          type: "text",
          title: "",
          body:
            "## Overview\nThis project explores how machine learning can be leveraged to enhance and scale fraud detection, anomaly detection, and customer profiling in fintech environments. It evaluates the limitations of traditional rule-based systems (RBS) and proposes a transition toward a multi-model, AI-driven decisioning pipeline.\n\n## Problem Context\nCurrent fraud detection systems rely heavily on rule-based logic defined by analysts. While effective in static environments, these systems face critical limitations:\n\n- High operational cost due to manual rule creation and maintenance\n- Limited scalability with increasing transaction volumes and complexity\n- Inability to adapt to evolving fraud strategies\n- High rates of false positives and false negatives\n\nThese challenges make RBS insufficient for modern, fast-evolving digital payment ecosystems.\n\n## Proposed Approach\nMachine learning is introduced as a complementary and partially replacing layer to RBS, enabling:\n\n- Automated pattern detection from large-scale transaction data\n- Improved adaptability to evolving fraud behaviours\n- Reduction in false positives through behavioural modelling\n- Scalable and efficient system growth\n\nWhile initial implementation costs are high, ML enables long-term efficiency and improved detection performance.\n\n## Industry Context\nAI-driven fraud detection is already widely adopted:\n\n- 90% of global banks use AI for fraud prevention\n- 39% of financial institutions apply ML in transaction monitoring\n- ML systems contributed to recovering over $4B in fraudulent payments (U.S. Treasury, 2024)\n\nThis demonstrates both the maturity of the space and the competitive necessity of adopting ML-based solutions.\n\n## System Design\nA multi-model architecture is proposed, combining three complementary components:\n\n### 1. Fraud Detection (Supervised Learning)\n- **Model:** Gradient Boosting (preferred), Random Forest (alternative)\n- **Strengths:** Captures complex, non-linear relationships in structured data\n- **Trade-off:** High performance vs lower interpretability (mitigated with SHAP)\n\n### 2. Anomaly Detection (Unsupervised Learning)\n- **Model:** Isolation Forest\n- **Purpose:** Detect unknown or emerging fraud patterns\n- **Mechanism:** Identifies anomalies based on isolation depth in decision trees\n\n### 3. Customer Behaviour Profiling\n- **Model:** K-Prototypes\n- **Purpose:** Generate behavioural baselines using mixed-type data\n- **Outcome:** Enables personalised anomaly detection and feature enrichment\n\nThese components operate within a unified decisioning pipeline, where outputs are combined to:\n- Approve transactions\n- Block suspicious activity\n- Escalate to human review\n\n## Key Constraints & Trade-offs\nDesigning ML systems for fraud detection requires balancing multiple constraints:\n\n- **Business objective:** Maximise fraud detection without harming customer experience\n- **Data challenges:** Highly imbalanced datasets (~1% fraud) and heterogeneous features\n- **Latency:** Real-time or near real-time decisioning requirements\n- **Adaptability:** Continuous evolution of fraud patterns (concept drift)\n- **Regulation & ethics:** Compliance with GDPR and EU AI Act, ensuring fairness and transparency\n\n## Development Approach\nFollowing CRISP-DM, the implementation focuses on:\n\n- Data preparation (EDA, anonymisation, encoding, handling missing values)\n- Feature engineering to capture behavioural patterns and feature interactions\n- Model evaluation using precision, recall, and F1-score (instead of accuracy)\n- Threshold tuning to balance fraud detection with customer impact\n\nFeature engineering is identified as the most critical and resource-intensive step.\n\n## Risks & Mitigation\nKey risks and mitigation strategies include:\n\n- **Data scarcity:** Mitigated through data partnerships and augmentation\n- **Model degradation (concept drift):** Addressed via continuous monitoring and retraining\n- **Ethical and regulatory risks:** Managed through explainability, governance, and human oversight\n\n## Key Insight\nThe most critical insight is that fraud detection is not purely a modelling problem. It is a **system design and decisioning problem**.\n\nSuccess depends on:\n- Combining multiple models\n- Aligning outputs with business goals\n- Embedding governance and adaptability into the system\n\n## Conclusion\nIntegrating machine learning into fraud detection systems enables significant improvements in scalability, adaptability, and performance. While implementation introduces complexity and regulatory considerations, it positions organisations to compete effectively in an AI-driven financial ecosystem.\n\n## Learn more about this work:\n\n- [Full paper](/assets/individual-essay-artificial-intelligence-and-its-applications.pdf)"
        },
        {
          id: "f87f75b8-de11-43d1-95f3-f4c32f072c55",
          type: "image",
          title: "Fraud detection pipeline visualised",
          body: "",
          code: "",
          url: "/images/fraud-detection-pipeline.png"
        }
      ]
    },
    {
      id: "e081873c-5d5e-4ff6-ac7f-49ddcfba913d",
      slug: "ai-solution-implementation-in-fraud-detection",
      sortOrder: 2,
      title: "Artificial Intelligence Solution Implementation in Fraud Detection",
      description:
        "This is the final submission for the module “Introduction to AI.”\nIn this project, I explore how machine learning can be applied to fraud detection, following the CRISP-DM framework throughout the modelling pipeline. The work includes my final paper, a link to the Python notebook, and selected screenshots capturing key learnings and insights from the process.",
      tags: ["All", "Intro to AI", "Module 3", "Experiment"],
      previewMediaType: "image",
      previewMediaUrl: "images/ml-for-fraud-detection.png",
      sections: [
        {
          id: "cf36bd01-d6b8-4941-bd56-27a10d20d71f",
          type: "text",
          title: "",
          body:
            "# Fraud Detection with Machine Learning\n\n## Overview\nThis project explores how machine learning can be applied to detect fraudulent financial transactions, using a structured approach based on the CRISP-DM framework. The goal was to evaluate how different supervised learning techniques perform in a real-world setting characterised by high data complexity and extreme class imbalance.\n\n## Problem Context\nFraud detection presents a uniquely challenging problem: fraudulent transactions are rare, patterns evolve rapidly, and the cost of errors is asymmetric. Traditional rule-based systems struggle to adapt to these dynamics, making machine learning a critical complementary approach.\n\nA key challenge in this space is balancing the trade-off between:\n- **False negatives** (missed fraud, direct financial loss)\n- **False positives** (legitimate transactions flagged, impacting customer experience)\n\n## Approach\nThe analysis followed the CRISP-DM methodology, covering data understanding, preparation, modelling, and evaluation.\n\n**Dataset:** IEEE-CIS Fraud Detection (Kaggle), ~400 features\n**Sample:** 100,000 transactions\n\n**Key characteristics:**\n- Highly imbalanced (≈2.6% fraud)\n- High dimensionality and feature heterogeneity\n- Limited interpretability due to anonymised features\n\n**Feature engineering focused on:**\n- Handling missing data and removing low-value features\n- Encoding categorical variables\n- Managing skewed distributions through selective transformation\n- Selecting appropriate evaluation metrics (F1, Recall, MCC, PR-AUC)\n\n## Model Selection\nTwo ensemble, tree-based models were selected to capture non-linear relationships and feature interactions:\n\n- **Random Forest (RF)**, parallel learning, strong generalisation\n- **Gradient Boosting (GB)**, sequential learning, error-focused refinement\n\nThese models were chosen based on their suitability for high-dimensional, non-linear, and noisy datasets typical of fraud detection.\n\n## Key Findings\n- Both RF and GB significantly outperformed the baseline model, which failed to detect any fraudulent transactions despite high accuracy.\n- **Random Forest delivered the strongest overall performance**, achieving:\n  - High precision (97%)\n  - Moderate recall (42%)\n  - Strong PR-AUC (0.666) and MCC (0.635)\n- **Gradient Boosting showed more conservative behaviour**, prioritising precision over recall and missing more fraudulent cases.\n- Hyperparameter tuning improved fraud detection (recall up to 69%), but at the cost of a substantial increase in false positives.\n\n**Key takeaway:** There is no “perfect” model, only trade-offs aligned to business priorities.\n\n## Key Insight\nThe most important takeaway from this project is not model performance, but decision-making under trade-offs.\n\nIn real-world fraud systems:\n- Increasing fraud detection comes at the cost of customer friction\n- Reducing false positives increases financial risk\n\nModel selection is therefore not purely technical. It is a **product and business decision**.\n\n## Real-World Implications\nWhile the models demonstrate strong predictive capability, deploying them in production introduces additional constraints:\n\n- **Latency & scalability:** real-time transaction processing at scale\n- **Regulation:** GDPR, EU AI Act requirements for transparency and fairness\n- **Ethics:** avoiding bias and ensuring responsible decision-making\n\nThis highlights that successful AI systems require more than strong models. They require alignment between technology, business goals, and regulatory constraints.\n\n## Learn more about this project\n- [Full paper](/assets/artificial-intelligence-solution-implementation-in-fraud-detection.pdf)\n\n- [Python notebook file](https://github.com/natinat/intro-to-ai-assets/blob/main/Fraud-detection-experiment-2026.ipynb)",
          code: "",
          url: "images/Glowing-CPU-on-circuit-board.png"
        }
      ]
    },
    {
      id: "4195d286-5e8b-4a35-954a-9f58d1fff79a",
      slug: "the-impact-of-artificial-intelligence-on-the-online-travel-industry",
      sortOrder: 3,
      title: "How AI Is Transforming the Online Travel Industry",
      description:
        "A video presentation exploring how artificial intelligence is reshaping online travel through automation, personalisation, and evolving customer expectations. It highlights how AI is redefining discovery, booking, and engagement across the travel journey for both users and businesses.",
      tags: ["All", "Module 2", "Intro to Computing"],
      previewMediaType: "image",
      previewMediaUrl: "images/AI transforming global travel industry.png",
      sections: [
        {
          id: "570a43bf-2f71-4839-af69-6ff29d1b9865",
          type: "video",
          title: "Presentation video",
          body: "",
          code: "",
          url: "videos/ai-impact-on-the-online-travel-industry.mp4"
        }
      ]
    },
    {
      id: CORRELATION_REGRESSION_ARTIFACT_ID,
      slug: "correlation-and-regression",
      sortOrder: 4,
      title: "Correlation and Regression",
      description:
        "A reflective academic artifact exploring covariance, Pearson correlation, linear regression, multiple linear regression, and polynomial regression through Python experiments and supporting notebook files.",
      tags: ["All", "Machine Learning", "Statistics", "Numerical analysis"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "80d879e1-8e4a-4190-b566-017d3ba0f20f",
          type: "html",
          title: "",
          body: `<p>The <span class="math">4</span> experiment files have helped me improve my understanding of correlation and regression.</p>

<h2>File 1 – Covariance Pearson Correlation</h2>
<p>The file (<a href="#appendix-a">Appendix A</a>) is using Python randomly generated synthetic data to examine a linear relationship between two variables (data1, data2).</p>
<p>To measure the strength and direction of the linear relationship, we use Pearson's correlation coefficient (<span class="math">r</span>).</p>
<p>To interpret the results we follow this rule of thumb (Lecturecast – Correlation and Regression, no date):</p>
<ul>
  <li><span class="math">r=0</span> means no linear correlation</li>
  <li><span class="math">r=+0.5</span> means moderate positive linear correlation</li>
  <li><span class="math">r=+1</span> means perfect positive linear correlation</li>
  <li><span class="math">r=−0.5</span> means moderate negative linear correlation</li>
  <li><span class="math">r=−1</span> means perfect negative linear correlation</li>
</ul>
<p>The first example in the file shows a high, positive Pearson’s correlation at <span class="math">0.88</span>.</p>
<p>To validate the above rule of thumb, I ran <span class="math">2</span> manipulations on the data to see how it impacts the correlation score. The first manipulation changed the relationship by multiplying data1 by <span class="math">−1</span> when generating the new variable.</p>
<p>The second manipulation was increasing random noise, this led to a positive low correlation, and an increase in the standard deviation from <span class="math">22.35</span> to <span class="math">102.86</span>.</p>
<p>These experiments highlighted how Pearson’s score changes with each of these manipulations, confirming my initial understanding of it via the interpretation rule of thumb.</p>

<h2>File 2 – Linear Regression</h2>
<p>This file (<a href="#appendix-b">Appendix B</a>) shows how we can find the slope, intercept, <span class="math">r</span>, p value and standard error of the slope for a linear regression using Python. We then use the slope and intercept to manually predict <span class="math">Y</span> for a given <span class="math">X</span>. The <span class="math">r</span>, p-value and standard error provide information about the strength, statistical significance and uncertainty of the estimated relationship.</p>
<p>When fitting a linear regression model in Python, the model estimates the slope and intercept in the background. The fitted model can then be used to generate predictions.</p>
<p>To understand how a fitted linear regression model changes based on different inputs, I ran two manipulations on the data.</p>
<p>The first one introduced more extreme outliers. This led to the linear line being more horizontal, as it tries to fit the outlier values. It also led to a larger standard error (from <span class="math">0.45</span> to <span class="math">3.637</span>), as expected. Lastly, the p-value increased to <span class="math">0.35</span>, which meant there isn’t sufficient evidence to reject the null hypothesis that the true slope is zero.</p>
<p>The second manipulation added noise, by changing the Y values to more random ones. Here too, the regression line becomes flatter as it minimises the sum of squared residuals across all observations. The points are widely scattered around the line with no strong linear pattern.</p>
<p>The standard error is <span class="math">1.8</span>, which is less than the one we got with the big outliers, but more than the original set of values. Lastly <span class="math">p=0.179&gt;α=0.05</span>, so the linear relationship is no longer statistically significant. This means we don't have sufficient evidence to reject the null hypothesis that there is no linear relationship.</p>
<p>The third and last manipulation was changing the <span class="math">Y</span> values so that they consistently decrease as <span class="math">X</span> increases. This produced a perfect linear line, with all dots fitted on it, and a Pearson’s correlation score at <span class="math">-1</span>. The residuals and standard error of the slope were zero, as expected. And lastly, p-value was extremely close to zero, indicating a very strong evidence against the null hypothesis of no linear relationship.</p>

<h2>File 3 – Multiple Linear Regression</h2>
<p>In this file (<a href="#appendix-c">Appendix C</a>) we experimented with multiple predictors: Weight and Volume, to predict <span class="math">CO2</span>.</p>
<p>We use <code>regr.coef_</code> to examine the coefficients learned by the model. Each coefficient tells us how much predicted <span class="math">CO₂</span> changes for a one-unit increase in that predictor, while holding the other predictor constant.</p>
<p>A result of Weight: <span class="math">0.00755095</span> Volume: <span class="math">0.00780526</span>, tells us by how much <span class="math">CO2</span> emission increases with each unit increase of Weight or Volume.</p>
<p>In the file, a prediction was generated with weight being increased by <span class="math">1000</span> units (<span class="math">1000kg</span>):</p>
<pre><code class="language-python">predictedCO2 = regr.predict([[3300, 1300]])
print(predictedCO2)</code></pre>
<p>As expected it followed the coefficient values:</p>
<p><span class="math">107.2087328 + (1000 × 0.00755095) = 114.75968</span></p>
<p>In my experimentation I wanted to check this correlation on a larger dataset, with a split on train and test datasets. The original dataset contained only <span class="math">36</span> observations (<a href="#appendix-d">Appendix D</a>). I retained those <span class="math">36</span> and generated <span class="math">64</span> synthetic observations to reach <span class="math">100</span> (<a href="#appendix-e">Appendix E</a>).</p>
<p>I then split the observations into train/test, and fitted a linear regression model.</p>
<p>Comparing the performance, I learned that:</p>
<ul>
  <li>Within this synthetic dataset, the relatively low <span class="math">R²</span> suggests that Volume and Weight provide limited explanatory power for <span class="math">CO₂</span>.</li>
  <li>Interestingly, test <span class="math">R²</span> is slightly higher than train <span class="math">R²</span>. This can happen, particularly with a small test set, because of variation in which observations are selected.</li>
  <li>MAE is higher on the test set (<span class="math">6.34</span>) than the training set (<span class="math">4.65</span>), meaning that predictions for unseen observations are further from the actual <span class="math">CO₂</span> values on average.</li>
  <li>Overall, the relatively low <span class="math">R²</span> suggests that Volume and Weight alone provide limited explanatory power for <span class="math">CO₂</span>, and there may be room to improve the model by including additional relevant predictors.</li>
</ul>

<h2>File 4 – Polynomial Regression</h2>
<p>This file (<a href="#appendix-f">Appendix F</a>) contained the modelling of a non-linear relationship between <span class="math">X</span> and <span class="math">Y</span>, where <span class="math">X = time of day</span>, and <span class="math">Y = car speed</span>.</p>
<p>From the curve we receive we learn that at the very early morning and late evening and night hours of the day, the speed is high, and in between the speed is lower, with the lowest point being around <span class="math">6AM</span>. This might reflect the different traffic states that impact how fast cars can drive.</p>
<p>Since the relationship is not well represented by a straight line, the example fits a degree-3 polynomial regression:</p>
<pre><code class="language-python">mymodel = numpy.poly1d(numpy.polyfit(x, y, 3))</code></pre>
<p><span class="math">R²</span> is used to evaluate how well the fitted polynomial model explains variations in <span class="math">Y</span> (Bishop, <span class="math">2006</span>, Chapter <span class="math">3</span>).</p>
<p>To interpret the results we follow this rule of thumb (Lecturecast – Correlation and Regression, no date):</p>
<ul>
  <li><span class="math">R²=0</span> means the model explains <span class="math">0%</span> of the variation in <span class="math">Y</span></li>
  <li><span class="math">R²=0.5</span> means the model explains <span class="math">50%</span> of the variation in <span class="math">Y</span></li>
  <li><span class="math">R²=1</span> means the model explains <span class="math">100%</span> of the variation in <span class="math">Y</span></li>
</ul>
<p>The result received is <span class="math">0.943</span>, which is very close to <span class="math">1</span>, and therefore indicates the fitted model can explain variations in <span class="math">Y</span> quite well.</p>
<p>To experiment, I fitted different degrees of a polynomial regression, from <span class="math">1</span> to <span class="math">5</span>, skipping <span class="math">3</span>, which was already fitted in the example.</p>
<table class="compact-artifact-table">
  <thead>
    <tr><th>Degree</th><th><span class="math">R²</span></th></tr>
  </thead>
  <tbody>
    <tr><td><span class="math">1</span></td><td><span class="math">0.18231625879420665</span></td></tr>
    <tr><td><span class="math">2</span></td><td><span class="math">0.7597771601895889</span></td></tr>
    <tr><td><span class="math">3</span></td><td><span class="math">0.943</span> (original example)</td></tr>
    <tr><td><span class="math">4</span></td><td><span class="math">0.9542030834699506</span></td></tr>
    <tr><td><span class="math">5</span></td><td><span class="math">0.9568460139893517</span></td></tr>
  </tbody>
</table>
<p>This indicated that for this dataset lower degrees of polynomial (<span class="math">1</span> and <span class="math">2</span>) produce a lower <span class="math">R²</span> score (<span class="math">0.18</span>, <span class="math">0.75</span> respectively), while higher ones (<span class="math">4</span>, <span class="math">5</span>), produce higher <span class="math">R²</span> scores (<span class="math">0.954</span>, <span class="math">0.956</span> respectively). This suggests that the relationship between <span class="math">X</span> and <span class="math">Y</span> is non-linear and requires a more flexible curve to represent it well.</p>
<p>Lastly, increasing the degree from <span class="math">3</span> to <span class="math">5</span> improves <span class="math">R²</span> from <span class="math">0.943</span> to <span class="math">0.957</span>—an increase of only about <span class="math">0.014</span> (<span class="math">1.4</span> percentage points of explained variance)—which raises the question of whether the additional model complexity is justified.</p>

<h2>Appendix</h2>
<ul>
  <li id="appendix-a">Appendix A – <a href="/assets/Unit03 Ex1 covariance_pearson_correlation.ipynb">Unit 03 Exercise 1 – Covariance Pearson Correlation</a></li>
  <li id="appendix-b">Appendix B – <a href="/assets/Unit03 Ex2 linear_regression.ipynb">Unit 03 Exercise 2 – Linear Regression</a></li>
  <li id="appendix-c">Appendix C – <a href="/assets/Unit03 Ex3 multiple_linear_regression.ipynb">Unit 03 Exercise 3 – Multiple Linear Regression</a></li>
  <li id="appendix-d">Appendix D – <a href="/assets/cars.csv">Original Cars Dataset</a></li>
  <li id="appendix-e">Appendix E – <a href="/assets/cars_100_observations.csv">Expanded 100-Observation Cars Dataset</a></li>
  <li id="appendix-f">Appendix F – <a href="/assets/Unit03 Ex4 polynomial_regression.ipynb">Unit 03 Exercise 4 – Polynomial Regression</a></li>
</ul>

<h2>References</h2>
<p>Bishop, C.M. (2006) <a href="https://www.microsoft.com/en-us/research/wp-content/uploads/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf" target="_blank" rel="noreferrer">Pattern recognition and machine learning</a>. New York: Springer. Available at: https://www.microsoft.com/en-us/research/wp-content/uploads/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf (Accessed: 18 August 2026).</p>
<p>Lecturecast – Correlation and Regression (no date) [Lecturecast]. <em>Machine Learning</em>, Unit 3. University online learning environment (Accessed: 10 August 2026).</p>`
        }
      ]
    },
    {
      id: INDUSTRY_DATA_INTEGRITY_ARTIFACT_ID,
      slug: "data-integrity-industry-5-ai-systems",
      sortOrder: 5,
      title: "Collaborative Discussion 1: The 4th Industrial Revolution",
      description:
        "A reflective discussion on data integrity as a challenge for increasingly data-dependent AI systems, considering human-generated and synthetic data, misinformation, governance, and the transition from Industry 4.0 to Industry 5.0.",
      tags: ["All", "Machine Learning", "Discussion"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "d46e21ef-7c94-48cc-ad3b-4e85c12374b9",
          type: "html",
          title: "",
          body: `<p>One challenge that arises out of Industry 4.0 is the validity and quality of data that is used to train increasingly data-dependent AI systems, especially generative ones. Industry 5.0 seeks to advance the use of these technologies while placing greater emphasis on human-centricity, resilience and sustainability (Metcalf, 2024).</p>

<p>In my first post, I have argued that one key challenge for this ambition is maintaining the integrity of data. My initial argument highlighted the dangers of large language models (LLMs) being trained with AI-generated content, and the negative impact it has on their performance. One peer response highlighted that even human-generated content presents a challenge, as it does not guarantee quality or accuracy, potentially containing geographic and cultural bias (Bender et al., 2021; Espinosa Rifel, 2026). In my response, I’ve agreed with this and also added the challenges around deliberate misinformation, known as ‘fake news’, that has been a problem in the online environment even before the widespread use of generative AI (Lazer et al., 2018).</p>

<p>While potential solutions include human oversight and internationally agreed AI governance standards, both have limitations. As mentioned in a peer response, the scale of LLM training data makes complete human review impractical (Penedo et al., 2024, cited in Espinosa Rifel, 2026), and international AI management system standards such as ISO/IEC 42001 (International Organization for Standardization, 2023) are only as effective as the authority and mechanisms applied around them.</p>

<p>My initial focus was on preserving human-generated data alongside synthetic data. However, the discussion has demonstrated that the distinction between human and synthetic data alone is insufficient. Achieving resilient AI will require mechanisms for assessing the quality, provenance and representativeness of both.</p>

<p>Academic and public literature therefore suggest that the challenge of data integrity has not yet been solved. Further research, governance and practical mechanisms will be required to ensure that increasingly data-dependent AI systems reflect the human-centric, resilient and sustainable principles associated with the transition from Industry 4.0 to Industry 5.0.</p>

<h2>References</h2>

<p>Bender, E.M. et al. (2021) ‘On the dangers of stochastic parrots: Can language models be too big? 🦜’, in <em>Proceedings of the 2021 ACM FAccT Conference</em>. Virtual Event: ACM, pp. 610–623. Available at: <a href="https://doi.org/10.1145/3442188.3445922" target="_blank" rel="noreferrer">https://doi.org/10.1145/3442188.3445922</a></p>

<p>Espinosa Rifel, J. (2026) ‘Collaborative Discussion 1: The 4th Industrial Revolution’, peer response in online discussion forum, 3 August. Personal communication.</p>

<p>International Organization for Standardization (2023) ISO/IEC 42001:2023 <em>Information technology — Artificial intelligence — Management system</em>. Geneva: ISO.</p>

<p>Lazer, D.M.J. et al. (2018) ‘The science of fake news’, Science, 359(6380), pp. 1094–1096. Available at: <a href="https://doi.org/10.1126/science.aao2998" target="_blank" rel="noreferrer">https://doi.org/10.1126/science.aao2998</a></p>

<p>Metcalf, G.S. (2024) ‘An introduction to Industry 5.0: History, foundations, and futures’, in Nousala, S., Metcalf, G. and Ing, D. (eds.) <em>Industry 4.0 to Industry 5.0. Translational Systems Sciences</em>. Vol. 41. Singapore: Springer.</p>`
        }
      ]
    },
    {
      id: JACCARD_DISTANCE_ARTIFACT_ID,
      slug: "jaccard-distance-dissimilarity-calculations-exercise",
      sortOrder: 6,
      title: "Jaccard Distance/Dissimilarity Calculations Exercise",
      description:
        "An article-style machine learning exercise calculating Jaccard distance between individuals' pathological test results, with interpretation guidance and a reflection on categorical data and PII considerations.",
      tags: ["All", "Machine Learning", "Statistics"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "eb280528-9292-4527-a230-3d7d07e70739",
          type: "html",
          title: "",
          body: `<p>We have this table with pathological test results of individuals.</p>

<table class="compact-artifact-table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Gender</th>
      <th>Fever</th>
      <th>Cough</th>
      <th>Test-1</th>
      <th>Test-2</th>
      <th>Test-3</th>
      <th>Test-4</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>Jack</th>
      <td>M</td>
      <td>Y</td>
      <td>N</td>
      <td>P</td>
      <td>N</td>
      <td>N</td>
      <td>A</td>
    </tr>
    <tr>
      <th>Mary</th>
      <td>F</td>
      <td>Y</td>
      <td>N</td>
      <td>P</td>
      <td>A</td>
      <td>P</td>
      <td>N</td>
    </tr>
    <tr>
      <th>Jim</th>
      <td>M</td>
      <td>Y</td>
      <td>P</td>
      <td>N</td>
      <td>N</td>
      <td>N</td>
      <td>A</td>
    </tr>
  </tbody>
</table>

<p>We need to calculate the Jaccard distance/dissimilarity for the following pairs:</p>

<p>(Jack, Mary)<br>Similar: Fever, Cough, Test-1</p>

<p>(Jack, Jim)<br>Similar: Gender, Fever, Cough, Test-1</p>

<p>(Jim, Mary)<br>Similar: Fever</p>

<p>Total values: 7</p>

<p><strong>Calculations:</strong></p>

<p>D(Jack, Mary) = 1 - 3/7 = 0.571</p>
<p>D(Jack, Jim) = 1 - 4/7 = 0.43</p>
<p>D(Jim, Mary) = 1 - 1/7 = 0.86</p>

<h3>From this exercise we learn the following rule of thumb:</h3>

<table class="compact-artifact-table">
  <thead>
    <tr>
      <th>Jaccard distance</th>
      <th>Meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>0</td>
      <td>Identical sets</td>
    </tr>
    <tr>
      <td>Close to 0</td>
      <td>Very similar</td>
    </tr>
    <tr>
      <td>Close to 1</td>
      <td>Very different</td>
    </tr>
    <tr>
      <td>1</td>
      <td>Nothing in common</td>
    </tr>
  </tbody>
</table>

<p>This Jaccard exercise teaches how to measure similarity/dissimilarity between observations containing categorical/binary attributes, and how to interpret the results.</p>

<p>Jaccard distance can be a useful alternative to Euclidean distance, which requires numerical differences to have meaning. When categorical data is numerically encoded, the resulting distances may not meaningfully represent the original categories. Jaccard addresses this specifically for binary presence/absence variables (e.g., fever: Jack = Yes, Mary = No) by measuring the proportion of <strong>shared positive attributes relative to attributes present in either instance</strong>.</p>

<p>This exercise also highlights the ethical implications of working with personally identifiable information (PII). The example contains individuals' names alongside their medical test results. While only first names are provided, individuals may still be identifiable to someone familiar with the test subjects. Under the EU General Data Protection Regulation (GDPR), health data is considered a special category of personal data and is subject to additional protections. Processing such data therefore requires an appropriate lawful basis and safeguards, such as explicit consent where applicable (European Parliament and Council of the European Union, 2016).</p>

<h3>Reference:</h3>

<p>European Parliament and Council of the European Union (2016) <em>Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (General Data Protection Regulation)</em>. <em>Official Journal of the European Union</em>, L119, pp. 1–88.</p>`
        }
      ]
    },
    {
      id: PERCEPTRON_ACTIVITIES_ARTIFACT_ID,
      slug: "perceptron-activities",
      sortOrder: 7,
      title: "E-Portfolio Activity: Perceptron Activities",
      description:
        "A reflective machine learning artifact reviewing perceptron activities that demonstrate ANN mechanics, forward propagation, backpropagation, neuron weights, activation functions, and multi-layer perceptron structure.",
      tags: ["All", "Machine Learning", "Experiment"],
      previewMediaType: "image",
      previewMediaUrl: "images/ann-figure1-updated.png",
      sections: [
        {
          id: "5ea6a61a-e83e-4fe7-a9e2-a57ad436116f",
          type: "html",
          title: "",
          body: `<p>In this activity, we review three Python files (Lakoju, no date) that demonstrate the mechanisms behind ANN models, progressing from a simple perceptron, through training a perceptron to model an AND operator, to a multi-layer perceptron.</p>

<p>To help understand the mechanics behind an ANN model, we use the Numpy library to create functions that simulate the way the perceptron works in an ANN.</p>

<p>The main idea behind these exercises is that an ANN model works as follows:</p>

<p><strong>Forward:</strong></p>

<p>Inputs &gt; Hidden Layer &gt; Output Layer &gt; Prediction &gt; Compare with actual &gt; Produce Error</p>

<p><strong>Backwards:</strong></p>

<p>Error &gt; Output Weights adjusted &gt; Hidden Weights adjusted</p>

<p>This is where the concept of backpropagation comes from (Géron, 2025).</p>

<p>At its core, an ANN model is built from inputs, weights and neurons. There could be multiple layers of neurons, each layer having a different number of neurons. Neurons in adjacent layers are connected, and each connection has a weight. The weight represents the strength of the connection. The output of one layer is the input of the next layer, as illustrated in Figure 1.</p>

<figure>
  <img src="images/ann-figure1-updated.png" alt="Artificial neural network layers and weighted connections" />
  <figcaption><strong><em>Figure 1. Artificial neural network layers and weighted connections. Author’s own work, 2026</em></strong></figcaption>
</figure>

<p>The sigmoid activation function transforms each neuron's weighted sum into an output between 0 and 1. During backpropagation, the sigmoid derivative helps determine how the weights should be adjusted to reduce the error.</p>

<p>If simplified, a neuron essentially acts as a calculator: it receives inputs, multiplies them by their respective weights, calculates their sum and applies an activation function to produce an output. Each neuron receives multiple weighted inputs but produces one output, which becomes an input to the next layer. During training, the weights are repeatedly adjusted to reduce the error between the model's predictions and the actual outputs.</p>

<h2>References</h2>

<p>Géron, A. (2025) <em>Hands-on machine learning with Scikit-Learn and PyTorch</em>. O’Reilly Media. Available at: <a href="https://learning.oreilly.com/library/view/hands-on-machine-learning/9798341607972/" target="_blank" rel="noreferrer">https://learning.oreilly.com/library/view/hands-on-machine-learning/9798341607972/</a> (Accessed: 8 September 2026).</p>

<p>Lakoju, M. (no date) <em>Simple perceptron</em> [Python file]. Cardiff Metropolitan University. Available via: University of Essex Online, <em>Machine Learning</em>, <a href="https://github.com/natinat/eportfolio/blob/main/assets/Unit07%20Ex1%20simple_perceptron.ipynb" target="_blank" rel="noreferrer">Unit07 Ex1 simple_perceptron.ipynb</a>, Unit 7 (Accessed: 8 September, 2026).</p>

<p>Lakoju, M. (no date) <em>Perceptron AND operator</em> [Python notebook]. Cardiff Metropolitan University. Available via: University of Essex Online, <em>Machine Learning</em>, <a href="https://github.com/natinat/eportfolio/blob/main/assets/Unit07%20Ex2%20perceptron_AND_operator.ipynb" target="_blank" rel="noreferrer">Unit07 Ex2 perceptron_AND_operator.ipynb</a>, Unit 7 (Accessed: 8 September, 2026).</p>

<p>Lakoju, M. (no date) <em>Multi-layer perceptron</em> [Python notebook]. Cardiff Metropolitan University. Available via: University of Essex Online, <em>Machine Learning</em>, <a href="https://github.com/natinat/eportfolio/blob/main/assets/Unit07%20Ex3%20multi-layer%20Perceptron.ipynb" target="_blank" rel="noreferrer">Unit07 Ex3 multi-layer Perceptron.ipynb</a>, Unit 7 (Accessed: 8 September, 2026).</p>`
        }
      ]
    },
    {
      id: KMEANS_CLUSTERING_ARTIFACT_ID,
      slug: "k-means-clustering-unit-6-practical-tasks",
      sortOrder: 8,
      title: "K-Means Clustering – Unit 6 Practical Tasks",
      description:
        "A reflective machine learning artifact applying K-Means clustering to the Iris, Wine and Weather AUS datasets, exploring how different values of K affect the patterns discovered in feature space.",
      tags: ["All", "Machine Learning", "Experiment"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "ad9074a2-a5db-4aa7-8bc9-7f12a170a10b",
          type: "html",
          title: "",
          body: `<p>In this activity, I applied K-Means clustering to three different datasets: Iris, Wine and Weather AUS. Experimenting with different values of K helped me understand an important characteristic of unsupervised learning: the clusters identified by an algorithm represent patterns in the feature space and do not necessarily correspond to labels that already exist in the data.</p>

<h2>Task 1 – Iris Dataset</h2>

<p>The Iris dataset (Fisher, 1936), contains 150 observations across three species: Setosa, Versicolour and Virginica. When K-Means was fitted with K=3, matching the number of known species, Setosa was perfectly separated, while Versicolour was almost perfectly clustered. There was greater overlap between Versicolour and Virginica.</p>

<p>Changing K demonstrated the importance of selecting an appropriate number of clusters. With K=5, K-Means divided Versicolour and Virginica into smaller subgroups, while Setosa remained distinct. With K=2, Setosa again formed a largely independent cluster, while Versicolour and Virginica were mostly grouped together.</p>

<p>This demonstrated that increasing K does not necessarily produce a better representation of known groups. A K that is too small can hide meaningful differences, while a K that is too large can divide meaningful groups into smaller subgroups.</p>

<h2>Task 2 – Wine Dataset</h2>

<p>The Wine dataset (Aeberhard and Forina, 1992) contains 178 observations with 13 predictive features and three known wine classes. Before clustering, I checked for missing values and correlations between features. No missing values or sufficiently strong correlations were identified to justify removing features. The features were also scaled before fitting K-Means so that differences in measurement scales would not dominate the distance calculations.</p>

<p>As with Iris, experimenting with different values of K showed that the natural clusters identified by K-Means can provide information beyond simply reproducing the known labels. In particular, the experiments indicated that Wine #2 shares characteristics with both Wine #1 and Wine #3 rather than being completely separated from them.</p>

<h2>Task 3 – Weather AUS Dataset</h2>

<p>The Weather AUS dataset (Kerneler, no date) provided a significantly larger and more complex clustering problem, containing over 145,000 observations and a target variable indicating whether it would rain the following day.</p>

<p>Before clustering, I examined missing values and correlations between predictive features. Highly correlated features were removed, while missing values in retained features were handled through median imputation.</p>

<p>I initially expected K=2 to produce some alignment with the two RainTomorrow labels, Yes and No. However, both labels were distributed almost evenly across the two clusters. This demonstrated that the natural groups identified from the weather features did not correspond directly to whether it would rain the following day.</p>

<p>Increasing the model to K=6 produced a more interesting result. Instead of simply separating rainy and non-rainy observations, K-Means identified different weather profiles with varying associations with rainfall. For example, one cluster contained a much greater proportion of observations associated with rain than another.</p>

<p>I also used Principal Component Analysis (PCA) to reduce the features to two dimensions and visualise the clusters. The plots showed that some clusters occupied recognisable regions, while others overlapped substantially. This reinforced that K-Means can impose cluster boundaries even where groups are not completely separated.</p>

<p>Code for the 3 tasks above can be found here: <a href="/assets/unit-6-tasks.ipynb">unit-6-tasks.ipynb</a></p>

<h2>Reflection</h2>

<p>The three experiments changed how I think about evaluating clustering models. Initially, I tended to compare the clusters directly with the known labels and interpret closer agreement as better performance. However, this is not necessarily the objective of unsupervised learning.</p>

<p>The Iris and Wine datasets demonstrated that K-Means can recover structures that resemble known classes when those classes are reflected strongly in the selected features. The Weather AUS experiment showed the opposite: even though the dataset contained a binary target, the natural structure discovered by K-Means represented different weather profiles rather than simply reproducing RainTomorrow.</p>

<p>I therefore learned that selecting K should not be based solely on the number of known labels. The appropriate number of clusters depends on the underlying structure of the feature space and the purpose of the analysis. Equally important are the preparation of the data, including feature scaling, handling missing values and considering strongly correlated features.</p>

<p>Overall, these tasks helped me understand clustering less as a method for reproducing classifications and more as an exploratory technique for discovering patterns and structures that may not already be represented by predefined labels.</p>

<h3>References:</h3>

<p>Aeberhard, S. and Forina, M. (1992) Wine [Dataset]. UCI Machine Learning Repository. Available at: <a href="https://doi.org/10.24432/C5PC7J" target="_blank" rel="noreferrer">https://doi.org/10.24432/C5PC7J</a></p>

<p>Fisher, R.A. (1936) Iris [Dataset]. UCI Machine Learning Repository. Available at: <a href="https://doi.org/10.24432/C56C76" target="_blank" rel="noreferrer">https://doi.org/10.24432/C56C76</a></p>

<p>Kerneler (no date) Starter: weatherAUS 536c1115-4 [Kaggle notebook]. Kaggle. Available at: <a href="https://www.kaggle.com/code/kerneler/starter-weatheraus-536c1115-4/notebook" target="_blank" rel="noreferrer">https://www.kaggle.com/code/kerneler/starter-weatheraus-536c1115-4/notebook</a> (Accessed: 8 September 2026).</p>`
        }
      ]
    },
    {
      id: GRADIENT_COST_FUNCTION_ARTIFACT_ID,
      slug: "gradient-cost-function",
      sortOrder: 9,
      title: "Eportfolio: Gradient Cost Function",
      description:
        "A machine learning experiment using gradient descent on simple linear regression, comparing the impact of learning rate and iteration count on convergence, divergence, and final cost.",
      tags: ["All", "Machine Learning", "Experiment"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "023d9ddd-5019-410a-955e-2c1c0b59af69",
          type: "html",
          title: "",
          body: `<p>The experiment setup uses gradient descent on a simple linear regression problem, starting from the same initial values of <strong>m = 0</strong> and <strong>b = 0</strong>.</p>

<h2>Experiments</h2>

<p><strong>Baseline:</strong> Iterations = 100, LR = 0.08, Cost = 0.004</p>

<ol>
  <li>Iterations = 10, LR = 0.08, Cost = 12.0467</li>
  <li>Iterations = 100, LR = 0.02, Cost = 0.24</li>
  <li>Iterations = 100, LR = 0.09, Cost = 2,640,508,310,116.111</li>
  <li>Iterations = 100, LR = 0.06, Cost = 0.016</li>
  <li>Iterations = 100, LR = 0.05, Cost = 0.032</li>
  <li>Iterations = 100, LR = 0.04, Cost = 0.063</li>
  <li>Iterations = 90, LR = 0.08, Cost = 0.007</li>
  <li>Iterations = 25, LR = 0.07, Cost = 0.29</li>
  <li>Iterations = 30, LR = 0.09, Cost = 103,222.667</li>
  <li>Iterations = 30, LR = 0.08, Cost = 0.31</li>
  <li>Iterations = 30, LR = 0.06, Cost = 0.28</li>
  <li>Iterations = 40, LR = 0.08, Cost = 0.12</li>
  <li>Iterations = 40, LR = 0.05, Cost = 0.24</li>
  <li>Iterations = 40, LR = 0.04, Cost = 0.32</li>
  <li>Iterations = 40, LR = 0.03, Cost = 0.42</li>
</ol>

<h2>Learnings from the Experiments</h2>

<ul>
  <li>The number of iterations determines how many opportunities gradient descent has to approach the minimum, but more iterations only help when the learning rate allows convergence.</li>
  <li>A smaller learning rate may converge more slowly, requiring more iterations to reach a low cost.</li>
  <li>A suitable larger learning rate can reach a low cost faster, but increasing it too far can cause gradient descent to overshoot and diverge. This is consistent with Géron's (2026) explanation that an excessively high learning rate can cause the algorithm to diverge, while a learning rate that is too low results in slow convergence.</li>
  <li>For this specific problem, the results suggest a stability boundary somewhere between LR 0.08 and 0.09. This is specific to this dataset, model and gradient formulation, rather than a universal LR threshold.</li>
  <li>Learning rate and number of iterations therefore interact: the goal is not independently maximising iterations or minimising/maximising LR, but finding an LR that converges efficiently and running enough iterations for it to approach the minimum.</li>
</ul>

<h2>Comparing the Impact of Learning Rate and Number of Iterations</h2>

<p>To better understand the relationship between learning rate and the number of iterations, I compared two controlled series. In the first, the learning rate was held constant while the number of iterations was changed. In the second, the number of iterations was held constant while the learning rate was changed. This allowed me to examine how each independently affected convergence behaviour and the final cost reached.</p>

<h3>Changing the Number of Iterations</h3>

<p>The learning rate was held constant at <strong>0.08</strong>.</p>

<table class="compact-artifact-table">
  <thead>
    <tr>
      <th>Iterations</th>
      <th>LR</th>
      <th>Cost</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>10</td><td>0.08</td><td>12.0467</td></tr>
    <tr><td>30</td><td>0.08</td><td>0.31</td></tr>
    <tr><td>40</td><td>0.08</td><td>0.12</td></tr>
    <tr><td>90</td><td>0.08</td><td>0.007</td></tr>
    <tr><td>100</td><td>0.08</td><td>0.004</td></tr>
  </tbody>
</table>

<h3>Changing the Learning Rate</h3>

<p>The number of iterations was held constant at <strong>100</strong>.</p>

<table class="compact-artifact-table">
  <thead>
    <tr>
      <th>Iterations</th>
      <th>LR</th>
      <th>Cost</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>100</td><td>0.02</td><td>0.24</td></tr>
    <tr><td>100</td><td>0.04</td><td>0.063</td></tr>
    <tr><td>100</td><td>0.05</td><td>0.032</td></tr>
    <tr><td>100</td><td>0.06</td><td>0.016</td></tr>
    <tr><td>100</td><td>0.08</td><td>0.004</td></tr>
    <tr><td>100</td><td>0.09</td><td>2,640,508,310,116</td></tr>
  </tbody>
</table>

<h2>Reflection</h2>

<p>Within the tested range, iteration count had a relatively predictable effect when the learning rate supported convergence: more iterations allowed continued convergence, with diminishing improvements as the model approached the minimum.</p>

<p>Learning rate had a much more sensitive and nonlinear effect. Increasing it accelerated convergence considerably within the stable range, but a relatively small increase could cross the stability boundary and completely reverse the behaviour. This reflects the broader importance of learning-rate selection and scheduling in efficient neural network training discussed by Géron (2026).</p>

<p>Therefore, while additional iterations determine how long gradient descent is allowed to optimise, the learning rate determines both the speed of convergence and whether convergence occurs at all.</p>

<p>Python file can be found here: <a href="assets/Unit08%20Ex4%20gradient_descent_cost_function.ipynb" download="Unit08 Ex4 gradient_descent_cost_function.ipynb">Unit08 Ex4 gradient_descent_cost_function.ipynb</a></p>

<h2>Reference</h2>

<p>Codebasics (no date) <em>Codebasics</em>. Available at: <a href="https://codebasics.io/coming-soon" target="_blank" rel="noreferrer">https://codebasics.io/coming-soon</a> (Accessed: 19 September 2026).</p>

<p>Géron, A. (2026) <em>Hands-On Machine Learning with Scikit-Learn and PyTorch</em>. O'Reilly Media.</p>`
        }
      ]
    },
    {
      id: RANKING_MODEL_COMPARISON_ARTIFACT_ID,
      slug: "fairly-compare-classical-deep-learning-ranking-models",
      sortOrder: 10,
      title: "How to fairly compare classical and deep learning models for ranking problems",
      description:
        "A machine learning discussion artifact on comparing classical and deep learning models for recommender ranking problems using shared inputs, prediction targets, held-out data, and consistent ranking metrics.",
      tags: ["All", "Machine Learning", "Discussion"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "86da5528-3a7f-494b-a69b-422549e7e1e1",
          type: "html",
          title: "",
          body: `<p>In recommender problems, the task is to take a large list of candidates, score it, and rank it based on that score. The objective is to score and rank it in a way that improves the likelihood that each user sees the most relevant content for them, and therefore is more likely to engage with that content (Theobald, 2024). This is a form of personalisation.</p>

<p>There are different approaches for applying recommender systems. One common one is <em>collaborative filtering</em>, which includes making recommendations based on historical preferences of similar users to the current one (&lsquo;others like you like...&rsquo;), or making recommendations based on similar items (&lsquo;you might like this similar item to the one you&rsquo;re currently looking at&rsquo;). There are several other types of recommender approaches, with the main difference between them being the available data. For example, in the online travel industry, users are not frequent visitors, as most people travel only two or three times a year. For this reason, historical data isn&rsquo;t always available. This is where methods such as knowledge-based recommender, which can use explicitly stated preferences, come in (Theobald, 2024).</p>

<p>Irrespective of the chosen recommender approach, the problem usually consists of the same types of variables - an input that includes either current session interactions or past user interactions, and a target (click, book, proceed to the next funnel phase, etc.). Based on these two, scores are assigned to a list of candidates, which are then ranked based on these scores (Adamczak et al., 2020; Flórez et al., 2025; Zaidi, Rincon and Hassantabar, 2026).</p>

<p>If given the same input and output variables, and measured with the same metrics, classical and deep learning models can be compared and assessed fairly, determining which performs better, and looking at other tradeoffs such as computational complexity, processing time, interoperability, and so on. For example, Yu et al. (2024) explain that a single decision tree is relatively easier to interpret because its decisions can be followed through branches and rules. Research on vacation rental recommendations shows that methods using richer representations can improve candidate recall and support properties with limited interaction history, but may increase computational cost (Zaidi, Rincon and Hassantabar, 2026).</p>

<p>Since the objective is to rank the candidate correctly, using labeled data can help evaluate the two model families in the same way. For example, measuring how highly clicked or booked candidates are ranked, using a metric such as NDCG@K (Zaidi, Rincon and Hassantabar, 2026).</p>

<p>To summarise, while Yu et al.&rsquo;s paper (2024) does not discuss ranking systems, its framework for comparing classical and deep learning models can be applied also on ranking problems. It highlights that comparison is best when the models use the same prediction target and are evaluated on the same held-out data with the same metrics.</p>

<h2>References</h2>

<p>Adamczak, J. et al. (2020) &lsquo;Session-based hotel recommendations dataset: As part of the ACM Recommender System Challenge 2019&rsquo;, <em>ACM Transactions on Intelligent Systems and Technology</em>, 12(1), pp. 1-20. Available at: <a href="https://doi.org/10.1145/3412379" target="_blank" rel="noreferrer">https://doi.org/10.1145/3412379</a></p>

<p>Theobald, O. (2024) <em>Machine learning: Make your own recommender system</em>. Packt Publishing. Available at: <a href="https://learning.oreilly.com/library/view/machine-learning-make/9781835882061/" target="_blank" rel="noreferrer">https://learning.oreilly.com/library/view/machine-learning-make/9781835882061/</a> (Accessed: 24 September 2026).</p>

<p>Yu, X. <em>et al.</em> (2024) &lsquo;Comparison of deep and conventional machine learning models for prediction of one supply chain management distribution cost&rsquo;, <em>Scientific Reports</em>, 14, article 24195. doi: 10.1038/s41598-024-75114-9.</p>

<p>Zaidi, S.M.A., Rincon, E. and Hassantabar, S. (2026) &lsquo;A multi-source ensemble approach to candidate generation for alternative vacation rental property recommendations&rsquo;, arXiv, arXiv:2609.05748. Available at: <a href="https://arxiv.org/abs/2609.05748" target="_blank" rel="noreferrer">https://arxiv.org/abs/2609.05748</a> (Accessed: 12 September 2026).</p>`
        }
      ]
    },
    {
      id: EXPLAINABILITY_TRUST_AI_ARTIFACT_ID,
      slug: "explainability-and-trust-in-ai-systems",
      sortOrder: 11,
      title: "Explainability and Trust in AI Systems",
      description:
        "A machine learning discussion artifact examining how local and global explanations can support trust, troubleshooting, and user understanding in travel recommender systems.",
      tags: ["All", "Machine Learning", "Discussion"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "987bd7bb-543e-45a4-88d5-bfb1a7ee27c9",
          type: "html",
          title: "",
          body: `<p>In a travel recommender system, a model helps with deciding which properties to show and in what order (Theobald, 2024). In my ranking project, models score accommodation candidates using information such as price, filter match, location and search context, with clicks used as an indicator of relevance (Mahajan, P., 2019). The final choice remains with the user of the online travel platform, but the ranking influences which options they are most likely to notice. This makes explainability relevant to both users and the team responsible for the system.</p>

<p>As a traveller, I might want to understand why a property appears near the top, particularly if it is more expensive or does not seem to match my preferences. If the ranking cannot be explained, it may be difficult to tell whether it reflects my search, a pattern learned from other users, or an unintended bias in the data. For the development team, a good ranking metric alone would not reveal whether the model relies too heavily on a certain feature or is missing important context. Lack of explanation could therefore make troubleshooting harder and reduce confidence in the system. Molnar (2023) distinguishes between explaining an individual prediction and understanding a model&rsquo;s behaviour more generally.</p>

<p>As part of the development team, I would first compare ranking performance across models and then examine why individual properties received their scores. SHAP could show how features contributed to a particular prediction and summarise patterns across many predictions. LIME could provide a simpler, local approximation for one recommendation. Visual explanations, such as feature contribution plots, would help a product manager or analyst discuss unexpected rankings with engineers and decide what to investigate next (Molnar, 2023).</p>

<p>For an end user, I would translate validated findings into clear language, such as &ldquo;This property matches your selected location and price range.&rdquo; I would only show reasons that genuinely reflect the ranking decision. Explanation methods describe aspects of model behaviour; they do not, by themselves, prove that a recommendation is fair or correct. Building trust would also require checking explanations against real examples, testing performance for different types of searches, and giving users control over their preferences.</p>

<h2>References</h2>

<p>Mahajan, P. (2019) <em>Trivago RecSys Challenge Data 2019</em> [Dataset]. Kaggle. Available at: <a href="https://www.kaggle.com/datasets/pranavmahajan725/trivagorecsyschallengedata2019" target="_blank" rel="noreferrer">https://www.kaggle.com/datasets/pranavmahajan725/trivagorecsyschallengedata2019</a> (Accessed: 12 September 2026).</p>

<p>Molnar, C. (2025) <em>Interpretable machine learning: a guide for making black box models explainable</em>. 3rd edn. Chapters 14, 15 and 33. Available at: <a href="https://christophm.github.io/interpretable-ml-book/" target="_blank" rel="noreferrer">https://christophm.github.io/interpretable-ml-book/</a> (Accessed: 25 September 2026).</p>

<p>Theobald, O. (2024) <em>Machine learning: Make your own recommender system</em>. Packt Publishing. Available at: <a href="https://learning.oreilly.com/library/view/machine-learning-make/9781835882061/" target="_blank" rel="noreferrer">https://learning.oreilly.com/library/view/machine-learning-make/9781835882061/</a> (Accessed: 24 September 2026).</p>`
        }
      ]
    },
    {
      id: AI_WRITING_REFLECTION_ARTIFACT_ID,
      slug: "reflections-on-ai-tools-for-writing-tasks",
      sortOrder: 12,
      title: "Collaborative Discussion 2: Legal and Ethical Views on ANN Applications",
      description:
        "A peer-discussion reflection on selective use of AI writing tools, including accountability, productivity, creative diversity, human review, and practical safeguards.",
      tags: ["All", "Machine Learning", "Discussion"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "468480db-e451-4353-9636-a2c30ad10965",
          type: "html",
          title: "",
          body: `<p>As part of a peer discussion within a machine model learning model, we&rsquo;ve examined the use of AI tools for writing tasks. In my initial post I discussed the tradeoff between fluency and reliability, where often an AI-writer will generate a very polished output, but the text might not be accurate, or will include hallucinations. A second point I discussed was how when using AI as a writing tool, practitioners must consider their accountability, especially in high-stakes scenarios. My approach therefore follows Hafermalz and Huysman&rsquo;s (2024) framework, of using AI to help refine ideas, brainstorm, or improve the language, especially for writers writing in a language that is not native to them. At the end of the day, human oversight cannot be skipped.</p>

<p>Reading my peers&rsquo; posts, as well as receiving feedback, has further developed these ideas. Discussions on the area in which AI-writers are used, such as in customer support, or in creative writing, might change the perspective of what is a suitable usage of AI writing. The accountability point was also expanded, with one peer highlighting how Lermann Henestrosa and Kimmerle (2025) examined disclaimers&rsquo; effects on readers&rsquo; perceptions. They argue that these disclaimers do not always have the expected effect, and users might still be misled by AI output.</p>

<p>The discussion also brought up additional considerations, such as productivity gains. My initial perception of using AI for writing is that it increases productivity. However, Noy and Zhang (2023) demonstrate productivity benefits vary based on the task the AI-writer is used for. Another new point that came up is the impact on creativity, where AI-writers are used for creative writing, and where in some cases, this leads to the loss of originality (Doshi and Hauser, 2024).</p>

<p>Overall, the discussion strengthened my support for selective use of AI writers, while making me more aware of surrounding considerations. In my work, I will continue to use AI for brainstorming, helping me polish my writing, and for research, and as before, I will continue to review the output with critical eyes. At the same time, I will also consider how effective the use of AI is with each task, and what impact it has on accuracy and originality. My assessment would include productivity, customer impact and creative diversity, alongside the quality of each individual piece of writing.</p>

<h2>References</h2>

<p>Doshi, A.R. and Hauser, O.P. (2024) &lsquo;Generative AI enhances individual creativity but reduces the collective diversity of novel content&rsquo;, <em>Science Advances</em>, 10(28), article eadn5290. Available at: <a href="https://doi.org/10.1126/sciadv.adn5290" target="_blank" rel="noreferrer">https://doi.org/10.1126/sciadv.adn5290</a> (Accessed: 1 October 2026).</p>

<p>Lermann Henestrosa, A. and Kimmerle, J. (2025) &lsquo;&ldquo;Always check important information!&rdquo;: the role of disclaimers in the perception of AI-generated content&rsquo;, <em>Computers in Human Behavior: Artificial Humans</em>, 4, article 100142. Available at: <a href="https://doi.org/10.1016/j.chbah.2025.100142" target="_blank" rel="noreferrer">https://doi.org/10.1016/j.chbah.2025.100142</a> (Accessed: 1 October 2026).</p>

<p>Noy, S. and Zhang, W. (2023) &lsquo;Experimental evidence on the productivity effects of generative artificial intelligence&rsquo;, <em>Science</em>, 381(6654), pp. 187&ndash;192. Available at: <a href="https://doi.org/10.1126/science.adh2586" target="_blank" rel="noreferrer">https://doi.org/10.1126/science.adh2586</a> (Accessed: 1 October 2026).</p>

<p>Retkowsky, J., Hafermalz, E. and Huysman, M. (2024) &lsquo;Managing a ChatGPT-empowered workforce: Understanding its affordances and side effects&rsquo;, <em>Business Horizons</em>, 67(5), pp. 511&ndash;523. Available at: <a href="https://doi.org/10.1016/j.bushor.2024.04.009" target="_blank" rel="noreferrer">https://doi.org/10.1016/j.bushor.2024.04.009</a> (Accessed: 1 October 2026).</p>`
        }
      ]
    },
    {
      id: FACIAL_RECOGNITION_ETHICS_ARTIFACT_ID,
      slug: "ethical-professional-issues-machine-learning-facial-recognition",
      sortOrder: 13,
      title: "Reflections on Ethical and Professional Issues in Using Machine Learning for Facial Recognition",
      description:
        "A machine learning reflection on facial recognition, exploring deployment context, demographic bias, privacy and consent, accountability, and the professional responsibilities practitioners hold beyond maximising model accuracy.",
      tags: ["All", "Machine Learning", "Discussion"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "9d11fe07-969d-468e-8e8a-e75d728ae414",
          type: "html",
          title: "",
          body: `<p>The article (Wall, 2019) demonstrates that practitioners have to consider the context in which their developed models are deployed. In addition, it highlights how bias in training data can lead to different model performance across different demographic groups. This becomes critical particularly when the models are used in systems used for high-stakes decisions such as policing and security. In these situations, a false positive can have significantly greater consequences than a misclassification in a low-risk application.</p>

<p>Beyond these considerations, the use of facial recognition also raises legal and social concerns around privacy and consent. Some regulations such as Regulation (EU) 2016/679 provide safeguards against these risks. However, balancing public safety with privacy can remain challenging even where such regulation is in place. In addition to that, there are also discrimination and accountability concerns. For example, who is responsible if an individual is discriminated against and imprisoned because of a false positive facial-recognition result produced by an ML system? Is it the organisation that developed it, the organisation deploying it, or the individuals using it in their work?</p>

<p>From a professional perspective, I think this highlights that ML practitioners have responsibilities beyond maximising model accuracy. As Leslie (2019) points out, there are many design choices that can be made, which will help limit the risk of bias, and apply systematic checks that identify such incidents early, and help practitioners mitigate them. These are choices such as ensuring the data is sufficiently representative for the population, evaluating model performance across different relevant groups, clearly communicating the limitations of the model, and considering the implications of a false prediction before deploying.</p>

<h2>References</h2>

<p>Leslie, D. (2019) <em>Understanding artificial intelligence ethics and safety: A guide for the responsible design and implementation of AI systems in the public sector</em>. The Alan Turing Institute. Available at: <a href="https://doi.org/10.5281/zenodo.3240529" target="_blank" rel="noreferrer">https://doi.org/10.5281/zenodo.3240529</a></p>

<p>Wall, M. (2019) &lsquo;Biased and wrong? Facial recognition tech in the dock&rsquo;, <em>BBC News</em>, 8 July. Available at: <a href="https://www.bbc.com/news/business-48842750" target="_blank" rel="noreferrer">https://www.bbc.com/news/business-48842750</a> (Accessed: 4 October 2026).</p>

<p>Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of natural persons with regard to the processing of personal data and on the free movement of such data (General Data Protection Regulation) [2016] <em>Official Journal of the European Union</em>, L119, pp. 1-88. Available at: <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng" target="_blank" rel="noreferrer">https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng</a> (Accessed: 28 September 2026).</p>`
        }
      ]
    },
    {
      id: CNN_MODEL_ACTIVITY_ARTIFACT_ID,
      slug: "cnn-model-activity",
      sortOrder: 14,
      title: "e-Portfolio Activity: CNN Model Activity",
      description:
        "A practical CNN object recognition activity using CIFAR-10, covering exploratory data analysis, preprocessing, model architecture, training, evaluation and overfitting.",
      tags: ["All", "Machine Learning"],
      previewMediaType: "image",
      previewMediaUrl: "images/cnn-model-summary.png",
      sections: [
        {
          id: "76fc3305-bec1-493a-81a8-7a1de4eb8ce3",
          type: "html",
          title: "",
          body: `<p>The CNN-Object Recognition notebook contains a practical learning path for CNN models. It follows the CNN model development framework described by G&eacute;ron (2025). The notebook demonstrates what information is needed during EDA, to help define the model's architecture later on, shows the preprocessing required, and the training, validation and evaluation steps.</p>

<p>In this example the CIFAR-10 dataset is used. This dataset consists of 60,000 32x32 color images belonging to 1 out of 10 classes. The representation per class is even in the dataset, with 6000 images per class. During EDA we learn that the shape of each image is (32, 32, 3), which represents the width and height of the image, and the 3 RGB color channels.</p>

<p>During preprocessing we scale the image values in the train and test data so that the model gets values between 0 and 1, instead of values between 0 and 255. We encode the categorical data, and we create a validation dataset, which will be used during training.</p>

<p>The next step is defining the CNN model's architecture and the training instructions. The first layer is a convolutional layer, which has 32 filters, with each filter learning to detect particular features in the input, a kernel size of 4x4, which means each filter looks at a 4x4 local patch at a time as it moves across the image. This layer produces 32 feature maps. The layer has ReLU as its activation function, which provides the required nonlinearity.</p>

<p>The next layer is a Max Pooling layer, which looks at a 2x2 region of the feature map and keeps its maximum values. This reduces the spatial size and computation, while retaining strong feature activations.</p>

<p>Then there is another convolutional layer with the same configuration, which operates on the feature maps produced by the preceding layers and can therefore learn more developed features. This is followed by another Max Pooling layer. After that comes the Flatten layer, which takes the resulting feature maps and flattens them into a single vector. The following Dense layer takes the flattened input and contains 256 neurons. Each neuron is connected to all 800 values from the Flatten layer, resulting in 205,056 trainable parameters including biases. It sends its output to the final Dense layer, which contains 10 neurons and uses softmax to produce a probability distribution across the 10 classes. So the model's final output is a prediction for each of the 10 classes for a given image, with the predicted class having the highest predicted probability.</p>

<p>The model is then compiled using categorical cross-entropy as the loss function, the Adam optimiser, and accuracy as the evaluation metric, before being trained on the training data.</p>

<p>Figure 1 is the model summary output. It shows how data flows through the layers of the defined CNN model. The shape shrinks with every Max Pooling layer, and we can see which layers have parameters (weights and biases), and which don't. While the model has 225,610 parameters, the vast majority of them (205,056) are in the first Dense layer, where the extracted features are combined before the final classification layer. The model's last shape is (None, 10), matching the required output of 10 class predictions.</p>

<figure>
  <img src="images/cnn-model-summary.png" alt="CNN model summary showing layer output shapes and 225,610 trainable parameters" width="659" height="345" />
  <figcaption><em>Figure 1: CNN Model summary (University of Essex, n.a.)</em></figcaption>
</figure>

<p>Figures 2 and 3 indicate that the model shows signs of overfitting. Training accuracy continues to increase and training loss continues to decrease, while validation accuracy plateaus at around 66&ndash;68% and validation loss stops consistently improving. This creates an increasing gap between training and validation performance.</p>

<figure>
  <img src="images/cnn-model-loss.png" alt="Training loss decreases while validation loss starts increasing after epoch 3" width="560" height="439" />
  <figcaption><em>Figure 2: CNN Model Loss plot for training and validation datasets (University of Essex, n.a.)</em></figcaption>
</figure>

<figure>
  <img src="images/cnn-model-accuracy.png" alt="Training accuracy increases while validation accuracy plateaus" width="560" height="439" />
  <figcaption><em>Figure 3: CNN Model Accuracy plot for training and validation datasets (University of Essex, n.a.)</em></figcaption>
</figure>

<p>At the same time, the close validation and test performance suggests that the model generalises consistently to unseen data drawn from the same distribution. However, it is important to note that this does not demonstrate that it would generalise equally well to substantially different real-world images.</p>

<p>The confusion matrix shows that performance varies across classes. Class 2 (bird) had the lowest recall, with 448 of 1,000 images correctly classified, while class 1 (automobile) had the highest, with 749 correctly classified. Misclassification was particularly evident between visually related animal classes; for example, 320 dog images were incorrectly classified as cats. The model also appears to predict the cat class relatively frequently for several other animal classes.</p>

<p>Lastly, when testing the model with a specific input image, we can see if it is able to correctly predict it. The first example image in the notebook (x_test[16]), is correctly identified as a dog. Manually testing several additional images, including a horse and a truck, also resulted in correct predictions.</p>

<h2>References</h2>

<p>University of Essex (n.a) &lsquo;Convolutional Neural Networks (CNN) - Object Recognition&rsquo;. Available at: <a href="assets/Unit09%20Ex1%20Convolutional%20Neural%20Networks%20(CNN)%20-%20Object%20Recognition.ipynb" download>Convolutional Neural Networks (CNN) - Object Recognition notebook</a> (Accessed: 4 October, 2026).</p>

<p>G&eacute;ron, A. (2025) <em>Hands-On Machine Learning with Scikit-Learn and PyTorch</em>. Sebastopol, CA: O&rsquo;Reilly Media (Accessed: 15 September 2026).</p>`
        }
      ]
    },
    {
      id: MODEL_PERFORMANCE_ARTIFACT_ID,
      slug: "model-performance-measurement",
      sortOrder: 15,
      title: "e-Portfolio Activity: Model Performance Measurement",
      description:
        "An exploration of classification and regression metrics, examining how irrelevant features affect ROC AUC and how prediction errors change R-squared.",
      tags: ["All", "Machine Learning"],
      previewMediaType: "image",
      previewMediaUrl: "images/auc-figure-1.png",
      sections: [
        {
          id: "67d198da-164c-43e1-b582-ce38ff7ad3ac",
          type: "html",
          title: "",
          body: `<p>The notebook (University of Essex, n.a.) demonstrates how different metrics can be used to evaluate machine learning classification and regression models and how changes in predictions or model parameters affect the resulting performance measures.</p>

<p>For classification, it shows the confusion matrix, accuracy, precision, recall, F1-score and Area Under the ROC Curve (AUC). It also demonstrates different approaches to calculating F1, including macro, micro and weighted averages, which is most relevant when evaluating multiclass problems.</p>

<p>The AUC examples demonstrate that different classification thresholds can be used, rather than a single classification outcome. A higher AUC means the model is able to successfully distinguish between classes. The multiclass example extends this using a One-vs-Rest approach, where each class is evaluated against the remaining classes. Changing the data, model configuration or amount of noise can affect the ROC curve and therefore the resulting AUC.</p>

<p>For regression, the notebook demonstrates Mean Squared Error (MSE), Mean Absolute Error (MAE) and R&sup2;. MSE and MAE measure the size of prediction errors, with lower values indicating better predictions, while R&sup2; measures how much of the variation in the target is explained by the model. An R&sup2; value closer to 1 indicates a better fit. Changing the predicted values demonstrates how larger differences between predicted and actual values reduce R&sup2; and increase the error metrics.</p>

<p>The impact of adding irrelevant features to the classification dataset was explored by changing the noise multiplier. With the original multiplier of 200, the model achieved an AUC of 0.79 (Figure 1). Reducing the multiplier to 20 substantially improved the AUC to 0.88 (Figure 2), indicating that the model was better able to distinguish between the classes when less irrelevant information was present. Increasing the multiplier to 1,000 reduced the AUC to 0.53 (Figure 3), which is only slightly above the 0.5 performance expected from random classification. These results demonstrate that introducing a large number of irrelevant features can substantially reduce a classifier's ability to discriminate between classes. They also illustrate why AUC is useful for evaluating classification performance across different decision thresholds.</p>

<figure>
  <img src="images/auc-figure-1.png" alt="ROC curve with an AUC of 0.79 using a noise multiplier of 200" />
  <figcaption><em>Figure 1: ABU plot with a multiplier with the value of 200 (University of Essex, n.a.)</em></figcaption>
</figure>

<figure>
  <img src="images/auc-figure-2.png" alt="ROC curve with an AUC of 0.88 using a noise multiplier of 20" />
  <figcaption><em>Figure 2: ABU plot with a multiplier with the value of 20 (University of Essex, n.a.)</em></figcaption>
</figure>

<figure>
  <img src="images/auc-figure-3.png" alt="ROC curve with an AUC of 0.53 using a noise multiplier of 1000" />
  <figcaption><em>Figure 3: ABU plot with a multiplier with the value of 1000 (University of Essex, n.a.)</em></figcaption>
</figure>

<p>For R&sup2;, the available code in the notebook does not train a regression model or provide model parameters to modify, but instead calculates R&sup2; from predefined actual and predicted values. I therefore changed the predicted values to observe the impact of prediction error on R&sup2;. The original predictions produced an R&sup2; of <strong>0.949</strong>. Moving the predictions closer to the actual values increased R&sup2; to <strong>0.989</strong>, while moving them further away reduced it to <strong>0.683</strong>. This demonstrates that R&sup2; increases towards 1 as predictions better explain the variation in the actual values, while larger prediction errors result in a lower R&sup2; score.</p>

<p>Overall, the exercise highlights that for a complete evaluation of a model, a good practice is to use multiple metrics that answer different questions. When selecting metrics and when examining results, practitioners must consider the type of problem they are solving. For example for classification, metrics such as precision, recall, F1 and AUC provide information that accuracy alone may hide, while regression metrics answer questions about the magnitude of prediction errors and the model's overall explanatory performance. Another important consideration is the consequences of different prediction errors. For example, in some cases a false positive will be more acceptable than a false negative, like in the health industry.</p>

<h2>Reference</h2>

<p>University of Essex (n.a) &lsquo;Model performance measurement&rsquo;. Available at: <a href="assets/Unit11_model_Performance_Measurement.ipynb" download>Model performance measurement notebook</a> (Accessed: 4 October, 2026).</p>`
        }
      ]
    },
    {
      id: AIRBNB_CONTRIBUTION_ARTIFACT_ID,
      slug: "individual-contribution-airbnb-group-project",
      sortOrder: 16,
      title: "Individual contribution to the Airbnb group project",
      description:
        "A reflection on my EDA and clustering contributions to an Airbnb host segmentation and price prediction project, including report integration, peer feedback and collaborative working practices.",
      tags: ["All", "Machine Learning"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "8c9c12ee-fb1f-4366-b5e2-9315bd9199c3",
          type: "html",
          title: "",
          body: `<p>As part of a machine learning (ML) module, I participated in a group project that used clustering for host segmentation and regression for price prediction in an online travel marketplace. As part of my individual contribution, I developed the exploratory data analysis (EDA) and clustering sections. These contributions examined the dataset and supported the investigation of patterns relevant to host segmentation. The code and analyses are available in sections 2 and 4 of the shared Kaggle project (de Jonge-Gryciuk <em>et al.</em>, 2026).</p>

<p>Beyond the coding work, I took an active part in writing and reviewing the report, helping ensure that all sections were connected coherently and that critical analysis was evident. I facilitated group discussions, helping us reach agreement when opinions differed, and provided detailed feedback on other group members&rsquo; work. For example, one piece of critical feedback helped us avoid data leakage: a team member had first fitted K-means to all 48,884 observations and then split each cluster into training and test sets. My feedback helped correct this early on and ensured that we proceeded with a clean split. Another piece of feedback concerned the disproportionate amount of space allocated to competitive analysis and business background, which initially left little room for technical analysis and critical discussion. Similar feedback from the examiner reinforced the importance of this concern, although the changes made following my feedback did not fully resolve the imbalance.</p>

<p>The project received a distinction mark of 76%. The examiner&rsquo;s feedback recognised the report&rsquo;s logical workflow, appropriate methods and clear presentation of clustering results, supporting the quality of my EDA and clustering contributions. However, it identified insufficient interpretation of results and stakeholder implications. This indicates that the analysis needed stronger connections between identified patterns, proposed business actions and measurable outcomes. The feedback concerns the group submission; it does not assess my individual contribution separately.</p>

<p>For the peer evaluation component, I received a distinction mark of 73%. While the examiner did not provide specific comments beyond the score, my own self-evaluation recorded strengths in documentation, initiative and report integration, alongside challenges with communication across time zones and shared working practices. This demonstrates critical consideration of collaboration, including my recognition that taking over others&rsquo; delayed work needed to be complemented by earlier intervention and clearer accountability for each team member&rsquo;s responsibilities.</p>

<h2>Reference</h2>

<p>de Jonge-Gryciuk, A. <em>et al.</em> (2026) Airbnb host-segmentation and price prediction. Kaggle, August. Available at: <a href="https://www.kaggle.com/code/rafacavalcante/airbnb-host-segmentation-and-price-prediction" target="_blank" rel="noreferrer">https://www.kaggle.com/code/rafacavalcante/airbnb-host-segmentation-and-price-prediction</a> (Accessed: 3 September 2026).</p>`
        }
      ]
    },
    {
      id: ACCOMMODATION_RANKING_ARTIFACT_ID,
      slug: "comparative-evaluation-machine-learning-models-accommodation-ranking",
      sortOrder: 17,
      title: "Comparative evaluation of machine learning models for accommodation ranking",
      description:
        "An individual comparative investigation of classical and deep learning models for accommodation ranking, covering model evaluation, interpretability and practical deployment requirements.",
      tags: ["All", "Machine Learning"],
      previewMediaType: "image",
      previewMediaUrl: "images/AI transforming global travel industry.png",
      sections: [
        {
          id: "a523e874-1d59-4acc-b852-2767938d10e5",
          type: "html",
          title: "",
          body: `<p>As part of my Machine Learning (ML) module I have worked on an individual project that compares classical and deep learning models in an accommodation ranking business problem, using the Trivago dataset (Mahajan, 2019). As part of this work, I have also examined these models&rsquo; predictive performance, interpretability, medical considerations and practical deployment requirements.</p>

<p>Following steps recommended by Theobald (2024) for recommender and ranking systems, I have run supporting exploratory data analysis, preprocessing and feature engineering, as well as completed the full model development and evaluation. The models included logistic regression, LightGBM with LambdaRank, a multilayer perceptron (MLP), and a Wide &amp; Deep neural network. Candidate and session information supported predictions of click relevance, with the resulting scores used to rank properties within each ranking event.</p>

<p>The evaluation used separate training, validation and test sets, with checks to prevent session overlap. Model performance was assessed using ranking metrics, including mean reciprocal rank (MRR). I also used SHAP to investigate feature contributions in the tree-based model and discussed the limitations of using historical clicks as evidence of relevance.</p>

<p>All trained models substantially underperformed Trivago&rsquo;s original ranking. The project therefore did not establish a case for replacing the existing ranking system. In addition, I could not establish a clear advantage for a deep learning model over a classical base model, given this specific business problem and dataset. The final presentation identified the need for further validation and online testing before deployment, alongside requirements for consistent preprocessing, reliable inference and monitoring of performance, latency and data drift.</p>

<p>The submission provides evidence of an end-to-end comparative investigation, including the interpretation of disappointing results and consideration of whether the models were suitable for practical use.</p>

<h2>Supporting evidence</h2>

<ul>
  <li>Final presentation: <a href="assets/Recommender-system-Presentation-final.pptx" download>Download the final presentation</a></li>
  <li>Code files and run instructions: <a href="https://github.com/natinat/accommodation-ranking-assignment" target="_blank" rel="noreferrer">https://github.com/natinat/accommodation-ranking-assignment</a></li>
</ul>

<h2>References</h2>

<p>Mahajan, P. (2019) Trivago RecSys Challenge Data 2019 [Dataset]. Kaggle. Available at: <a href="https://www.kaggle.com/datasets/pranavmahajan725/trivagorecsyschallengedata2019" target="_blank" rel="noreferrer">https://www.kaggle.com/datasets/pranavmahajan725/trivagorecsyschallengedata2019</a> (Accessed: 12 September 2026).</p>

<p>Theobald, O. (2024) Machine learning: Make your own recommender system. Packt Publishing. Available at: <a href="https://learning.oreilly.com/library/view/machine-learning-make/9781835882061/" target="_blank" rel="noreferrer">https://learning.oreilly.com/library/view/machine-learning-make/9781835882061/</a> (Accessed: 24 September 2026).</p>`
        }
      ]
    },
    {
      id: INDUSTRY_4_ML_ARTIFACT_ID,
      slug: "machine-learning-in-industry-4-0",
      sortOrder: 18,
      title: "Machine learning in Industry 4.0",
      description:
        "A reflection on industrial applications of machine learning, predictive maintenance and the gap between experimental model performance and practical deployment.",
      tags: ["All", "Machine Learning"],
      previewMediaType: "image",
      previewMediaUrl: "images/Glowing-CPU-on-circuit-board.png",
      sections: [
        {
          id: "72758979-405f-4776-89eb-e4244156c0e2",
          type: "html",
          title: "",
          body: `<p>The 2 provided references in unit 12 helped me make a mental connection between classical and deep learning models and their application in industrial environments. It was particularly interesting to learn how sensor data from physical machines can be fed into machine learning (ML) models, in order to offer predictions about potential production failures (Drakaki <em>et al.</em>, 2022). In Zhou <em>et al.</em>'s paper (2023) I learned about additional industrial applications of ML, including defect inspection, warehouse optimisation and robotic assembly.</p>

<p>What stood out to me was what I also experienced in my final submission for this module (Halimi, 2026n), which is the big gap between model development and model deployment. I learned that strong model performance in an experiment does not necessarily establish readiness for deployment, especially when it comes to industrial systems that must also handle changing conditions, computational constraints and integration with existing equipment. Drakaki <em>et al.</em> (2022) highlight the gap between laboratory datasets and real industrial conditions, reinforcing the importance of representative data and validation.</p>

<p>From my perspective as a product manager, these examples show why model evaluation should connect to operational outcomes, such as reduced downtime, alongside prediction accuracy. They also demonstrate how machine learning can support decisions across connected industrial systems, while requiring careful assessment of its practical limitations.</p>

<h2>References</h2>

<p>Drakaki, M., Karnavas, Y.L., Tziafettas, I.A., Linardos, V. and Tzionas, P. (2022) &lsquo;Machine learning and deep learning based methods toward Industry 4.0 predictive maintenance in induction motors: A state of the art survey&rsquo;, <em>Journal of Industrial Engineering and Management</em>, 15(1), pp. 31&ndash;57. Available at: <a href="https://doi.org/10.3926/jiem.3597" target="_blank" rel="noreferrer">https://doi.org/10.3926/jiem.3597</a> (Accessed: 15 October 2026).</p>

<p>Halimi, N. (2026n) <em>Comparative evaluation of machine learning models for accommodation ranking</em>. E-portfolio. Available at: <a href="https://natinat.github.io/eportfolio/artifact.html?artifact=comparative-evaluation-machine-learning-models-accommodation-ranking">https://natinat.github.io/eportfolio/artifact.html?artifact=comparative-evaluation-machine-learning-models-accommodation-ranking</a> (Accessed: 15 October 2026).</p>

<p>Zhou, M., Qiao, Y., Liu, B., Vogel-Heuser, B. and Kim, H. (2023) &lsquo;Machine learning for Industry 4.0&rsquo;, <em>IEEE Robotics &amp; Automation Magazine</em>, 30(2), pp. 8&ndash;9. Available at: <a href="https://doi.org/10.1109/MRA.2023.3266618" target="_blank" rel="noreferrer">https://doi.org/10.1109/MRA.2023.3266618</a> (Accessed: 15 October 2026).</p>`
        }
      ]
    },
    {
      id: "980f1b06-c6ab-44e8-9a2c-cd82986ec722",
      slug: "collaborative-discussion-1-agent-based-systems",
      sortOrder: 19,
      title: "Collaborative Discussion 1: Agent Based Systems",
      description:
        "A reflection on intelligent agent systems, exploring system compatibility, measured value, human oversight, and reactive, deliberative, and hybrid architectural choices.",
      tags: ["All", "Intelligent Agents", "Discussion"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "8a3b112b-8d35-4f5f-b036-41b8b2ab502a",
          type: "html",
          title: "",
          body: `<p>The discussions in this forum have helped me to expand my understanding of intelligent agents beyond their technical capabilities and historical evolution. Combined with the learning material available in Unit 3, it helped me understand several important considerations when working with intelligent agents, including system compatibility, measured value, automation versus human oversight, and architectural choices.</p>

<p>My initial post focused on the emergence of intelligent agents and their early applications in the industrial space, sharing the ARCHON example and emphasising the system’s ability to integrate with existing systems and the importance of system compatibility when it comes to intelligent agents (Jennings and Wooldridge, 1998).</p>

<p>Through discussions, I have also learned to consider more recent applications of intelligent agents, leveraging large language models (Cavalcante, 2026). This brought up an important point on the tradeoff between early adoption and return on investment (Gartner, 2025; Michalski et al., 2025), and it reinforced the argument by Jennings and Wooldridge (1998) that agent-based approaches should be selected based on their suitability for the problem, rather than simply because the technology is available.</p>

<p>The second important point that came up is the need to balance automation and human intervention. Goodrich and Boer (2000) demonstrate that autonomous intervention is not necessarily beneficial simply because it is technically possible, highlighting the importance of balancing autonomy with human oversight.</p>

<p>Lastly, the learning material in Unit 3 has expanded my knowledge on agent architecture, connecting some of the points that I have discussed in the forum. For example, I have learned that beyond Jennings and Wooldridge (1998) point on when to use intelligent agents, there are many different possible architectures to choose from. For example, Brooks' subsumption architecture demonstrates how intelligent behaviour can emerge from layered reactive mechanisms without centralised planning (Brooks, 1991), and Kaelbling's situated automata illustrates how reasoning can be shifted towards design time to enable efficient runtime decisions (Kaelbling, 1991). I have also learned that these approaches are not mutually exclusive. Hybrid architectures can combine deliberative and reactive components within a system, drawing on the strengths of each approach (Online University of Essex, n.d.).</p>

<p>This discussion has helped me develop an initial understanding of the areas I need to develop further to build and leverage intelligent agent systems. These range from understanding when to use this technology and establishing appropriate measures of success and human oversight, to making more complex architectural choices.</p>

<h2>References</h2>

<p>Brooks, R.A. (1991) ‘Intelligence without representation’, <em>Artificial Intelligence</em>, 47(1–3), pp. 139–159. Available at: <a href="https://doi.org/10.1016/0004-3702(91)90053-M" target="_blank" rel="noreferrer">https://doi.org/10.1016/0004-3702(91)90053-M</a>.</p>

<p>Cavalcante, R. (2026) ‘Initial post’, <em>Collaborative Discussion 1: Agent Based Systems</em>, Intelligent Agents [Online discussion forum]. University of Essex Online, 23 October. (Accessed: 24 October, 2026)</p>

<p>Gartner (2025) <em>Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027</em>. Press release, 25 June. Available at: <a href="https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027" target="_blank" rel="noreferrer">https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027</a> (Accessed: 27 October 2026).</p>

<p>Goodrich, M.A. and Boer, E.R. (2000) ‘Designing human-centered automation: Tradeoffs in collision avoidance system design’, <em>IEEE Transactions on Intelligent Transportation Systems</em>, 1(1), pp. 40–54. Available at: <a href="https://doi.org/10.1109/6979.869020" target="_blank" rel="noreferrer">https://doi.org/10.1109/6979.869020</a>.</p>

<p>Jennings, N.R. and Wooldridge, M. (1998) ‘Applications of intelligent agents’, in Jennings, N.R. and Wooldridge, M. (eds) <em>Agent technology: Foundations, applications, and markets</em>. Berlin: Springer, pp. 3–28. (Accessed: 22 October, 2026).</p>

<p>Kaelbling, L.P. (1991) ‘A situated-automata approach to the design of embedded agents’, <em>ACM SIGART Bulletin</em>, 2(4), pp. 85–88. Available at: <a href="https://doi.org/10.1145/122344.122361" target="_blank" rel="noreferrer">https://doi.org/10.1145/122344.122361</a>.</p>

<p>Michalski, J. <em>et al.</em> (2025) <em>AI ROI: The paradox of rising investment and elusive returns</em>. Deloitte, 22 October. Available at: <a href="https://www.deloitte.com/global/en/what-we-do/capabilities/ai/research/ai-roi-the-paradox-of-rising-investment-and-elusive-returns.html" target="_blank" rel="noreferrer">https://www.deloitte.com/global/en/what-we-do/capabilities/ai/research/ai-roi-the-paradox-of-rising-investment-and-elusive-returns.html</a> (Accessed: 27 October 2026).</p>

<p>Online University of Essex (2026) <em>Evolution of agent architectures</em>. Intelligent Agents, Unit 3 lecturecast. University of Essex Online. (Accessed: 29 October 2026).</p>`
        }
      ]
    },
    {
      id: "d08cc109-b12a-4501-b62a-44cf7d99c2cd",
      slug: "creating-agent-dialogues",
      sortOrder: 20,
      title: "ePortfolio assignment: Creating Agent Dialogues",
      description:
        "A hotel search exercise using KQML and KIF to exchange messages between two agents and explore how a shared ontology supports semantic interoperability.",
      tags: ["All", "Intelligent Agents"],
      previewMediaType: "image",
      previewMediaUrl: "images/alice-bob-architecture.png",
      sections: [
        {
          id: "689e6cf1-04f4-42a1-aa29-be252bab9619",
          type: "html",
          title: "",
          body: `<p>In this exercise I have written one request and response message exchange using the KQML (knowledge query and manipulation language) and the KIF (knowledge interchange format) language. KQML provides the message formatting and handling protocols. This means it defines how the message should be structured and processed. KIF provides rules around syntax and context (Mayfield, Labrou and Finin, 1996).</p>

<p>In this multi-agent system, Alice is an agent responsible for handling hotel search requests submitted by users through a hotel booking website. Users specify their desired destination and travel dates. Alice then sends a request to Bob to retrieve available hotels and their associated information.</p>

<p>Bob is an agent responsible for retrieving information from two internal data sources: hotel availability and hotel information. It communicates with these sources through API calls and converts the retrieved data into KIF expressions, which are communicated to Alice through KQML messages.</p>

<p>Both agents use a shared <code>hotel-booking</code> ontology, providing an agreed vocabulary and meaning for the information exchanged.</p>`
        },
        {
          id: "98aed1d2-176b-47b2-aa1a-f093977e5096",
          type: "html",
          title: "System Architecture",
          body: `<figure>
  <img src="images/alice-bob-architecture.png" width="792" height="229" alt="Alice and Bob exchange KQML and KIF messages. Bob connects to hotel availability and hotel information data sources through API calls." />
  <figcaption>Agent architecture for a multi-agent system that returns hotel availability and records based on user search query (source: Author's own)</figcaption>
</figure>`
        },
        {
          id: "915b4a56-55f0-4aec-9521-0a24e3af8a6e",
          type: "code",
          title: "Message exchange",
          code: `#Request
(ask-all
  :sender Alice
  :receiver Bob
  :language KIF
  :ontology hotel-booking
  :content
    (and
      (hotel-availabe ?hotel "05-11-2027" "10-11-2027" "Amsterdam")
      (hotel-name ?hotel ?name)
      (hotel-description ?hotel ?description)
      (hotel-facilities ?hotel ?facilities)
    )

#Reply
(tell
  :sender Bob
  :receiver Alice
  :language KIF
  :ontology hotel-booking
  :content
    (and
      (hotel-availabe hotelA "05-11-2027" "10-11-2027" "Amsterdam")
      (hotel-name hotelA "On the Canal")
      (hotel-description hotelA "A romantic hotel situated directly on a
        canal")
      (hotel-facility hotelA "Wifi")
      (hotel-facility hotelA "parking")

      (hotel-availabe hotelB "05-11-2027" "10-11-2027" "Amsterdam")
      (hotel-name hotelB "Family fun Amsterdam")
      (hotel-description hotelB "A family friendly hotel in Amsterdam")
      (hotel-facility hotelB "Swimming pool")
      (hotel-facility hotelB "Indoor play area")

      (hotel-availabe"hotelC" "05-11-2027" "10-11-2027" "Amsterdam")
      (hotel-name hotelC "Budget hotel Amsterdam")
      (hotel-description hotelC "A low priced hotel at the centre of
        Amsterdam")
      (hotel-facility hotelC "Common showers")
      (hotel-facility hotelC "Common sitting area")
    )
)`
        },
        AGENT_DIALOGUES_COMPARISON_SECTION,
        {
          id: "e489dd92-c70d-47d9-8154-41e6cb8c8f31",
          type: "html",
          title: "Learnings",
          body: `<p>The standardised message structure and communicative acts provided by KQML, together with the language syntax and semantics for knowledge understanding that KIF provides, enable the two agents to understand each other, while not having to be aware of each other’s internal implementation. For example, Alice does not need to know that Bob can access two data sources and use API calls to fetch data, while Bob does not need to understand how Alice processes user search queries. They only need to understand the communication convention and agreed ontology.</p>

<p>The shared ontology defines the meaning of predicates such as ‘hotel-available’ to support consistent interpretation between the agents. For example, it can define availability as having rooms to rent in this hotel on specified dates. However, it might not cover every possible use case that exists in the business logic of the individual agents.</p>

<p>For example, Alice may interpret ‘hotel-available’ as requiring the same room for the entire stay duration, while Bob might consider a hotel available even if the guest needs to change rooms during the stay. If this distinction is not covered in the ontology, this will lead to the agents interpreting the same predicate differently.</p>

<p>This highlights one of the biggest challenges of semantic interoperability in multi-agent communication. Although KQML and KIF provide a good foundation for structured communication and knowledge exchange, they do not guarantee agreement on domain-specific meanings. Achieving semantic interoperability also depends on sufficiently precise shared ontologies and their consistent implementation.</p>

${AGENT_DIALOGUES_REFERENCES}

${AGENT_DIALOGUES_WOOLDRIDGE_REFERENCE}`
        }
      ]
    },
    {
      id: "8b909a49-7388-4510-8cdd-64a01eb0f8dd",
      slug: "agent-communication",
      sortOrder: 27,
      title: AGENT_COMMUNICATION_TITLE,
      description:
        "A reflection on how agent autonomy affects communication and how KQML, shared ontologies, and predefined operations can inform the design of modern LLM-based agent systems.",
      tags: ["All", "Intelligent Agents", "Discussion"],
      previewMediaType: "image",
      previewMediaUrl: "images/tech-discussion-data-science.png",
      sections: [
        {
          id: "be4d0542-924a-46eb-9f30-41a582556b54",
          type: "html",
          title: "",
          body: `<p>The discussion about agent communication has highlighted how complicated this topic is, with several challenges still unresolved even as new technologies emerge. Through this discussion, and alongside the formative activity of writing a KQML message (Halimi, 2026), I have gained a deeper understanding of these challenges. One of the main advantages of intelligent agent systems is the flexibility provided by agents' autonomy to decide when and how to act (Wooldridge, 2009). However, this same capability also introduces challenges in how consistently the agents both interpret and act upon exchanged messages (Chopra et al., 2013).</p>

<p>Over the years, different approaches to agent communication have tried to address these challenges in different ways. These include ACLs, such as KQML (Labrou and Finin, 1997), alongside the use of ontologies to establish shared meaning across agents, including those operating in heterogeneous systems (Payne and Tamma, 2014), and more recent protocols such as A2A that standardise agent-to-agent task-oriented interactions, and MCP that standardise access to tools and contextual resources (Ehtesham et al., 2025). Alongside these approaches, method invocation remains an implementation mechanism based on predefined operations, which can also be extended to incorporate agent-oriented communication principles (Baldoni, Boella and van der Torre, 2007).</p>

<p>The widespread adoption of LLM-based agents in the past few years contributed to the development of modern communication protocols, such as A2A and MCP (Ehtesham et al., 2025). The merger of A2A, developed by Google, and Agent Communication Protocol (ACP), developed by IBM, in August 2025 (Blair and Segal, 2025), perhaps indicates how dynamic this field still is.</p>

<p>LLM-based agents offer greater flexibility in interpreting natural language and reasoning about unfamiliar requests, supported by their ability to use tools and data sources. However, their probabilistic nature means they can make mistakes and introduce possible inconsistencies in interpretations (Ehtesham et al., 2025).</p>

<p>Through my discussions, I have come to believe that modern agent communication can benefit from revisiting earlier literature and principles. Searle's (1969) speech act theory provides a conceptual foundation for communicative intentions, which remains relevant to how LLM-based agents communicate and act. ACL principles, such as explicit communication semantics, alongside shared ontologies (Labrou and Finin, 1997; Payne and Tamma, 2014), could reduce some of the ambiguity introduced by LLM-based agents. Lastly, incorporating predefined operations through method invocation could introduce greater predictability alongside the flexibility of LLM-based agents, building on earlier research into combining object-oriented and agent-oriented communication (Baldoni, Boella and van der Torre, 2007)</p>

<p>It is therefore interesting to see how this field will continue to evolve, especially given the rapid adoption of intelligent agent systems.</p>

<h2>References</h2>

<p>Baldoni, M., Boella, G. and van der Torre, L. (2007) ‘Bridging agent theory and object orientation: Agent-like communication among objects’, in R.H. Bordini et al. (eds.) Programming multi-agent systems. Lecture Notes in Computer Science, vol. 4411. Berlin, Heidelberg: Springer, pp. 149–164. Available at: <a href="https://doi.org/10.1007/978-3-540-71956-4_9" target="_blank" rel="noreferrer">https://doi.org/10.1007/978-3-540-71956-4_9</a></p>

<p>Blair, K. and Segal, T. (2025) ‘ACP joins forces with A2A’, LF AI & Data Community Blog, 29 August. Available at: <a href="https://lfaidata.foundation/communityblog/2025/08/29/acp-joins-forces-with-a2a-under-the-linux-foundations-lf-ai-data/" target="_blank" rel="noreferrer">https://lfaidata.foundation/communityblog/2025/08/29/acp-joins-forces-with-a2a-under-the-linux-foundations-lf-ai-data/</a> (Accessed: 28 November 2026).</p>

<p>Chopra, A.K. et al. (2013) ‘Research directions in agent communication’, ACM Transactions on Intelligent Systems and Technology, 4(2), article 20, pp. 1–23. Available at: <a href="https://doi.org/10.1145/2438653.2438655" target="_blank" rel="noreferrer">https://doi.org/10.1145/2438653.2438655</a></p>

<p>Ehtesham, A., Singh, A., Gupta, G.K. and Kumar, S. (2025) ‘A survey of agent interoperability protocols: Model Context Protocol (MCP), Agent Communication Protocol (ACP), Agent-to-Agent Protocol (A2A), and Agent Network Protocol (ANP)’, arXiv preprint, arXiv:2505.02279. doi:<a href="https://doi.org/10.48550/arXiv.2505.02279" target="_blank" rel="noreferrer">10.48550/arXiv.2505.02279</a></p>

<p>Halimi, N. (2026) ePortfolio assignment: Creating agent dialogues. Available at: <a href="artifact.html?artifact=creating-agent-dialogues">https://natinat.github.io/eportfolio/artifact.html?artifact=creating-agent-dialogues</a> (Accessed: 28 November 2026).</p>

<p>Labrou, Y. and Finin, T. (1997) ‘Semantics and conversations for an agent communication language’, in Proceedings of the Fifteenth International Joint Conference on Artificial Intelligence, pp. 584–590. Available at: <a href="https://ijcai.org/proceedings/1997/86" target="_blank" rel="noreferrer">https://ijcai.org/proceedings/1997/86</a> (Accessed: 20 November 2026).</p>

<p>Payne, T.R. and Tamma, V. (2014) ‘Negotiating over ontological correspondences with asymmetric and incomplete knowledge’, Proceedings of the 13th International Conference on Autonomous Agents and Multiagent Systems (AAMAS 2014). Paris, France, 5–9 May. Richland, SC: International Foundation for Autonomous Agents and Multiagent Systems, pp. 517–524. Available at: <a href="https://doi.org/10.65109/HFJU2681" target="_blank" rel="noreferrer">https://doi.org/10.65109/HFJU2681</a></p>

<p>Wooldridge, M. (2009) An introduction to multiagent systems. 2nd edn. John Wiley & Sons. (Accessed: 26 October 2026)</p>`
        }
      ]
    },
    {
      id: "2fa9f96e-aac3-48c8-8d8c-9a9b067f4062",
      slug: "practicing-with-r",
      sortOrder: 9,
      title: "Practicing with R",
      description:
        "A formative numerical analysis exercise using R to inspect, transform, and summarise a COVID-19 dataset from India.",
      tags: ["All", "Numerical analysis"],
      previewMediaType: "image",
      previewMediaUrl: "images/r-numerical-analysis.png",
      sections: [
        {
          id: "28bf53e3-37e4-437e-b0fa-f0eb477cf6d7",
          type: "code",
          title: "R formative practice",
          body: "",
          code: `#importing a library to allow reading the csv file
library(readr)
covid_data <- read.csv("Covid19 India (Jan 20 - Mar 20).csv")

#Unit 1 formative task:
str(covid_data) #structure of the data
dim(covid_data) #rows and columns
names(covid_data) #variable names
head(covid_data) #first few rows
summary(covid_data) #basic stats2

#Unit 2 formative task:
#1. Create a frequency table to count how many daily reports showed recoveries versus no recoveries during this period. Use the table() command.
names(covid_data) #First we need to figure out which variable refers to 'recoveries'
unique(covid_data$Cured) #Then see what values are under this variable
table(covid_data$Cured > 0) #counting the frequency of Cured > 0. '>0' creates a logical vector and then 'table' counts all catrgories in that vector.
#Results show 215 daily stats showed no recovery and 55 daily stats showed at least one recovery
#2. Calculate percentages to understand what proportion of daily state reports included recovery cases.
#3. Create a binary variable called has_recovery that indicates whether any recoveries (cured cases) were reported.
recovery_counts <- table(covid_data$Cured > 0) #creating a binary variable
recovery_counts / sum(recovery_counts) * 100 #Results are FALSE: 79.62963 TRUE: 20.37037

sapply(covid_data, class)
sum(sapply(covid_data, is.character))
covid_data$Date <- as.Date(covid_data$Date)
sum(sapply(covid_data, inherits, "Date"))
summary(covid_data)

#Unit 3
covid_data$has_deaths <- covid_data$Deaths > 0 #create a logical variable with TRUE for has deaths and FALSE for doesn't have deaths
table(covid_data$has_deaths) #returns the number of TRUE and FALSE values in the dataset
#returned: TRUE 245, FALSE 25

#Convert the has_deaths variable to a factor data type and assign labels to its TRUE and FALSE values
covid_data$has_deaths <-factor(
  covid_data$has_deaths,
  levels = c(FALSE, TRUE),
  labels = c("No Deaths", "Deaths Reported")
)

#Creating a variable called case_level1, that represents all confirmed cases, both Indian and national
covid_data$case_level1 <- covid_data$ConfirmedForeignNational + covid_data$ConfirmedIndianNational

#creating a categorical variable called 'case_level' bsed on the total confirmed cases, with the followign ranges:
#No cases = 0 cases, low cases = 1-5 cases, medium cases = 6-15 cases, high cases = 16+ cases
covid_data$case_level <- ifelse(
  covid_data$case_level1==0, "No cases",
    ifelse(
      covid_data$case_level1 <=5, "Low cases",
      ifelse(
        covid_data$case_level1 <=15, "Medium cases", "High cases"
      )
    )
  )
#an optional step is to organise the data using factor
covid_data$case_level <- factor(
  covid_data$case_level,
  levels = c("No cases", "Low cases", "Medium cases", "High cases")
)
#checking the work we did
table(covid_data$case_level)
#got in return
#No cases    Low cases Medium cases   High cases
#0          177           61           32

#Creating a frequency table for the state/union territory variable, to see which states had the most frequent reporting
#identifying the top 10 states with the highest number of daily reports in the dataset
#The first thing I do is check the states
table(covid_data$State.UnionTerritory) #I find out that there are some that are duplications, with different spelling

#So first I need to fix the misspellings
covid_data$State.UnionTerritory [covid_data$State.UnionTerritory == "Chattisgarh"] <- "Chhattisgarh"
covid_data$State.UnionTerritory [covid_data$State.UnionTerritory == "Pondicherry"] <- "Puducherry"
covid_data$State.UnionTerritory [covid_data$State.UnionTerritory == "Union Territory of Ladakh"] <- "Ladakh"
covid_data$State.UnionTerritory [covid_data$State.UnionTerritory == "Union Territory of Jammu and Kashmir"] <- "Jammu and Kashmir"
covid_data$State.UnionTerritory [covid_data$State.UnionTerritory == "Union Territory of Chandigarh"] <- "Chandigarh"

#Now we create a variable for the frequency table, and another for the sorted version of it
area_frequency <- table(covid_data$State.UnionTerritory)
sorted <- sort(area_frequency, decreasing = TRUE)
sorted`,
          url: ""
        }
      ]
    },
    {
      id: COVID_VISUALISATION_ARTIFACT_ID,
      slug: "visualising-covid-19-data-in-r",
      sortOrder: 10,
      title: "Visualising COVID-19 Data in R",
      description:
        "A formative numerical analysis task using R to clean, transform, visualise, and interpret a COVID-19 dataset from India. The work explores regional case totals, severity levels, recovery distributions, and case trends over time through four complementary charts.",
      tags: ["All", "Numerical analysis"],
      previewMediaType: "image",
      previewMediaUrl: "images/r-numerical-analysis.png",
      sections: [
        {
          id: "1aa64469-4c5a-4748-a021-810949c44570",
          type: "text",
          title: "Reflection on four data visualisations",
          body:
            "## Introduction\nThis formative assessment required the creation and interpretation of four different data visualisations using a COVID-19 dataset from India. The task involved producing a bar chart, pie chart, histogram, and line chart, while demonstrating the ability to manipulate data, create meaningful variables, and interpret graphical outputs. Through completing this exercise, I developed a deeper understanding of data preparation, data cleaning, variable transformation, and visualisation techniques in R. This report reflects on the analytical decisions I made, the challenges encountered, and the skills I developed throughout the process.\n\n## Reflection on Task 1: Bar Chart of COVID-19 Cases by Region\nThe first task required the creation of a bar chart showing the frequency of COVID-19 reports by state or union territory. To achieve this, I first combined the local and international confirmed case counts into a single variable representing total confirmed cases. During the exploratory phase, I identified a large number of unique regional entries, many of which appeared duplicated due to inconsistencies within the dataset. After addressing these duplicates, there were still too many categories to display effectively on a bar chart.\n\nTo improve readability, I created a shortened version of each region name using the first three letters of the state or union territory. This demonstrated the importance of adapting visualisations to the characteristics of the data rather than simply plotting variables directly. Although abbreviating the names improved the chart's appearance, I recognised that this approach may reduce clarity for some users. To compensate, I included the full region names within the legend. The completed chart successfully highlighted substantial differences between regions, with certain states exhibiting significantly higher case numbers than others.\n\nThis task strengthened my understanding of data cleaning and reinforced the importance of balancing detail with readability when designing visualisations.\n\n![Bar chart of COVID-19 cases by region](images/covid-19-by-region.png)\n\n## Reflection on Task 2: Pie Chart of Case Severity Levels\nThe second task required the creation of a pie chart illustrating the distribution of case severity levels based on confirmed cases. Rather than using raw numerical values, I created categorical severity groups to provide a clearer representation of the data. I defined four categories: \"No Cases\", \"Low Range\", \"Medium Range\", and \"High Range\", based on the total number of confirmed cases recorded in each observation.\n\nOne of the key learning outcomes from this task was understanding how continuous numerical data can be transformed into meaningful categorical variables. Creating the severity categories required careful consideration of threshold values and how these would affect the interpretation of results. After generating the categories, I summarised the frequencies within each group and used this new dataset to create the pie chart.\n\nAlthough pie charts can effectively show proportions, this task also highlighted some limitations of the visualisation type. Differences between categories can sometimes be difficult to compare accurately, particularly when proportions are similar in size. Nevertheless, the chart provided a useful overview of the distribution of case severity levels and reinforced my understanding of data aggregation and categorical analysis.\n\n![Pie chart of COVID-19 case severity levels](images/covid19-freq.png)\n\n## Reflection on Task 3: Histogram of Recovery Numbers\nThe third task involved creating a histogram to visualise the distribution of recovery numbers using the \"Cured\" variable. Compared with the previous tasks, the technical implementation was relatively straightforward. However, the interpretive aspect was particularly valuable. The histogram revealed a strongly right-skewed distribution, with the majority of observations reporting either zero or very low numbers of recoveries and only a small number reporting higher recovery counts.\n\nAnalysing the shape of the distribution enabled me to connect statistical patterns with real-world context. Given that the dataset was collected during the early stages of the COVID-19 pandemic in 2020, the low recovery numbers were consistent with expectations, as many patients had not yet completed their recovery process. This task reinforced the importance of interpreting visualisations within their broader contextual setting rather than relying solely on numerical outputs.\n\nFurthermore, I gained greater appreciation for histograms as a tool for understanding data distributions and identifying patterns such as skewness, concentration, and outliers.\n\n![Histogram of COVID-19 recovery numbers](images/cured-histogram.png)\n\n## Reflection on Task 4: Line Chart of Cases Over Time\nThe final task required the creation of a line chart illustrating the trend of confirmed cases over time. This task was the most challenging because it required additional data preparation before visualisation could occur. Initially, I examined the structure of the date variable and discovered that it had been stored as a character string rather than a date object. Consequently, I converted the variable into an appropriate date format before proceeding with the analysis.\n\nI then investigated the number of unique dates within the dataset and found that multiple observations existed for each date. This meant that plotting the raw data would produce an inaccurate representation of overall trends. To resolve this issue, I grouped the data by date and calculated the total confirmed cases for each day. This aggregation process produced a dataset suitable for time-series analysis.\n\nThe resulting line chart demonstrated a clear upward trend in COVID-19 cases, with case numbers remaining relatively low during the early period before increasing rapidly from March onwards. This visualisation effectively illustrated the exponential growth associated with the early stages of the pandemic. Through this task, I improved my understanding of date handling, data aggregation, and time-series visualisation techniques.\n\n![Line chart of COVID-19 cases over time](images/cases-by-date.png)"
        },
        {
          id: "2fa24c30-d69c-47f1-901d-c6fe4065642c",
          type: "code",
          title: "R code for the four visualisations",
          code: `#Data Acticity 4
#Using the COVID-19 India Dataset (January 2020 - March 2020), perform the following simple plotting activities to learn basic data visualization techniques

#Tasks:
#Create a bar chart showing the frequency of COVID-19 reports by state/union territory
#Using variables ConfirmedIndianNational and ConfirmedForeignNational, create a pie chart showing the distribution of case severity levels based on total confirmed cases.
#Create a histogram showing the distribution of recovery numbers
#Create a line chart showing the trend of total cases over time

#Importing libraries
library(ggplot2)
install.packages("ggplot2")
library(readr)
library(dplyr) #allow using %>% to call data into visualisation

#Importing data
covid_data <- read.csv("Covid19 India (Jan 20 - Mar 20).csv")

View(covid_data)
length(unique(covid_data$State.UnionTerritory))

#First create a new column that joins the two 'confimed cases' columns
covid_data$all_confirmed <- covid_data$ConfirmedIndianNational + covid_data$ConfirmedForeignNational

View(covid_data$all_confirmed)

#Creating plot that shows confirmed cases by region
#Since there are 27 countries, some of which duplicated, I'll first organise the data. This drops the number to 23
covid_data$State.UnionTerritory[covid_data$State.UnionTerritory == "Union Territory of Jammu and Kashmir"] <- "Jammu and Kashmir"
covid_data$State.UnionTerritory[covid_data$State.UnionTerritory == "Union Territory of Ladakh"] <- "Ladakh"
covid_data$State.UnionTerritory[covid_data$State.UnionTerritory == "Union Territory of Chandigarh"] <- "Chandigarh"
covid_data$State.UnionTerritory[covid_data$State.UnionTerritory == "Union Territory of Chandigarh"] <- "Chandigarh"
covid_data$State.UnionTerritory[covid_data$State.UnionTerritory == "Chattisgarh"] <- "Chhattisgarh"

#First attempt still generated an unreadable chart,
#so I'll replace region names with 3 letters and create a legend to help with reading
covid_data$state_short <- substr(
  covid_data$State.UnionTerritory, 1,3)


covid_data %>%
  ggplot(aes(x = state_short,
             y = all_confirmed,
             fill = State.UnionTerritory))+
           geom_col(position = "dodge")+
  labs(fill = "Regions:")+
  labs(x = "Regions",
       y ="Covid-19 cases",
       title="Number of Covid-19 cases by region in India during 2020")+
  theme_bw()+
    theme(plot.title = element_text(size = 14, face = "bold", hjust = 0.5))

#Pie chart for severity level of all cases
#We can determine severity by ranages of number of cases in the different regions - e.g. 0 = no cases
covid_data$case_level <- ifelse(
  covid_data$all_confirmed == 0, "No cases",
  ifelse(
    covid_data$all_confirmed <= 5, "Low range",
    ifelse(
      covid_data$all_confirmed <=15, "Medium range", "High Range"
    )
  )
)

#To show the data in a pie chart, I need to store the case level data in a table
severity_counts <- as.data.frame(table(covid_data$case_level))
severity_counts

severity_counts %>%
  ggplot(aes(x = "", y = Freq, fill = Var1))+
  geom_col()+
  coord_polar(theta = "y")+
  labs(title="Distribution of severity level by the number of confirmed Covid-19 cases",
       fill= "Severity level")+
  theme_void() #this ensures the y values don't show on the chart

#Creating a histogram showing the distribution of recovery numbers
covid_data %>%
  ggplot(aes(x=Cured))+
  geom_histogram(binwidth = 1)+
theme_classic()

#Creating a line graph with the number of cases over time
typeof(covid_data$Date) #check type
head(covid_data$Date) #check format
#Convert to Date type
covid_data$Date <- as.Date(
  covid_data$Date, format ="%d-%m-%Y"
)
class(covid_data$Date) #checking it's a date class

#Checking the number of unique dates
length(unique(covid_data$Date))

#Creating a new table, grouping covid cases by date
by_date <- covid_data %>%
  group_by(Date) %>%
  summarise(
    cases_by_date = sum(all_confirmed)
  )

#Plotting table
by_date %>%
  ggplot(aes(x=Date, y=cases_by_date))+
    geom_line()+
  theme_bw()`,
          url: ""
        }
      ]
    },
    {
      id: HEALTH_STATISTICS_ARTIFACT_ID,
      slug: "descriptive-and-inferential-statistics-health-data",
      sortOrder: 11,
      title: "Descriptive and Inferential Statistics - Health Data",
      description:
        "A numerical analysis exercise using R to explore descriptive statistics and hypothesis testing on a health dataset, including age summaries, diabetic status comparisons, and blood pressure analysis across occupational groups.",
      tags: ["All", "Numerical analysis", "Statistics", "R"],
      previewMediaType: "image",
      previewMediaUrl: "images/r-numerical-analysis.png",
      sections: [
        {
          id: "f027eb01-1c28-4ee1-83b9-f0b1dcc480de",
          type: "html",
          title: "",
          body: `<h2>Task</h2>

<p>
  Using the 
  <a href="https://www.my-course.co.uk/pluginfile.php/1551922/mod_page/content/8/Health%20Data.sav" alt="Health_Data">
    Health Data
  </a>, please perform the following functions in R:
</p>

<ul>
  <li>Find out the mean, median and mode of the <strong>age</strong> variable.</li>
  <li>Find out whether median diastolic blood pressure is the same among diabetic and non-diabetic participants.</li>
  <li>Find out whether systolic BP is different across occupational groups.</li>
</ul>

<h2>Reflection</h2>

<h3>Descriptive Statistics</h3>

<p>
  In the first exercise, I was tasked with performing a descriptive analysis of the variable Age by identifying its mean, median, and mode.
</p>

<p>
  To obtain the mean and median, I used the <code>summary()</code> function, which provides several descriptive statistics, including the mean and median values.
</p>

<p>
  R does not provide a built-in function for calculating the statistical mode. Therefore, I created a custom function that generated a frequency table of age values, sorted the frequencies in descending order, and returned the age value with the highest frequency. This value represents the mode of the distribution.
</p>

<p><em>[See code in the code section]</em></p>

<h3>Inferential Statistics</h3>

<h4>Task 1: Comparing DBP between Diabetic and Non-Diabetic Participants</h4>

<p>
  The first inferential task was to determine whether the median diastolic blood pressure (DBP) differs between diabetic and non-diabetic participants.
</p>

<p>The hypotheses were:</p>

<p>
  H<sub>0</sub>: Location shift between groups = 0<br>
  H<sub>a</sub>: Location shift between groups &ne; 0
</p>

<p>
  DBP is a continuous numerical variable, while diabetes status is a binary categorical variable. Before selecting an appropriate statistical test, I assessed the normality of the DBP distribution using the Shapiro-Wilk test (Bader &amp; Leuzinger, 2024).
</p>

<p>
  The test returned a p-value of 0.0002204, which is less than the significance level of 0.05. Therefore, the null hypothesis of normality was rejected, indicating that the DBP data are not normally distributed.
</p>

<p>
  Although an independent-samples t-test could still be considered due to the relatively large sample size and the robustness provided by the Central Limit Theorem (CLT), I chose to use the Wilcoxon rank-sum test as a non-parametric alternative for practice purposes (Bader &amp; Leuzinger, 2024).
</p>

<p>
  The Wilcoxon test returned a p-value greater than 0.05. Therefore, I failed to reject the null hypothesis and concluded that there is insufficient evidence to suggest a difference in the central location, commonly interpreted as the median, of DBP between diabetic and non-diabetic participants.
</p>

<h4>Task 2: Comparing SBP across Occupational Groups</h4>

<p>
  The second inferential task was to determine whether systolic blood pressure (SBP) differs across occupational groups.
</p>

<p>The hypotheses were:</p>

<p>
  H<sub>0</sub>: SBP and occupational variables are independent, or 
  &mu;<sub>1</sub> = &mu;<sub>2</sub> = &mu;<sub>3</sub> = &hellip;<br>
  H<sub>a</sub>: At least one occupational group has a different mean SBP.
</p>

<p>
  SBP is a continuous numerical variable, while occupation is a categorical variable consisting of four groups.
</p>

<p>
  As before, I first assessed normality using the Shapiro-Wilk test. The test returned a p-value of 3.345e-06, indicating that the SBP data are not normally distributed. Despite this result, the sample size was relatively large, and ANOVA is generally considered robust to moderate violations of normality under the Central Limit Theorem (Vrbin, 2022). Therefore, I decided to perform both a parametric and a non-parametric analysis:
</p>

<ul>
  <li>One-way ANOVA (parametric)</li>
  <li>Kruskal-Wallis test (non-parametric)</li>
</ul>

<p>
  Before running these tests, I examined the occupation variable and found that it had been imported from SPSS as a haven-labelled variable rather than a factor. Since both ANOVA and Kruskal-Wallis require a categorical grouping variable, I imported the haven package and converted the occupation variable to a factor.
</p>

<p>
  After performing the analyses, both the ANOVA and Kruskal-Wallis tests produced very similar results, with p-values of approximately 0.873 and 0.855, respectively. Since both p-values exceeded the significance level of 0.05, I failed to reject the null hypothesis.
</p>

<p>
  Therefore, I concluded that there is insufficient evidence to suggest that mean SBP differs across occupational groups.
</p>

<p>
  In conclusion, this exercise demonstrated how R can be used to efficiently perform both descriptive and inferential statistical analyses, enabling rapid exploration of data and evidence-based conclusions. The descriptive analysis provided a straightforward summary of the Age variable, while the inferential analyses illustrated a structured approach to hypothesis testing. As highlighted by Bader and Leuzinger (2024), the appropriate sequence for inferential statistics is to first define the research question, formulate the null and alternative hypotheses, identify the variable types and their distributions, and then select the most suitable statistical test. The exercise also reinforced the importance of correctly identifying variable types, as categorical variables imported from SPSS required conversion before analysis could be performed correctly. Finally, the comparison of parametric and non-parametric methods on non-normally distributed data produced consistent conclusions, supporting the robustness of parametric tests in larger samples as described by the Central Limit Theorem. Overall, the exercise provided valuable practical experience in selecting, applying, and interpreting statistical methods using R.
</p>`
        },
        {
          id: "f6f4dbff-5730-456a-ae6b-3c697df58b67",
          type: "code",
          title: "R code for descriptive and inferential statistics",
          code: `#Scale parameters - find mean, median and mode of 'age'
#1. This gives median and mean
summary(health_data$age)

#Output:
#Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
#6.00   21.00   27.00   26.51   32.00   45.00 

#2. R doesn't have a built in function for mode, but we can create our own function for it:
as.numeric(
  names(
    sort(-table(health_data$age), decreasing = TRUE)
    )[1]
  )
#Output: 10

#Find out if the median of dbp is the ssame among diabetic and non-diabetic participants
#To decide if we need a parametric or nonparametric test, we first run the shapiro test on the numerical variable - dbp
shapiro.test(health_data$dbp)

#Output:
#Shapiro-Wilk normality test
#data:  health_data$sbp
#W = 0.95474, p-value = 3.345e-06
#So we learn that the data isn't normally distributed, given p-value is much smaller than 0.05

#Given that, we continue with a nonparametric test:
wilcox.test(dbp ~ diabetes, data = health_data)
#Output: 
#Wilcoxon rank sum test with continuity correction
#data:  dbp by diabetes
#W = 3804.5, p-value = 0.7999
#alternative hypothesis: true location shift is not equal to 0
#Interpretation: We fail to reject the null hypothesis; 
#there is insufficient evidence that DBP differs in location/median between diabetic and non-diabetic participants.

#------------------------#
#If we would want to compare means between 2 groups of continuous numerical data, we could use the t-test
t.test(dbp ~ diabetes, data = health_data)
#Output:
#Welch Two Sample t-test
# data:  dbp by diabetes
#t = -0.16649, df = 82.075, p-value = 0.8682
#alternative hypothesis: true difference in means between group 1 and group 2 is not equal to 0
#95 percent confidence interval:
#  -3.845226  3.251287
#sample estimates:
#  mean in group 1 mean in group 2 
#82.53333        82.83030 
#Which means we failed to find evidence that the dbp mean differ between groups

#----------------------------------#
#Moving to the next task, we need to find out whether sbp differ across occupational groups
#Looking at the data we learn that sbp is a continuous numerical variable and Occupation is a categorical variable


#To help determine which type of test we need, we start with a normality test
shapiro.test(health_data$sbp)

#The Shapiro test showed sbp isn't normally distributed
#For comparison purposes, we'll run both parametric nonparametric tests

#Investigating the categorical variable - Occupation - to dermine which tests to run
class(health_data$occupation)
unique(health_data$occupation)

#Output: "haven_labelled" "vctrs_vctr"     "double" and 4 groups, which means we expect df value = 3
#Given we have more than 2 groups, and we're comparing them to a continuous numerical variable,
#we'll use the ANOVA (parametric) and Kruskal (nonparametric) tests
#We first ensure the categorical variable matches the expected class of these tests

library(haven)
health_data$occupation <- as.factor(health_data$occupation)

#Next, we run the ANOVA test
res <- aov(sbp ~ occupation, data = health_data)
summary(res)

#Output:
#            Df    Sum Sq.  Mean Sq  F value  Pr(>F)
#occupation  3     285      94.9     0.233    0.873
#Residuals   206   83800    406.8    
#Since the p-value is 0.617, which is greater than 0.05, we fail to reject the null hypothesis. 
#There is insufficient evidence that mean SBP differs across occupation groups.


#Next, we run the Kruskal test
kruskal.test(sbp ~ occupation, data = health_data)

#Output:
#Kruskal-Wallis rank sum test
#data:  sbp by occupation
#Kruskal-Wallis chi-squared = 0.77906, df = 3, p-value = 0.8545
#The p-value of the Kruskal test is very similar to the ANOVA one, supporting the same earlier conclusion`,
          url: ""
        },
        {
          id: "4df3806e-eb70-4bec-8957-2acfd657a493",
          type: "link",
          title: "Code file",
          body: "units-7-8-activities.R",
          url: "assets/units-7-8-activities.R"
        }
      ]
    },
    {
      id: TRAINING_VENDOR_ARTIFACT_ID,
      slug: "r-for-inferential-statistics-training-vendors-comparison",
      sortOrder: 12,
      title: "R for Inferential Statistics - Training Vendors Comparison",
      description:
        "An exercise aimed to practice inferential statistics using RStudio.",
      tags: ["All", "Numerical analysis", "Statistics", "R"],
      previewMediaType: "image",
      previewMediaUrl: "images/r-numerical-analysis.png",
      sections: [
        {
          id: "87a7071a-1492-4cb9-8f1a-5f23852bf533",
          type: "html",
          title: "",
          body: `<h2>Task</h2>

<p>
  An HR organisation wishes to introduce a new set of training programs to increase the work efficiency of their employees. To do this, the organisation hires 3 vendors such that each vendor will train a group of employees with a one-week program. It is assumed that the employees across the three groups have same work efficiencies before the start of the program. The following table summarises the scores obtained post the one-week training. Each group has 8 employees.
</p>

<p>
  Now, find out the mean efficiency of each vendor and determine which vendor shows a higher significance of improvement in employee efficiency statistically at the 95% level.
</p>

<table>
  <thead>
    <tr>
      <th>Group 1 scores (Vendor 1)</th>
      <th>Group 2 scores (Vendor 2)</th>
      <th>Group 3 scores (Vendor 3)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>45</td><td>61</td><td>35</td></tr>
    <tr><td>29</td><td>53</td><td>21</td></tr>
    <tr><td>56</td><td>41</td><td>33</td></tr>
    <tr><td>52</td><td>58</td><td>27</td></tr>
    <tr><td>45</td><td>53</td><td>22</td></tr>
    <tr><td>45</td><td>47</td><td>26</td></tr>
    <tr><td>41</td><td>44</td><td>30</td></tr>
  </tbody>
</table>

<p>
  Adapted from: Rakshir, S. (2019). <em>R for Beginners</em>. India: McGraw Hill.
</p>

<h2>Reflection</h2>

<p>
  In this exercise, I was tasked with supporting an HR decision regarding the selection of a training vendor. Three vendors were evaluated based on the efficiency scores achieved by participants following training. The objective was to determine whether there were statistically significant differences in mean efficiency between the vendors and, if so, identify which vendor performed best. The hypotheses were:
</p>

<p>
  H<sub>0</sub>: &mu;<sub>1</sub> = &mu;<sub>2</sub> = &mu;<sub>3</sub><br>
  H<sub>1</sub>: At least one vendor has a different mean efficiency.
</p>

<p>
  The analysis was conducted at a 95% confidence level (&alpha; = 0.05).
</p>

<p>
  After importing the data into R, I observed that the efficiency scores appeared approximately normally distributed. Because the response variable, efficiency, was continuous and the comparison involved three independent groups, a one-way ANOVA was selected as the appropriate statistical test. A Tukey HSD post-hoc test was planned as a follow-up analysis in the event that the ANOVA indicated significant differences between the vendor means.
</p>

<p>
  The data were initially arranged in a wide format, with each vendor represented by a separate column. Since ANOVA in R requires a single numerical response variable and a categorical grouping variable, the data were converted into a long format consisting of two columns: efficiency and vendor. This structure allowed the ANOVA model to be specified correctly.
</p>

<p>
  The ANOVA test returned a p-value of 2.98e-05, which is substantially smaller than the significance level of 0.05. Therefore, the null hypothesis was rejected, providing strong evidence that at least one vendor's mean efficiency differs from the others. As a result, a Tukey HSD post-hoc test was conducted to identify which specific vendor comparisons were statistically significant.
</p>

<p>
  The output received via the <code>TukeyHSD()</code> function in R was:
</p>

<table>
  <thead>
    <tr>
      <th>Comparison</th>
      <th>diff</th>
      <th>lwr</th>
      <th>upr</th>
      <th>p adj</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Vendor2 - Vendor1</td>
      <td>6.29</td>
      <td>-3.52</td>
      <td>16.10</td>
      <td>0.257</td>
    </tr>
    <tr>
      <td>Vendor3 - Vendor1</td>
      <td>-17.00</td>
      <td>-26.81</td>
      <td>-7.19</td>
      <td>0.000913</td>
    </tr>
    <tr>
      <td>Vendor3 - Vendor2</td>
      <td>-23.29</td>
      <td>-33.10</td>
      <td>-13.48</td>
      <td>0.000029</td>
    </tr>
  </tbody>
</table>

<p>
  To help interpret this table, I used R to get the approximate mean of each vendor:
</p>

<table>
  <thead>
    <tr>
      <th>Vendor</th>
      <th>Efficiency</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Vendor1</td><td>44.71429</td></tr>
    <tr><td>Vendor2</td><td>51.00000</td></tr>
    <tr><td>Vendor3</td><td>27.71429</td></tr>
  </tbody>
</table>

<h3>Analysis</h3>

<p>
  The above results show that Vendor 2 has the highest mean. However, when compared to Vendor 1 in the post-hoc test, we see a difference of 6.29 and lower and upper bounds of (-3.52, 16.10), having 0 within that range. Because the confidence interval includes 0, a true difference of zero is a plausible value. Given the p-value of 0.257 and the fact that the confidence interval includes 0, there is insufficient evidence to conclude that the difference between Vendor 2 and Vendor 1 is statistically significant.
</p>

<p>
  Moving to the next row, we see that Vendor 3's mean efficiency is 17 units lower than Vendor 1's mean efficiency, with the lower and upper bounds between (-26.81, -7.19). Given the adjusted p-value of 0.000913 and the fact that the confidence interval does not include 0, there is sufficient evidence to conclude that Vendor 3's mean efficiency is significantly lower than Vendor 1's.
</p>

<p>
  Lastly, when comparing Vendor 3 and Vendor 2, we see Vendor 3 is lower by 23.29, with a lower and upper range of (-33.10, -13.48). Given the adjusted p-value of 0.000029 and the fact that the confidence interval does not include 0, there is sufficient evidence to conclude that Vendor 3's mean efficiency is significantly lower than Vendor 2's.
</p>

<p>
  In conclusion, Vendor 1 and Vendor 2 have the highest mean efficiency scores, and there is insufficient statistical evidence to conclude that their mean efficiencies differ significantly. In contrast, Vendor 3 has a significantly lower mean efficiency than both Vendor 1 and Vendor 2. Therefore, while Vendor 2 achieved the highest observed mean efficiency, it cannot be considered statistically superior to Vendor 1 based on the available data.
</p>`
        },
        {
          id: "09c3b39d-3f42-4a9a-94b5-130b0c0f1db4",
          type: "code",
          title: "R code for training vendor comparison",
          code: `#Scenario-Based Excercise - 95% Confidence Interval
#Finding the mean efficiency of each training vendor to 
#determine which of them shows the heiger signifivance of imporvement in employee efficiency statistically
#at a 95% level.

#First we uploaded the data. Since it's small, we'll do it directly here
df <- data.frame(
  Vendor1 = c(45,29,56,52,45,45,41),
  Vendor2 = c(61,53,41,58,53,47,44),
  Vendor3 = c(35,21,33,27,22,26,30)
)

View(df)

#I can see the data is normally distributed and a quick Shapiro test on one of these groups confirmed it.
#Given that, and given there are 3 groups, we'll use the ANOVA test to prove there is a difference of mean between groups
#We'll then use a post-hoc test to find which is the best performing with a 95% condfidence

#Since ANOVA expect a long format, with one column with values and another with the categorical data, 
efficiency <-c(df$Vendor1, df$Vendor2, df$Vendor3)
vendor <-factor(rep(
  c("Vendor1", "Vendor2", "Vendor3"),
  each = 7
))
long_df <- data.frame(efficiency, vendor)
View(long_df)

#Now we can run the ANOVA test
res <-aov(efficiency ~ vendor, data = long_df)
summary(res)

#Output:
#             Df Sum Sq   Mean Sq   F value   Pr(>F)    
#vendor       2  2031.7   1015.9    19.64     2.98e-05 ***
#Residuals   18  930.9    51.7                     
#---
#  Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1
#A p-value of 2.98e-05 wutg *** shows that we can reject the null hypothesis with a 99% confidence level

#Next we run the post-hoc test
TukeyHSD(res)

#Getting the approximate means of each vendor
aggregate(efficiency ~vendor, data = long_df, mean)`,
          url: ""
        }
      ]
    },
    {
      id: SALES_STATISTICS_ARTIFACT_ID,
      slug: "inferential-statistics-sales-dataset",
      sortOrder: 13,
      title: "Inferential Statistics - Sales Dataset",
      description:
        "An inferential statistics artifact using a sales forecasting dataset to compare paired category spending and independent customer segment sales with t-tests in R.",
      tags: ["All", "Numerical analysis", "Statistics", "R"],
      previewMediaType: "image",
      previewMediaUrl: "images/r-numerical-analysis.png",
      sections: [
        {
          id: "eb63e9fe-daf8-4b75-bded-6efc98d81313",
          type: "html",
          title: "",
          body: `<h2>Task</h2>

<p>
  Using this sales forecasting dataset, perform the following activities:
</p>

<ul>
  <li>
    Conduct a Paired t-test for customers who purchased from both Technology and Furniture categories to assess if there is a significant difference in their average spending between these two categories.
  </li>
  <li>
    Conduct an independent t-test to assess if there is a significant difference in mean sales between Consumer and Corporate customer segments in the Superstore dataset.
  </li>
</ul>

<h2>Reflection</h2>

<h3>Paired T-Test</h3>

<p>
  Working with the sales forecasting dataset, the first task required assessing whether customers who purchased from both categories spent different amounts on average in the Technology and Furniture categories.
</p>

<p>
  The hypotheses are therefore:
</p>

<p>
  H<sub>0</sub>: &mu;<sub>1</sub> - &mu;<sub>2</sub> = 0<br>
  H<sub>a</sub>: &mu;<sub>1</sub> - &mu;<sub>2</sub> &ne; 0
</p>

<p>
  To test these hypotheses, I first needed to create a new table from the original dataset, which included three columns: customer ID, technology spend, and furniture spend, with the total sales amount for each customer in each category. To ensure that only customers who purchased products in both categories were included in the analysis, I used the <code>na.omit()</code> function to remove rows containing missing values in either spending column.
</p>

<p>
  Once I had the right data structure, I ran the paired t-test and received the following output:
</p>

<pre style="font-family: 'Courier New', Courier, monospace;">
Paired t-test

data: overlapping$Furniture and overlapping$Technology
t = -1.5705, df = 614, p-value = 0.1168
alternative hypothesis: true mean difference is not equal to 0
95 percent confidence interval:
 -306.62345   34.12048

sample estimates:
mean difference
      -136.2515
</pre>

<h4>Conclusions</h4>

<p>
  The upper and lower bounds at a 95% confidence level are (-306.623, 34.12), having 0 within that range. Given that, a true difference of 0 is a plausible value. Together with the fact that the p-value of 0.1168 is greater than 0.05, we fail to reject the null hypothesis that the mean difference in spending between the two categories is zero. Although the sample mean difference suggests that customers spent approximately $136 less on Furniture than on Technology, the difference was not statistically significant.
</p>

<h3>Independent T-Test</h3>

<p>
  The next task was to conduct an independent t-test between a Consumer and a Corporate customer segment and compare their mean spending.
</p>

<p>
  The hypotheses are therefore:
</p>

<p>
  H<sub>0</sub>: &mu;<sub>1</sub> = &mu;<sub>2</sub><br>
  H<sub>a</sub>: &mu;<sub>1</sub> &ne; &mu;<sub>2</sub>
</p>

<p>
  To conduct this test, since the original dataset contains three categories under <code>Segment</code>, I first needed to create a new table that included only the two specified segments. After that, I was able to run the independent t-test and received this output:
</p>

<pre style="font-family: 'Courier New', Courier, monospace;">
Welch Two Sample t-test

data: Sales by Segment
t = -0.58662, df = 6069.3, p-value = 0.5575

alternative hypothesis:
true difference in means between group Consumer and group Corporate
is not equal to 0

95 percent confidence interval:
 -35.10304  18.93315

sample estimates:
 mean in group Consumer   mean in group Corporate
               225.0658                 233.1507
</pre>

<h4>Conclusions</h4>

<p>
  From the output we learn that the lower and upper bounds are (-35.1, 18.9), with 0 contained within the confidence interval. This indicates that a difference of 0 between means is a plausible value. Together with a p-value of 0.5575, which is higher than 0.05, we fail to reject the null hypothesis. We therefore conclude that there is insufficient evidence to suggest a statistically significant difference in mean spending between Consumer and Corporate customer segments.
</p>

<p>
  To summarise, both analyses produced non-significant results, indicating that the observed differences in average spending could plausibly be explained by sampling variation. This exercise reinforced the importance of selecting the appropriate statistical test based on the study design, the relationship between observations, and the structure of the underlying data.
</p>`
        },
        {
          id: "f9f35442-8d28-4714-b378-cb97e5535fda",
          type: "code",
          title: "R code for sales dataset t-tests",
          code: `library(readr) #To import csv
library(dplyr) #To use the pipe operator

read_csv("train.csv")
df <- data.frame(read_csv("train.csv"))
head(df)

#I have created a minimised version of the datset with Furniture and Technology under the category column, 
#I then group the Category data by Customer ID and summarise by the sum of Sales
filtered_sales <- df %>%
  filter(Category %in% c("Furniture", "Technology")) %>%
  group_by(Customer.ID, Category) %>%
  summarise(Sales= sum(Sales), .groups = "drop")
         
#We use the tidyr library and pivote_wider to organise the data in a table with 3 columns
library(tidyr)

overlapping <- filtered_sales %>%
  pivot_wider(
    names_from = Category,
    values_from = Sales
  )

#To make sure we only take customers with products purchased in both categories, we run this
overlapping <- na.omit(overlapping)

#Now we can run the paired t-test
t.test(
  overlapping$Furniture,
  overlapping$Technology,
  paired=TRUE
)


t.test(Sales ~ Category, data = filtered_sales)

#Next we need to compare the mean of spend beteeen two customer segments - customer, corporate
unique(df$Segment) #checking if we need to filter the data
#Filtering the data
filtered_segment <- df %>%
  filter(Segment %in% c("Corporate", "Consumer")) %>%
  select(Segment, Sales)

head(filtered_segment) #validating the data was built correctly

#Running the t-test
t.test(Sales ~ Segment, data = filtered_segment)`,
          url: ""
        }
      ]
    },
    {
      id: NOTTINGHAMSHIRE_VISUALISATION_ARTIFACT_ID,
      slug: "data-visualisation-with-r-nottinghamshire-research",
      sortOrder: 14,
      title: "Data Visualisation with R - Nottinghamshire Research",
      description:
        "A reflective post summary for a formative discussion on the topic of data visualisation using RStudio",
      tags: ["All", "Numerical analysis", "Data visualisation", "R"],
      previewMediaType: "image",
      previewMediaUrl: "images/more-care.png",
      sections: [
        {
          id: "090fb7dc-918c-4bda-ad24-fd84e06d6297",
          type: "html",
          title: "",
          body: `<h2>Reflection</h2>

<p>
  In my initial post, I agreed with the editor’s argument that Table II (Brown, 1994) was too dense and approached improving readability through a process of filtering, grouping, and visualisation. My focus was on helping readers identify the main patterns in the data more easily. Feedback from my peers led me to reconsider several assumptions about simplification and visualisation.
</p>

<p>
  First, several comments highlighted a lack of transparency in my explanation of the simplification methods used. For example, I used the term ‘merged’ when I actually meant that a representative statement was selected where similar response distributions existed across related items. This discussion reinforced the importance of being explicit about what has been represented, excluded, or consolidated, as well as the rationale behind those decisions. Simplification is not only a design choice but also an analytical decision that can affect interpretation.
</p>

<p>
  Second, a discussion on the use of diverging stacked bar charts versus conventional bar and stacked bar charts led me to reflect on how audience characteristics influence visualisation choices. While I agreed that diverging stacked bar charts provide a more rigorous representation of Likert-scale responses (Heiberger and Robbins, 2014), I argued that their structure may be less intuitive for some audiences. This aligns with Franconeri et al. (2021), who emphasise that effective visual communication depends on matching the presentation to the audience and their goals. I therefore argue that there is not necessarily a universally “best” chart type. Suitability depends on both audience and purpose.
</p>

<p>
  Lastly, feedback on my visualisations prompted me to consider how prioritisation within charts and tables can influence interpretation, shape the narrative, and potentially introduce bias. Alternative categorisations used in peers’ posts, as well as those proposed in feedback, further demonstrated how analytical choices influence which insights become visible.
</p>

<p>
  Overall, the discussion shifted my perspective from viewing visualisation primarily as a tool for simplification to seeing it as a series of analytical decisions that must balance clarity, accuracy, accessibility, and the risk of bias.
</p>

<h2>References</h2>

<p>
  Brown, D.J. (1994) Opinions of general practitioners in Nottinghamshire about provision of intrapartum care. <em>BMJ</em>, 309(6957), pp. 777–779. <a href="https://doi.org/10.1136/bmj.309.6957.777">https://doi.org/10.1136/bmj.309.6957.777</a>
</p>

<p>
  Franconeri, S.L. et al. (2021) The science of visual data communication: What works. <em>Psychological Science in the Public Interest</em>, 22(3), pp. 110–161. <a href="https://doi.org/10.1177/15291006211051956">https://doi.org/10.1177/15291006211051956</a>
</p>

<p>
  Heiberger, R.M. and Robbins, N.B. (2014) Design of diverging stacked bar charts for Likert scales and other applications. <em>Journal of Statistical Software</em>, 57(5), pp. 1–32. <a href="https://doi.org/10.18637/jss.v057.i05">https://doi.org/10.18637/jss.v057.i05</a>
</p>

<h2>Bibliography</h2>

<p>
  Bader, M. and Leuzinger, S. (2025) <em>R-ticulate: A Beginner’s Guide to Data Analysis for Natural Scientists</em>. 1st edn. Hoboken: Wiley.
</p>

<p>
  Balan, S. (2024) ‘A systematic review of data visualization’, <em>Journal of Strategic Innovation and Sustainability</em>, 19(3). doi: 10.33423/jsis.v19i3.7375.
</p>

<p>
  ChatGPT (2026) Used as tutor and a soundboard for processing study and discussing the forum assignment. Available at: <a href="https://chatgpt.com/share/6a197f48-7490-83eb-b122-f9ba5b922e50">https://chatgpt.com/share/6a197f48-7490-83eb-b122-f9ba5b922e50</a> (Accessed: 25 May 2026).
</p>

<p>
  R Programming 101 (2021) ggplot for plots and graphs. An introduction to data visualization using R programming. YouTube video, added by R Programming 101 [Online]. Available at: <a href="https://www.youtube.com/watch?v=HPJn1CMvtmI">https://www.youtube.com/watch?v=HPJn1CMvtmI</a> (Accessed: 25 May 2026).
</p>`
        },
        {
          id: "0d35782a-f203-44f2-b844-0f7a4f935fc5",
          type: "code",
          title: "R code for Nottinghamshire visualisations",
          code: `read.csv("Table2-Nottinghamshire1.csv")

mydata <- read.csv("Table2- Nottinghamshire.csv")

install.packages("ggplot2") #installing the package before starting to work
library(ggplot2) #load into current session
install.packages("tidyr")
library(tidyr)
library(dplyr) #allow using %<% to call data into visualisation
library(readr) #Adding so that I can convert the Percent values to numeric values


#Before plotting, I'll rearrange the data to make visualisation easier
notts <- read.csv("Table2-Nottinghamshire1.csv")
notts_long <- pivot_longer(
  notts,
  cols = c("Agree.rate", "Disagre.rate", "No.opinion.rate"),
  names_to = "Response",
  values_to = "Percent"
)

#Ensuring percent is considered a numeric value
notts_long$Percent <- readr::parse_number(notts_long$Percent)

#Starting with visualisation
#GP Views on Women’s Demand for Childbirth Choice
notts_choice <- dplyr::filter(
  notts_long,
  Statement.1 %in% c("Choice of birthplace",
                     "Home birth rights"))

#Controling the order of responses shown in the bars and legend
notts_choice$Response <-factor(
  notts_choice$Response, levels = c(
    "No.opinion.rate", "Disagre.rate", "Agree.rate")
  )
notts_choice %>%
  ggplot(aes(x = Statement.1, 
             y = Percent,
             fill = Response))+
  geom_col(position = "dodge")+
  labs(fill = "Responses:")+
   labs(x="", y = "Percentage of responses", title="GP Views on Women’s Choice in Maternity Care",
        subtitle="Statement: I believe women have a choice on these matters:")+
   scale_fill_manual(values = c("Agree.rate" = "#75E6DA", 
                                "Disagre.rate" = "#87B0E2", 
                                "No.opinion.rate" = "#D1E2F4"),
                     labels = c("Agree.rate"="Agree", "Disagre.rate"="Disagree", "No.opinion.rate"="No opinion"))+
   scale_x_discrete(labels = c("Choice of birthplace" = "Birthplace", "Home birth rights"="Home birth"))+
   theme_bw()+
     theme(
       axis.title.x = element_text(
         size = 12,
         face = "bold",
         margin = margin(t=10)
       ),
       plot.title = element_text(
         size = 14, face = "bold", hjust = 0.5
       ),
       plot.subtitle = element_text(
         size = 12, hjust = 0.5
       )
     )
 
 #Reasons GPs Hesitate to Commit to Intrapartum Care
 notts_barriers <- dplyr::filter(
   notts_long,
   Statement.1 %in% c("Lack of confidence",
                      "Fear of litigation",
                      "Personal life disruption",
                      "Current workload")
 )
 
 #Controling the order of responses shown in the bars and legend
 notts_barriers$Response <-factor(
   notts_barriers$Response, levels = c(
     "No.opinion.rate", "Disagre.rate", "Agree.rate")
 )
 
 notts_barriers %>%
   ggplot(aes(x = Statement.1,
              y = Percent,
              fill = Response,
              group = Response))+
   geom_col(position = position_dodge(width=0.9))+
   labs(fill = "Responses:")+
   labs(x="", y = "Percentage of responses", 
        title = "Factors Discouraging GPs From Performing More Intrapartum Care",
        subtitle = "Statement: I see this as a barrier:")+
   scale_fill_manual(values = c("No.opinion.rate" = "#D1E2F4", 
                                "Disagre.rate" = "#87B0E2", 
                                "Agree.rate" = "#75E6DA"),
                     labels = c("No.opinion.rate"="No opinion", "Disagre.rate"="Disagree", "Agree.rate"="Agree"))+
   theme_bw()+
   theme(
     axis.title.x = element_text(
       size = 12,
       face = "bold",
       margin = margin(t=10)
     ),
     plot.title = element_text(
       size = 14, face = "bold", hjust = 0.5
     ),
     plot.subtitle = element_text(
       size = 12, hjust = 0.5
     )
   )
 
 #Plotting the rate between want to participate more in intrapartum care vs. don't want to
 notts_commit <- dplyr::filter(
   notts_long,
   Statement.1 %in% c("Perform more intrapartum care")
 )
 
 #Controling the order of responses shown in the bars and legend
 notts_commit$Response <-factor(
   notts_commit$Response, levels = c(
     "No.opinion.rate", "Disagre.rate", "Agree.rate")
 )
 
 notts_commit %>%
   ggplot(aes(x = Statement.1,
               y = Percent,
               fill = Response,
               group = Response))+
    geom_col(position = "dodge")+
      labs(fill = "Responses:")+
      labs(x="", y = "Percentage of responses", 
           title = "GP Interest in Providing More Intrapartum Care",
           subtitle = "Statement: I would like to provide more intrapartum care")+
   scale_fill_manual(values = c("No.opinion.rate" = "#D1E2F4", 
                                "Disagre.rate" = "#87B0E2", 
                                "Agree.rate" = "#75E6DA"),
                     labels = c("No.opinion.rate"="No opinion", "Disagre.rate"="Disagree", "Agree.rate"="Agree"))+
   scale_x_discrete(labels = c("Perform more intrapartum care" = 
                                 ""))+
   theme_bw()+
   theme(
     plot.subtitle = element_text(
       size = 12, hjust = 0.5
     ),
     plot.title = element_text(
       size = 14, face = "bold", hjust = 0.5
     )
   )
 
 #An alternative approach to the 'care' plot - one with 'wish' and 'fill confident'
 notts_commit2 <- dplyr::filter(
   notts_long,
   Statement.1 %in% c("Perform more intrapartum care", "Obstetric competence")
 )
 
 notts_commit2$Response <-factor(
   notts_commit2$Response, levels = c(
     "No.opinion.rate", "Disagre.rate", "Agree.rate")
 )
 
 notts_commit2 %>%
   ggplot(aes(x = Statement.1,
              y = Percent,
              fill = Response,
              group = Response)) +
   geom_col(position = "dodge") +
   labs(fill = "Responses:") +
   labs(x = "", y = "Percentage of responses", 
        title = "GPs and Intrapartum Care") +
   scale_fill_manual(values = c("No.opinion.rate" = "#D1E2F4", 
                                "Disagre.rate" = "#87B0E2", 
                                "Agree.rate" = "#75E6DA"),
                     labels = c("No.opinion.rate"="No opinion", "Disagre.rate"="Disagree", "Agree.rate"="Agree"))+
   scale_x_discrete(labels = c(
     "Perform more intrapartum care" = "Wish to perform more care",
     "Obstetric competence" = "Feel competent"
   )) +
   theme_bw() +
   theme(
     axis.title.x = element_text(
       size = 12,
       face = "bold",
       margin = margin(t = 10)
     ),
     plot.title = element_text(
       size = 14,
       face = "bold",
       hjust = 0.5
     )
   )`,
          url: ""
        },
        {
          id: "e01f0d25-1c65-41a7-9449-78c5a1e8c7d5",
          type: "html",
          title: "",
          body: `<h2>Graphs and Tables Included in the Initial Post</h2>

<img src="images/more-care-table.png" alt="More Care Table">
<img src="images/barriers-table.png" alt="Barriers Table">
<img src="images/women-choice-table.png" alt="Women's Choice Table">

<img src="images/more-care.png" alt="More Care Chart">
<img src="images/barriers.png" alt="Barriers Chart">
<img src="images/women-choice.png" alt="Women's Choice Chart">`
        }
      ]
    }
  ],
  timelineItems: [
    {
      id: "dc6d6ab2-a6a5-4ac8-9237-251be2c53791",
      year: "2007-2016",
      role: "MARKETING LEADER IN VARIOUS B2B AND B2C COMPANIES",
      organization: "Various",
      summary:
        "Led **strategic marketing communications and product education initiatives** at SimilarWeb and across multiple B2B and B2C organisations, with a focus on enterprise audiences. Designed and launched **internal and external product academies**, delivering structured training programs across marketing, sales, product teams, and enterprise clients. These initiatives drove **increased product adoption and improved customer satisfaction**. Built and scaled **high-performing marketing teams** across different organisational contexts.\n\nOwned and executed **go-to-market and product enablement strategies** for a range of products and clients, developing supporting materials and communication frameworks for both internal and external audiences. Partnered closely with Product and Sales to ensure **clear articulation of product value**, strengthening alignment and improving commercial effectiveness.\n\nEstablished **scalable marketing communication platforms**, ensuring consistency and quality across all outputs. Led the delivery of **large-scale events**, including an online marketing and innovation conference with over 800 participants, expanding reach and engagement.\n\nBuilt and led **SEO and product growth functions**, applying data-driven and growth-focused strategies in highly competitive markets. Contributed to the launch of multiple **websites and mobile applications**, combining marketing expertise with a strong understanding of the **end-to-end product development lifecycle**."
    },
    {
      id: "ea7c2d07-adfe-4755-8285-d0c53d92e1f8",
      year: "2016-2019",
      role: "Senior Product Manager",
      organization: "Similarweb",
      summary:
        "Drove the **product vision and strategy for multiple B2C web and app products**, serving millions of monthly active users. Led the development and execution of **end-to-end product and go-to-market strategies**, resulting in measurable business growth and strengthened market positioning.\n\nActed as a **product evangelist**, representing the organisation at industry conferences and trade shows, and communicating product vision, strategy, and go-to-market expertise to external audiences.\n\nEstablished and managed **KPI frameworks across multiple products**, leveraging data-driven insights to identify growth opportunities and inform strategic decision-making. Built and implemented a **comprehensive B2C product analytics framework**, enabling scalable performance tracking and a deeper understanding of user behaviour across the product portfolio."
    },
    {
      id: "901a9487-ecb5-4cb4-95f9-5ac9e40b22de",
      year: "2023-2026",
      role: "Principal Product Manager",
      organization: "Booking.com",
      summary:
        "Led Booking.com’s entry into Generative AI through the launch of the AI Trip Planner, the company’s first customer-facing Generative AI product. **The initiative drove a 180% year-over-year increase in direct product bookings and contributed to a 10% uplift in stock price on the day of launch**. Building on this foundation, defined and continue to guide the Horizon 2 and 3 vision for AI-powered conversational experiences, shaping the long-term direction of AI chat across the organisation.\n\nFocused on scaling Generative AI adoption across Booking.com by establishing a streamlined intake process to assess and initiate new use cases, enabling teams to move efficiently from ideation to execution. **Developed and delivered educational programs and facilitated ideation workshops to empower product managers to build with AI confidently**. In parallel, contributed to the evolution of the company’s Personalisation strategy by integrating Generative AI as a core capability to enhance customer experience and drive business growth. Alongside this work, supported the development of future product leaders by mentoring more than 10 product managers across different career stages."
    },
    {
      id: "b7c74fb9-4740-4ac1-b114-c9ea25547fb4",
      year: "2019-2023",
      role: "Senior Product Manager",
      organization: "Booking.com",
      summary:
        "Directed the **strategic transformation of the app’s Land & Search experience**, turning a complex problem space into a clear two-year roadmap. This work secured **cross-business unit alignment and leadership approval**, resulting in a **50% increase in cross-product engagement** and advancing the company’s connected trip vision.\n\nLed the **modernisation of the Booking.com app**, spanning codebase refactoring, design system implementation, and the introduction of a scalable operating model for more than 60 teams. This initiative **streamlined product development and accelerated feature delivery by 50%**, establishing a foundation for more efficient, coordinated product innovation across the organisation.\n\nDefined and led the **app shell framework**, a new approach to app screen architecture that secured **multi-year investment and organisational adoption**. The framework enabled **real-time content distribution and management**, reducing time-to-market from weeks to minutes, while driving **significant growth in customer lifetime value and operational efficiency**."
    }
  ],
  blogLinks: [
    {
      id: "ecf341cc-7547-4672-8976-660267312f3b",
      title: "My TechArena Stockholm highlights 🇸🇪",
      platform: "Linkedin",
      publishedOn: "2026-02-18",
      description:
        "Key takeaways from TechArena Stockholm highlight the importance of clear storytelling, strong domain understanding, and credible scaling paths in startup pitches. Differences between European and US ecosystems also emerged, alongside the growing influence of AI in shaping innovation and investment conversations.",
      url: "https://www.linkedin.com/pulse/my-techarena-stockholm-highlights-natalie-halimi-mzw3e/",
      imageUrl: "images/tech-arena.jpeg"
    },
    {
      id: "0943cd5b-a736-44ed-8580-da2f2f43fe11",
      title: "Are Corporates Lagging behind the Generative AI Product Development Leap?",
      platform: "Product Leap blog on Medium",
      publishedOn: "2025-03-27",
      description:
        "Generative AI is reshaping product development, but corporates risk falling behind due to rigid structures and slow processes. Smaller, agile teams and individuals are moving faster, highlighting the need for organisations to rethink talent, speed, and operating models to stay competitive.",
      url: "https://medium.com/product-leap/are-corporates-losing-the-generative-ai-product-development-leap-531569f4b651",
      imageUrl: "https://miro.medium.com/v2/resize:fit:4800/format:webp/1*co8ZCHmb8izzgkR3lHKCGQ.jpeg"
    },
    {
      id: "5ab11ef7-f557-4e7c-8dec-7061916f1606",
      title: "The AI-Augmented Tech Landscape: Why Going Wide is the New Going Deep",
      platform: "Product Leap on Medium",
      publishedOn: "2025-05-13",
      description:
        "AI is reshaping the tech landscape by shifting value from deep specialization to broad, cross-functional understanding. As AI augments work, professionals must expand beyond their core expertise, combining technical, product, and domain knowledge to remain relevant and create meaningful impact.",
      url: "https://medium.com/product-leap/the-ai-augmented-tech-landscape-why-going-wide-is-the-new-going-deep-f39ce0d1c1aa",
      imageUrl: "https://miro.medium.com/v2/resize:fit:4800/format:webp/1*r__du6kyLHugUmSsLXg08w.jpeg"
    },
    {
      id: "90c37d44-bcff-438b-9367-e650369cbbf2",
      title: "8 Weeks to Innovation: Lessons from Building Booking.com’s AI Trip Planner",
      platform: "Booking.com Blog on Medium",
      publishedOn: "2024-11-13",
      description:
        "Building Booking.com’s AI Trip Planner in eight weeks required rapid experimentation, cross-functional collaboration, and balancing control with LLM flexibility. Key lessons include prioritising user experience, trusting the model, leveraging existing AI foundations, and aligning teams around a clear, focused product goal.",
      url: "https://medium.com/booking-product/8-weeks-to-innovation-lessons-from-building-booking-coms-ai-trip-planner-94adbf138748",
      imageUrl: "https://miro.medium.com/v2/resize:fit:4800/format:webp/1*YNW-Jxo08v0h9H-GRztE2A.jpeg"
    }
  ]
};

const pageConfig = {
  home: {
    title: (site) => `${site.owner} | E-Portfolio`,
    render: renderHomePage
  },
  about: {
    title: (site) => `${site.owner} | About Me`,
    render: renderAboutPage
  },
  academic: {
    title: (site) => `${site.owner} | Academic Work`,
    render: renderAcademicPage
  },
  artifact: {
    title: (site) => {
      const artifact = getCurrentArtifact();
      return artifact ? `${site.owner} | ${artifact.title}` : `${site.owner} | Academic Artifact`;
    },
    render: renderArtifactPage
  },
  professional: {
    title: (site) => `${site.owner} | Professional Work`,
    render: renderProfessionalPage
  },
  blog: {
    title: (site) => `${site.owner} | Blog`,
    render: renderBlogPage
  }
};

let state = loadState();
let editMode = sessionStorage.getItem(EDIT_SESSION_KEY) === "true";
let activeEditor = null;

const currentPage = document.body.dataset.page || "home";
const searchParams = new URLSearchParams(window.location.search);
const currentArtifactSlug = searchParams.get("artifact") || searchParams.get("id");
const currentAcademicTag = searchParams.get("tag");

const app = document.querySelector("#app");
const footerMessage = document.querySelector("#footerMessage");
const footerEditToggle = document.querySelector("#footerEditToggle");
const editorDialog = document.querySelector("#editorDialog");
const editorFields = document.querySelector("#editorFields");
const editorForm = document.querySelector("#editorForm");
const dialogTitle = document.querySelector("#dialogTitle");
const deleteButton = document.querySelector("#deleteButton");
const dialogCloseButton = document.querySelector('.icon-button[value="cancel"]');
const siteShell = document.querySelector(".site-shell");

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const nextState = saved ? JSON.parse(saved) : structuredClone(seedData);

    nextState.site = {
      ...seedData.site,
      ...(nextState.site || {})
    };

    if (!nextState.site.aboutImage || nextState.site.aboutImage === DEFAULT_ABOUT_IMAGE || /natalie-halimi\.(jpg|jpeg)$/i.test(nextState.site.aboutImage)) {
      nextState.site.aboutImage = LOCAL_PROFILE_IMAGE;
    }

    nextState.site.academicTags = ensureAllTag([
      ...(nextState.site.academicTags || []),
      ...seedData.site.academicTags
    ]);
    nextState.academicItems = assignAcademicSortOrder((nextState.academicItems || []).map(normalizeAcademicItem));
    nextState.timelineItems = (nextState.timelineItems || []).map(normalizeTimelineItem);
    nextState.blogLinks = (nextState.blogLinks || []).map(normalizeBlogItem);

    const techArenaSeed = seedData.blogLinks.find((item) => item.title === "My TechArena Stockholm highlights 🇸🇪");
    if (techArenaSeed) {
      nextState.blogLinks = nextState.blogLinks.map((item) =>
        item.title === techArenaSeed.title
          ? {
              ...item,
              imageUrl: techArenaSeed.imageUrl
            }
          : item
      );
    }

    function restoreSeededAcademicItem(slug, matchesItem) {
      const seedItem = seedData.academicItems.find((item) => item.slug === slug);
      if (!seedItem) return;

      const savedItem = nextState.academicItems.find((item) => matchesItem(item, seedItem));
      nextState.academicItems = nextState.academicItems.filter((item) => !matchesItem(item, seedItem));
      nextState.academicItems.push(
        normalizeAcademicItem({
          ...seedItem,
          sortOrder: savedItem?.sortOrder ?? seedItem.sortOrder
        })
      );
    }

    [
      "the-impact-of-artificial-intelligence-on-the-online-travel-industry",
      "descriptive-and-inferential-statistics-health-data",
      "r-for-inferential-statistics-training-vendors-comparison",
      "inferential-statistics-sales-dataset",
      "data-visualisation-with-r-nottinghamshire-research",
      "correlation-and-regression",
      "data-integrity-industry-5-ai-systems",
      "jaccard-distance-dissimilarity-calculations-exercise",
      "perceptron-activities",
      "k-means-clustering-unit-6-practical-tasks",
      "gradient-cost-function",
      "fairly-compare-classical-deep-learning-ranking-models",
      "explainability-and-trust-in-ai-systems",
      "reflections-on-ai-tools-for-writing-tasks",
      "ethical-professional-issues-machine-learning-facial-recognition",
      "cnn-model-activity",
      "model-performance-measurement",
      "individual-contribution-airbnb-group-project",
      "comparative-evaluation-machine-learning-models-accommodation-ranking",
      "machine-learning-in-industry-4-0",
      "collaborative-discussion-1-agent-based-systems",
      "creating-agent-dialogues",
      "agent-communication"
    ].forEach((slug) => {
      const seedItem = seedData.academicItems.find((item) => item.slug === slug);
      if (seedItem && !nextState.academicItems.some((item) => item.id === seedItem.id || item.slug === slug)) {
        nextState.academicItems.push(normalizeAcademicItem(seedItem));
      }
    });

    restoreSeededAcademicItem(
      "practicing-with-r",
      (item) => item.id === R_PRACTICE_ARTIFACT_ID || item.slug === "practicing-with-r"
    );
    restoreSeededAcademicItem(
      "visualising-covid-19-data-in-r",
      (item, seedItem) =>
        item.id === COVID_VISUALISATION_ARTIFACT_ID ||
        item.slug === "visualising-covid-19-data-in-r" ||
        item.title === seedItem.title
    );
    restoreSeededAcademicItem(
      "descriptive-and-inferential-statistics-health-data",
      (item) => item.id === HEALTH_STATISTICS_ARTIFACT_ID || item.slug === "descriptive-and-inferential-statistics-health-data"
    );
    restoreSeededAcademicItem(
      "r-for-inferential-statistics-training-vendors-comparison",
      (item) => item.id === TRAINING_VENDOR_ARTIFACT_ID || item.slug === "r-for-inferential-statistics-training-vendors-comparison"
    );
    restoreSeededAcademicItem(
      "inferential-statistics-sales-dataset",
      (item) => item.id === SALES_STATISTICS_ARTIFACT_ID || item.slug === "inferential-statistics-sales-dataset"
    );
    restoreSeededAcademicItem(
      "data-visualisation-with-r-nottinghamshire-research",
      (item) =>
        item.id === NOTTINGHAMSHIRE_VISUALISATION_ARTIFACT_ID ||
        item.slug === "data-visualisation-with-r-nottinghamshire-research"
    );
    restoreSeededAcademicItem(
      "correlation-and-regression",
      (item) => item.id === CORRELATION_REGRESSION_ARTIFACT_ID || item.slug === "correlation-and-regression"
    );
    restoreSeededAcademicItem(
      "data-integrity-industry-5-ai-systems",
      (item) => item.id === INDUSTRY_DATA_INTEGRITY_ARTIFACT_ID || item.slug === "data-integrity-industry-5-ai-systems"
    );
    restoreSeededAcademicItem(
      "jaccard-distance-dissimilarity-calculations-exercise",
      (item) => item.id === JACCARD_DISTANCE_ARTIFACT_ID || item.slug === "jaccard-distance-dissimilarity-calculations-exercise"
    );
    restoreSeededAcademicItem(
      "perceptron-activities",
      (item) => item.id === PERCEPTRON_ACTIVITIES_ARTIFACT_ID || item.slug === "perceptron-activities"
    );
    restoreSeededAcademicItem(
      "k-means-clustering-unit-6-practical-tasks",
      (item) => item.id === KMEANS_CLUSTERING_ARTIFACT_ID || item.slug === "k-means-clustering-unit-6-practical-tasks"
    );
    restoreSeededAcademicItem(
      "gradient-cost-function",
      (item) => item.id === GRADIENT_COST_FUNCTION_ARTIFACT_ID || item.slug === "gradient-cost-function"
    );
    restoreSeededAcademicItem(
      "fairly-compare-classical-deep-learning-ranking-models",
      (item) =>
        item.id === RANKING_MODEL_COMPARISON_ARTIFACT_ID ||
        item.slug === "fairly-compare-classical-deep-learning-ranking-models"
    );
    restoreSeededAcademicItem(
      "explainability-and-trust-in-ai-systems",
      (item) =>
        item.id === EXPLAINABILITY_TRUST_AI_ARTIFACT_ID ||
        item.slug === "explainability-and-trust-in-ai-systems"
    );
    restoreSeededAcademicItem(
      "reflections-on-ai-tools-for-writing-tasks",
      (item) =>
        item.id === AI_WRITING_REFLECTION_ARTIFACT_ID ||
        item.slug === "reflections-on-ai-tools-for-writing-tasks"
    );
    restoreSeededAcademicItem(
      "ethical-professional-issues-machine-learning-facial-recognition",
      (item) =>
        item.id === FACIAL_RECOGNITION_ETHICS_ARTIFACT_ID ||
        item.slug === "ethical-professional-issues-machine-learning-facial-recognition"
    );

    restoreSeededAcademicItem(
      "cnn-model-activity",
      (item) => item.id === CNN_MODEL_ACTIVITY_ARTIFACT_ID || item.slug === "cnn-model-activity"
    );

    restoreSeededAcademicItem(
      "model-performance-measurement",
      (item) => item.id === MODEL_PERFORMANCE_ARTIFACT_ID || item.slug === "model-performance-measurement"
    );

    restoreSeededAcademicItem(
      "individual-contribution-airbnb-group-project",
      (item) =>
        item.id === AIRBNB_CONTRIBUTION_ARTIFACT_ID || item.slug === "individual-contribution-airbnb-group-project"
    );

    restoreSeededAcademicItem(
      "comparative-evaluation-machine-learning-models-accommodation-ranking",
      (item) =>
        item.id === ACCOMMODATION_RANKING_ARTIFACT_ID ||
        item.slug === "comparative-evaluation-machine-learning-models-accommodation-ranking"
    );

    restoreSeededAcademicItem(
      "machine-learning-in-industry-4-0",
      (item) => item.id === INDUSTRY_4_ML_ARTIFACT_ID || item.slug === "machine-learning-in-industry-4-0"
    );

    restoreSeededAcademicItem(
      "collaborative-discussion-1-agent-based-systems",
      (item, seedItem) => item.id === seedItem.id || item.slug === seedItem.slug
    );

    const agentCommunication = nextState.academicItems.find((item) => item.slug === "agent-communication");
    if (
      agentCommunication?.title === "Agent Communication" ||
      agentCommunication?.title === "Collaborative Discussion 2: Agent Communication"
    ) {
      agentCommunication.title = AGENT_COMMUNICATION_TITLE;
    }

    const agentDialoguesSections = nextState.academicItems
      .find((item) => item.slug === "creating-agent-dialogues")?.sections;
    const agentDialoguesIntroduction = agentDialoguesSections?.find(
      (section) => section.id === "689e6cf1-04f4-42a1-aa29-be252bab9619"
    );
    if (agentDialoguesIntroduction) {
      agentDialoguesIntroduction.body = agentDialoguesIntroduction.body.replace(
        "(Finin et al., 1994)",
        "(Mayfield, Labrou and Finin, 1996)"
      );
    }
    const learningsIndex = agentDialoguesSections?.findIndex(
      (section) => section.id === "e489dd92-c70d-47d9-8154-41e6cb8c8f31"
    );
    const agentDialoguesLearnings = agentDialoguesSections?.[learningsIndex];
    if (agentDialoguesLearnings?.type === "html") {
      if (!agentDialoguesLearnings.body.includes(AGENT_DIALOGUES_REFERENCE_DOI)) {
        agentDialoguesLearnings.body += `\n\n${AGENT_DIALOGUES_REFERENCES}`;
      }
      if (!agentDialoguesLearnings.body.includes("Wooldridge, M. (2009)")) {
        agentDialoguesLearnings.body += `\n\n${AGENT_DIALOGUES_WOOLDRIDGE_REFERENCE}`;
      }
    }
    if (agentDialoguesSections && !agentDialoguesSections.some((section) => section.id === AGENT_DIALOGUES_COMPARISON_SECTION.id)) {
      const comparisonIndex = learningsIndex >= 0 ? learningsIndex : agentDialoguesSections.length;
      agentDialoguesSections.splice(comparisonIndex, 0, normalizeSection(AGENT_DIALOGUES_COMPARISON_SECTION));
    }

    nextState.academicItems = assignAcademicSortOrder(nextState.academicItems);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));

    return nextState;
  } catch (error) {
    console.warn("Unable to load saved portfolio data.", error);
    return structuredClone(seedData);
  }
}

function normalizeAcademicItem(item) {
  const normalized = {
    id: item.id || crypto.randomUUID(),
    slug: item.slug || slugify(item.title || "artifact"),
    sortOrder: Number.isFinite(Number(item.sortOrder)) ? Number(item.sortOrder) : 0,
    title: item.title || "",
    description: item.description || "",
    tags: ensureAllTag(Array.isArray(item.tags) ? item.tags : []),
    previewMediaType: "image",
    previewMediaUrl:
      item.previewMediaType === "image" && item.previewMediaUrl
        ? item.previewMediaUrl
        : item.previewImageUrl || "",
    sections: Array.isArray(item.sections) ? item.sections.map(normalizeSection) : buildLegacySections(item)
  };

  return normalized;
}

function buildLegacySections(item) {
  const sections = [];

  if (item.description) {
    sections.push({
      id: crypto.randomUUID(),
      type: "text",
      title: "Overview",
      body: item.description
    });
  }

  if (item.mediaUrl && item.mediaType) {
    sections.push({
      id: crypto.randomUUID(),
      type: item.mediaType,
      title: item.mediaType === "video" ? "Media" : "Image",
      url: item.mediaUrl
    });
  }

  if (item.codeSnippet) {
    sections.push({
      id: crypto.randomUUID(),
      type: "code",
      title: "Code sample",
      code: item.codeSnippet
    });
  }

  return sections;
}

function normalizeSection(section) {
  return {
    id: section.id || crypto.randomUUID(),
    type: section.type || "text",
    title: section.title || "",
    body: section.body || "",
    code: section.code || "",
    url: section.url || ""
  };
}

function normalizeTimelineItem(item) {
  return {
    id: item.id || crypto.randomUUID(),
    year: item.year || "",
    role: item.role || "",
    organization: item.organization || "",
    summary: item.summary || ""
  };
}

function normalizeBlogItem(item) {
  return {
    id: item.id || crypto.randomUUID(),
    title: item.title || "",
    platform: item.platform || "",
    publishedOn: item.publishedOn || "",
    description: item.description || "",
    url: item.url || "",
    imageUrl: item.imageUrl || ""
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render() {
  const config = pageConfig[currentPage] || pageConfig.home;
  document.title = config.title(state.site);
  footerMessage.textContent = state.site.footerMessage;
  siteShell.classList.toggle("editing", editMode);
  app.innerHTML = config.render();
  updateActiveNavigation();
  attachInteractiveHandlers();
}

function updateActiveNavigation() {
  const pageHref = {
    home: "index.html",
    about: "about.html",
    academic: "academic.html",
    artifact: "academic.html",
    professional: "professional.html",
    blog: "blog.html"
  }[currentPage];

  document.querySelectorAll(".site-nav a").forEach((link) => {
    if (link.getAttribute("href") === pageHref) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function renderHomePage() {
  return `
    <section class="panel hero hero-single">
      <div class="hero-copy">
        <div>
          <p class="pill">Online Portfolio</p>
          <h1 class="hero-title">${escapeHtml(state.site.owner)}<br /><span>${escapeHtml(state.site.role)}</span></h1>
        </div>
        <p class="hero-intro">${escapeHtml(state.site.intro)}</p>
        <div class="button-row">
          <a class="primary-button" href="academic.html">Explore academic work</a>
          <a class="ghost-button" href="professional.html">Explore professional background</a>
          <a class="ghost-button" href="about.html">Read my story</a>
          <button class="editor-button editor-only" type="button" data-editor="site">Edit hero</button>
        </div>
      </div>
    </section>
  `;
}

function renderAboutPage() {
  return `
    <section class="panel page-intro">
      <div class="section-header">
        <div>
          <p class="pill">About Me</p>
        </div>
        <button class="editor-button editor-only" type="button" data-editor="about">Edit about</button>
      </div>
    </section>

    <section class="panel">
      <div class="about-layout">
        <div class="about-image edit-highlight">
          <img
            src="${escapeHtml(getAboutImageUrl())}"
            alt="Portrait or representative profile image"
            onerror="this.onerror=null;this.src='${LOCAL_PROFILE_IMAGE}'"
          />
        </div>
        <article class="about-card edit-highlight">
          ${renderParagraphs(state.site.aboutText, "about-text")}
        </article>
      </div>
    </section>
  `;
}

function renderAcademicPage() {
  const activeTag = currentAcademicTag ? decodeURIComponent(currentAcademicTag) : "";
  const activeTagLabel = getTagLabelFromParam(activeTag);
  const isAllFilter = !activeTag || activeTag === "all";
  const orderedAcademicItems = [...state.academicItems].sort((a, b) => a.sortOrder - b.sortOrder);
  const filteredItems = isAllFilter
    ? orderedAcademicItems
    : orderedAcademicItems.filter((item) => item.tags.some((tag) => slugify(tag) === activeTag));

  return `
    <section class="panel page-intro">
      <div class="section-header">
        <div>
          <p class="pill">Academic Work</p>
          <h1 class="section-title">${escapeHtml(state.site.academicTitle)}</h1>
        </div>
        <div class="editor-toolbar editor-only">
          <button class="ghost-button" type="button" data-editor="academic-page">Edit page</button>
          <button class="editor-button" type="button" data-editor="academic-new">Add academic item</button>
        </div>
      </div>
      <p class="section-copy">${escapeHtml(state.site.academicDescription)}</p>
      <div class="tag-list page-tag-list">
        ${state.site.academicTags
          .map((tag) => `<a class="page-tag ${((isAllFilter && tag.toLowerCase() === "all") || activeTag === slugify(tag)) ? "page-tag-active" : ""}" href="${getAcademicTagUrl(tag)}">${escapeHtml(tag)}</a>`)
          .join("")}
      </div>
    </section>

    <section class="panel">
      ${
        !isAllFilter
          ? `
            <div class="academic-filter-bar">
              <p class="pill">Filtered by</p>
              <div class="academic-filter-actions">
                <span class="active-filter-chip">${escapeHtml(activeTagLabel)}</span>
                <a class="inline-link" href="academic.html">Clear filter</a>
              </div>
            </div>
          `
          : ""
      }
      <div class="academic-grid">
        ${
          filteredItems.length
            ? filteredItems.map(renderAcademicCard).join("")
            : `
              <article class="academic-empty-state">
                <p class="pill">No matching artifacts</p>
                <h2 class="card-title">Nothing is filed under this tag yet.</h2>
                <a class="inline-link" href="academic.html">Show all academic artifacts</a>
              </article>
            `
        }
      </div>
    </section>
  `;
}

function renderAcademicCard(item) {
  return `
    <article class="academic-card academic-card-preview edit-highlight">
      <button class="academic-widget-button academic-edit-button editor-only" type="button" data-editor="academic-edit" data-id="${item.id}" aria-label="Edit academic item">Edit</button>
      <div class="academic-card-link" data-artifact-url="${getArtifactUrl(item)}" role="link" tabindex="0" aria-label="Open artifact ${escapeHtml(item.title)}">
        ${renderPreviewMedia(item)}
        <div class="academic-card-copy">
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          <p class="card-copy">${escapeHtml(truncateWords(item.description, 40))}</p>
          <div class="tag-list">
            ${item.tags.map((tag) => `<a class="tag artifact-tag-link" href="${getAcademicTagUrl(tag)}">${escapeHtml(tag)}</a>`).join("")}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderPreviewMedia(item) {
  const previewImage = normalizeRenderableUrl(item.previewMediaUrl || ACADEMIC_PREVIEW_PLACEHOLDER);
  return `<div class="media-frame preview-media"><img src="${escapeHtml(previewImage)}" alt="${escapeHtml(item.title)}" /></div>`;
}

function renderArtifactPage() {
  const artifact = getCurrentArtifact();

  if (!artifact) {
    return `
      <section class="panel">
        <p class="pill">Academic Artifact</p>
        <h1 class="section-title">Artifact not found</h1>
        <p class="section-copy">This artifact link no longer points to an existing entry.</p>
        <a class="primary-button" href="academic.html">Back to Academic Work</a>
      </section>
    `;
  }

  return `
    <section class="panel page-intro">
      <a class="inline-link artifact-back-link" href="academic.html">Back to Academic Work</a>
      <div class="artifact-header">
        <div>
          <p class="pill">Academic Artifact</p>
          <h1 class="section-title">${escapeHtml(artifact.title)}</h1>
          <p class="section-copy">${escapeHtml(artifact.description)}</p>
          <div class="editor-toolbar artifact-header-actions">
            <button class="ghost-button editor-only" type="button" data-editor="academic-edit" data-id="${artifact.id}">Edit artifact</button>
            <button class="editor-button editor-only" type="button" data-editor="artifact-section-new" data-id="${artifact.id}">Add section</button>
          </div>
        </div>
      </div>
      <div class="tag-list">
        ${artifact.tags.map((tag) => `<a class="tag artifact-tag-link" href="${getAcademicTagUrl(tag)}">${escapeHtml(tag)}</a>`).join("")}
      </div>
    </section>

    <section class="artifact-section-stack">
      ${artifact.sections.map((section) => renderArtifactSection(artifact, section)).join("")}
    </section>
  `;
}

function renderArtifactSection(artifact, section) {
  return `
    <article class="panel artifact-section edit-highlight">
      <div class="section-header">
        <div>
          <p class="pill">${escapeHtml(section.type)}</p>
          ${section.title ? `<h2 class="card-title artifact-section-title">${escapeHtml(section.title)}</h2>` : ""}
        </div>
        <div class="editor-toolbar editor-only">
          <button class="ghost-button" type="button" data-editor="artifact-section-edit" data-id="${artifact.id}" data-section-id="${section.id}">Edit section</button>
        </div>
      </div>
      ${renderSectionBody(section)}
    </article>
  `;
}

function renderSectionBody(section) {
  if (section.type === "text") return renderFormattedText(section.body);
  if (section.type === "html") return `<div class="artifact-html">${section.body}</div>`;
  if (section.type === "image") {
    return `<div class="media-frame artifact-media"><img src="${escapeHtml(normalizeRenderableUrl(section.url))}" alt="${escapeHtml(section.title || "Artifact image")}" /></div>`;
  }
  if (section.type === "video") {
    const videoUrl = normalizeRenderableUrl(section.url);
    if (isDirectVideoFile(videoUrl)) {
      return `<div class="media-frame artifact-media"><video controls preload="metadata" src="${escapeHtml(videoUrl)}"></video></div>`;
    }
    return `<div class="media-frame artifact-media"><iframe src="${escapeHtml(videoUrl)}" title="${escapeHtml(section.title || "Artifact video")}" allowfullscreen></iframe></div>`;
  }
  if (section.type === "code") {
    return `<pre class="code-block artifact-code"><code>${escapeHtml(section.code)}</code></pre>`;
  }
  if (section.type === "link") {
    const linkUrl = normalizeRenderableUrl(section.url);
    return `<a class="inline-link artifact-link" href="${escapeHtml(linkUrl)}" target="_blank" rel="noreferrer">${escapeHtml(section.body || section.url)}</a>`;
  }
  return "";
}

function renderProfessionalPage() {
  const orderedTimelineItems = [...state.timelineItems].sort(compareTimelineItemsDesc);
  return `
    <section class="panel page-intro">
      <div class="section-header">
        <div>
          <p class="pill">Professional Work</p>
          <h1 class="section-title">A resume timeline with context</h1>
        </div>
        <div class="editor-toolbar editor-only">
          <button class="editor-button" type="button" data-editor="timeline-new">Add timeline item</button>
        </div>
      </div>
      <p class="section-copy">This page frames experience as a narrative, pairing timeline milestones with a broader professional story.</p>
    </section>

    <section class="panel">
      <div class="timeline timeline-full">
        ${orderedTimelineItems.map(renderTimelineCard).join("")}
      </div>
    </section>
  `;
}

function renderTimelineCard(item) {
  return `
    <article class="timeline-card edit-highlight">
      <div class="timeline-head">
        <div>
          <p class="timeline-year">${escapeHtml(item.year)}</p>
          <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
        </div>
        <button class="ghost-button editor-only" type="button" data-editor="timeline-edit" data-id="${item.id}" aria-label="Edit timeline item">Edit</button>
      </div>
      <p class="pill">${escapeHtml(item.organization)}</p>
      <div class="timeline-summary">${renderFormattedText(item.summary)}</div>
    </article>
  `;
}

function renderBlogPage() {
  const orderedBlogLinks = [...state.blogLinks].sort(compareBlogDatesDesc);
  return `
    <section class="panel page-intro">
      <div class="section-header">
        <div>
          <p class="pill">Blog</p>
          <h1 class="section-title">Writing published beyond this website</h1>
        </div>
        <div class="editor-toolbar editor-only">
          <button class="editor-button" type="button" data-editor="blog-new">Add blog link</button>
        </div>
      </div>
      <p class="section-copy">Use this space to connect readers to your external articles, thought pieces, and essays without duplicating content across platforms.</p>
    </section>

    <section class="panel">
      <div class="blog-grid">
        ${orderedBlogLinks.map(renderBlogCard).join("")}
      </div>
    </section>
  `;
}

function renderBlogCard(item) {
  return `
    <article class="blog-card edit-highlight">
      <div class="media-frame blog-image-frame">
        <img src="${escapeHtml(getBlogImageUrl(item))}" alt="${escapeHtml(item.title)}" />
      </div>
      <div class="card-header">
        <div>
          <div class="blog-meta-row">
            <p class="pill">${escapeHtml(item.platform)}</p>
            ${item.publishedOn ? `<p class="pill blog-date">${escapeHtml(formatDisplayDate(item.publishedOn))}</p>` : ""}
          </div>
          <h3 class="blog-title">${escapeHtml(item.title)}</h3>
        </div>
        <button class="ghost-button editor-only" type="button" data-editor="blog-edit" data-id="${item.id}" aria-label="Edit blog link">Edit</button>
      </div>
      <p class="blog-note">${escapeHtml(item.description)}</p>
      <a class="inline-link" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">Read article</a>
    </article>
  `;
}

function getBlogImageUrl(item) {
  return normalizeRenderableUrl(item.imageUrl || buildBlogPlaceholder(item.platform || "Article", item.title || "Blog post"));
}

function buildBlogPlaceholder(platform, title) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720">
      <rect width="1200" height="720" fill="#f3ede3"/>
      <rect x="88" y="88" width="240" height="44" rx="22" fill="#d65c31" fill-opacity=".18"/>
      <rect x="88" y="464" width="1024" height="148" rx="30" fill="#ffffff" fill-opacity=".45"/>
      <text x="88" y="118" font-family="Open Sans, Arial, sans-serif" font-size="22" font-weight="700" fill="#d65c31">${escapeSvgText(platform)}</text>
      <text x="88" y="214" font-family="Open Sans, Arial, sans-serif" font-size="38" font-weight="700" fill="#1e1f1b">${escapeSvgText(title.slice(0, 44))}</text>
    </svg>
  `;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function escapeSvgText(text = "") {
  return String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderParagraphs(text = "", className) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p class="${className}">${escapeHtml(paragraph)}</p>`)
    .join("");
}

function renderFormattedText(text = "") {
  return text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map(renderFormattedBlock)
    .join("");
}

function renderFormattedBlock(block) {
  const lines = block
    .split("\n")
    .map((line) => line.replace(/\t/g, "  "))
    .map((line) => ({ raw: line, trimmed: line.trim() }))
    .filter((line) => line.trimmed);

  const fragments = [];
  let paragraphLines = [];
  let listItems = [];

  function flushParagraph() {
    if (!paragraphLines.length) return;
    fragments.push(`<p class="artifact-text">${formatInlineText(paragraphLines.join(" "))}</p>`);
    paragraphLines = [];
  }

  function flushList() {
    if (!listItems.length) return;
    fragments.push(renderNestedList(listItems));
    listItems = [];
  }

  for (let index = 0; index < lines.length; index += 1) {
    const { raw, trimmed } = lines[index];

    if (isMarkdownTableStart(lines, index)) {
      flushList();
      flushParagraph();
      const tableLines = [];
      while (lines[index] && isMarkdownTableLine(lines[index].trimmed)) {
        tableLines.push(lines[index].trimmed);
        index += 1;
      }
      index -= 1;
      fragments.push(renderMarkdownTable(tableLines));
      continue;
    }

    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      flushList();
      flushParagraph();
      fragments.push(
        `<div class="media-frame artifact-inline-media"><img src="${escapeHtml(normalizeRenderableUrl(imageMatch[2]))}" alt="${escapeHtml(imageMatch[1] || "Artifact chart")}" /></div>`
      );
      return;
    }

    if (/^\s*-\s+/.test(raw)) {
      flushParagraph();
      listItems.push({
        depth: Math.floor((raw.match(/^\s*/)?.[0].length || 0) / 2),
        text: trimmed.slice(2)
      });
      return;
    }

    flushList();

    if (trimmed.startsWith("#### ")) {
      flushParagraph();
      fragments.push(`<h5 class="artifact-heading artifact-heading-xs">${formatInlineText(trimmed.slice(5))}</h5>`);
      return;
    }
    if (trimmed.startsWith("### ")) {
      flushParagraph();
      fragments.push(`<h4 class="artifact-heading artifact-heading-sm">${formatInlineText(trimmed.slice(4))}</h4>`);
      return;
    }
    if (trimmed.startsWith("## ")) {
      flushParagraph();
      fragments.push(`<h3 class="artifact-heading artifact-heading-md">${formatInlineText(trimmed.slice(3))}</h3>`);
      return;
    }
    if (trimmed.startsWith("# ")) {
      flushParagraph();
      fragments.push(`<h2 class="artifact-heading artifact-heading-lg">${formatInlineText(trimmed.slice(2))}</h2>`);
      return;
    }

    paragraphLines.push(trimmed);
  }

  flushList();
  flushParagraph();
  return fragments.join("");
}

function isMarkdownTableStart(lines, index) {
  return isMarkdownTableLine(lines[index]?.trimmed) && /^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(lines[index + 1]?.trimmed || "");
}

function isMarkdownTableLine(line = "") {
  return line.startsWith("|") && line.includes("|", 1);
}

function parseMarkdownTableRow(line = "") {
  return line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function renderMarkdownTable(tableLines) {
  const headerCells = parseMarkdownTableRow(tableLines[0]);
  const bodyRows = tableLines.slice(2).map(parseMarkdownTableRow);

  return `
    <div class="artifact-table-wrap">
      <table class="artifact-table">
        <thead>
          <tr>${headerCells.map((cell) => `<th>${formatInlineText(cell)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${bodyRows.map((row) => `<tr>${row.map((cell) => `<td>${formatInlineText(cell)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderNestedList(items) {
  const normalizedItems = items.map((item) => ({
    ...item,
    depth: Math.max(0, item.depth)
  }));

  function buildList(startIndex, depth) {
    let html = `<ul class="${depth === 0 ? "artifact-list" : "artifact-list artifact-sublist"}">`;
    let index = startIndex;

    while (index < normalizedItems.length) {
      const item = normalizedItems[index];
      if (item.depth < depth) break;
      if (item.depth > depth) {
        index += 1;
        continue;
      }

      html += `<li>${formatInlineText(item.text)}`;
      if (normalizedItems[index + 1] && normalizedItems[index + 1].depth > depth) {
        const nested = buildList(index + 1, normalizedItems[index + 1].depth);
        html += nested.html;
        index = nested.index;
      } else {
        index += 1;
      }
      html += "</li>";
    }

    html += "</ul>";
    return { html, index };
  }

  return buildList(0, 0).html;
}

function formatInlineText(text = "") {
  let formatted = escapeHtml(text);
  formatted = formatted.replace(
    /\[([^\]]+)\]\(((?:https?:\/\/|\.{0,2}\/|~\/|\/|assets\/|images\/|videos\/)[^)]+)\)/g,
    (_, label, url) => `<a class="inline-link" href="${escapeHtml(normalizeRenderableUrl(url.trim()))}" target="_blank" rel="noreferrer">${label}</a>`
  );
  formatted = formatted.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  formatted = formatted.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return formatted;
}

function isDirectVideoFile(url = "") {
  return /\.(mp4|webm|ogg)$/i.test(url);
}

function getAboutImageUrl() {
  const candidate = state?.site?.aboutImage?.trim();
  if (!candidate || candidate === DEFAULT_ABOUT_IMAGE) return LOCAL_PROFILE_IMAGE;
  return normalizeRenderableUrl(candidate);
}

function normalizeRenderableUrl(url = "") {
  const trimmed = String(url).trim();
  if (!trimmed) return "";
  if (/^(data:|https?:\/\/|mailto:|tel:|#)/i.test(trimmed)) return trimmed;

  let normalized = trimmed.replace(/^~\//, "").replace(/^\.?\//, (match) => (match === "./" ? "" : match));

  const projectMarker = "/eportfolio/";
  if (normalized.includes(projectMarker)) {
    normalized = normalized.split(projectMarker)[1];
  }

  if (normalized.startsWith("/")) {
    normalized = normalized.slice(1);
  }

  return encodeURI(normalized);
}

function getArtifactUrl(item) {
  return `artifact.html?artifact=${encodeURIComponent(item.slug)}`;
}

function getAcademicTagUrl(tag) {
  return tag.toLowerCase() === "all" ? "academic.html" : `academic.html?tag=${encodeURIComponent(slugify(tag))}`;
}

function getTagLabelFromParam(param) {
  if (!param || param === "all") return "All";
  const knownTags = [...(state.site.academicTags || []), ...state.academicItems.flatMap((item) => item.tags || [])];
  return knownTags.find((tag) => slugify(tag) === param) || param;
}

function getCurrentArtifact() {
  if (!currentArtifactSlug) return null;
  return state.academicItems.find((item) => item.slug === currentArtifactSlug || item.id === currentArtifactSlug) || null;
}

function attachInteractiveHandlers() {
  document.querySelectorAll("[data-artifact-url]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) return;
      window.location.href = card.dataset.artifactUrl;
    });
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      window.location.href = card.dataset.artifactUrl;
    });
  });

  document.querySelectorAll("[data-editor]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!editMode) return;
      openEditor(button.dataset.editor, button.dataset.id, button.dataset.sectionId);
    });
  });
}

function ensureEditAccess() {
  if (editMode) {
    editMode = false;
    sessionStorage.removeItem(EDIT_SESSION_KEY);
    render();
    return;
  }

  const entered = window.prompt(
    "Enter the portfolio owner passcode to unlock edit mode.\nDefault demo passcode: portfolio-admin"
  );

  if (entered === OWNER_PASSCODE) {
    editMode = true;
    sessionStorage.setItem(EDIT_SESSION_KEY, "true");
    render();
    return;
  }

  if (entered !== null) {
    window.alert("That passcode did not match. Visitors remain in view-only mode.");
  }
}

function openEditor(type, id, sectionId) {
  const config = buildEditorConfig(type, id, sectionId);
  if (!config) return;

  activeEditor = config;
  dialogTitle.textContent = config.title;
  editorFields.innerHTML = config.fields.map(renderField).join("");
  deleteButton.classList.toggle("hidden", !config.onDelete);
  editorDialog.showModal();
}

function renderField(field) {
  const value = field.value ?? "";

  if (field.type === "textarea") {
    return `
      <label>
        ${field.label}
        <textarea name="${field.name}" ${field.required ? "required" : ""}>${escapeHtml(value)}</textarea>
      </label>
    `;
  }

  if (field.type === "select") {
    return `
      <label>
        ${field.label}
        <select name="${field.name}">
          ${field.options
            .map((option) => `<option value="${escapeHtml(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option)}</option>`)
            .join("")}
        </select>
      </label>
    `;
  }

  return `
    <label>
      ${field.label}
      <input type="${field.type || "text"}" name="${field.name}" value="${escapeHtml(value)}" ${field.required ? "required" : ""} />
    </label>
  `;
}

function buildEditorConfig(type, id, sectionId) {
  if (type === "site") {
    return {
      title: "Edit home content",
      fields: [
        { name: "owner", label: "Site owner name", value: state.site.owner, required: true },
        { name: "role", label: "Headline", value: state.site.role, required: true },
        { name: "intro", label: "Intro text", value: state.site.intro, type: "textarea", required: true },
        { name: "footerMessage", label: "Footer message", value: state.site.footerMessage, type: "textarea", required: true }
      ],
      onSave: (data) => {
        Object.assign(state.site, data);
      }
    };
  }

  if (type === "about") {
    return {
      title: "Edit about page",
      fields: [
        { name: "aboutTitle", label: "Title", value: state.site.aboutTitle, required: true },
        { name: "aboutImage", label: "Image URL", value: state.site.aboutImage, required: true },
        { name: "aboutText", label: "Body text", value: state.site.aboutText, type: "textarea", required: true }
      ],
      onSave: (data) => {
        Object.assign(state.site, data);
      }
    };
  }

  if (type === "academic-page") {
    return {
      title: "Edit academic page",
      fields: [
        { name: "academicTitle", label: "Page title", value: state.site.academicTitle, required: true },
        { name: "academicDescription", label: "Page description", value: state.site.academicDescription, type: "textarea", required: true },
        { name: "academicTags", label: "Selected tags (comma separated)", value: (state.site.academicTags || []).join(", "), required: true }
      ],
      onSave: (data) => {
        state.site.academicTitle = data.academicTitle;
        state.site.academicDescription = data.academicDescription;
        state.site.academicTags = ensureAllTag(splitCommaList(data.academicTags));
      }
    };
  }

  if (type === "academic-new" || type === "academic-edit") {
    const current =
      type === "academic-edit"
        ? state.academicItems.find((item) => item.id === id)
        : {
            slug: "",
            sortOrder: state.academicItems.length,
            title: "",
            description: "",
            tags: ["All"],
            previewMediaType: "image",
            previewMediaUrl: "",
            sections: []
          };

    if (!current) return null;

    return {
      title: type === "academic-new" ? "Add academic artifact" : "Edit academic artifact",
      fields: [
        { name: "slug", label: "Artifact page name (.html-style slug)", value: current.slug, required: true },
        { name: "sortOrder", label: "Display order", value: String((current.sortOrder ?? 0) + 1), type: "number", required: true },
        { name: "title", label: "Title", value: current.title, required: true },
        { name: "description", label: "Description", value: current.description, type: "textarea", required: true },
        { name: "tags", label: "Tags (comma separated)", value: current.tags.join(", "), required: true },
        { name: "previewMediaUrl", label: "Preview image URL", value: current.previewMediaUrl }
      ],
      onSave: (data) => {
        const next = normalizeAcademicItem({
          ...current,
          ...data,
          id: current.id || crypto.randomUUID(),
          slug: ensureUniqueArtifactSlug(current.id, data.slug || data.title),
          sortOrder: Math.max(0, (Number.parseInt(data.sortOrder, 10) || 1) - 1),
          tags: ensureAllTag(splitCommaList(data.tags)),
          previewMediaType: "image"
        });

        if (type === "academic-new") {
          if (!next.sections.length) {
            next.sections.push({
              id: crypto.randomUUID(),
              type: "text",
              title: "Overview",
              body: next.description
            });
          }
          state.academicItems = assignAcademicSortOrder([...state.academicItems, next]);
        } else {
          state.academicItems = assignAcademicSortOrder(
            state.academicItems.map((item) => (item.id === id ? next : item))
          );
        }
      },
      onDelete:
        type === "academic-edit"
          ? () => {
              state.academicItems = assignAcademicSortOrder(state.academicItems.filter((item) => item.id !== id));
              if (currentPage === "artifact" && currentArtifactSlug === current.slug) {
                window.location.href = "academic.html";
              }
            }
          : null
    };
  }

  if (type === "artifact-section-new" || type === "artifact-section-edit") {
    const artifact = state.academicItems.find((item) => item.id === id);
    if (!artifact) return null;

    const current =
      type === "artifact-section-edit"
        ? artifact.sections.find((section) => section.id === sectionId)
        : { type: "text", title: "", body: "", code: "", url: "" };

    if (!current) return null;

    return {
      title: type === "artifact-section-new" ? "Add artifact section" : "Edit artifact section",
      fields: [
        { name: "type", label: "Section type", value: current.type, type: "select", options: ["text", "image", "video", "code", "link"] },
        { name: "title", label: "Section title", value: current.title },
        { name: "body", label: "Text or link label", value: current.body, type: "textarea" },
        { name: "url", label: "Media or link URL", value: current.url },
        { name: "code", label: "Code", value: current.code, type: "textarea" }
      ],
      onSave: (data) => {
        const nextSection = normalizeSection({
          ...current,
          ...data,
          id: current.id || crypto.randomUUID()
        });

        state.academicItems = state.academicItems.map((item) => {
          if (item.id !== id) return item;
          const nextSections =
            type === "artifact-section-new"
              ? [...item.sections, nextSection]
              : item.sections.map((section) => (section.id === sectionId ? nextSection : section));
          return normalizeAcademicItem({ ...item, sections: nextSections });
        });
      },
      onDelete:
        type === "artifact-section-edit"
          ? () => {
              state.academicItems = state.academicItems.map((item) => {
                if (item.id !== id) return item;
                return normalizeAcademicItem({
                  ...item,
                  sections: item.sections.filter((section) => section.id !== sectionId)
                });
              });
            }
          : null
    };
  }

  if (type === "timeline-new" || type === "timeline-edit") {
    const current =
      type === "timeline-edit"
        ? state.timelineItems.find((item) => item.id === id)
        : { year: "", role: "", organization: "", summary: "" };

    if (!current) return null;

    return {
      title: type === "timeline-new" ? "Add timeline item" : "Edit timeline item",
      fields: [
        { name: "year", label: "Year", value: current.year, required: true },
        { name: "role", label: "Role", value: current.role, required: true },
        { name: "organization", label: "Organization", value: current.organization, required: true },
        { name: "summary", label: "Summary", value: current.summary, type: "textarea", required: true }
      ],
      onSave: (data) => {
        const next = normalizeTimelineItem({ ...current, ...data, id: current.id || crypto.randomUUID() });
        if (type === "timeline-new") {
          state.timelineItems.unshift(next);
        } else {
          state.timelineItems = state.timelineItems.map((item) => (item.id === id ? next : item));
        }
      },
      onDelete:
        type === "timeline-edit"
          ? () => {
              state.timelineItems = state.timelineItems.filter((item) => item.id !== id);
            }
          : null
    };
  }

  if (type === "blog-new" || type === "blog-edit") {
    const current =
      type === "blog-edit"
        ? state.blogLinks.find((item) => item.id === id)
        : { title: "", platform: "", publishedOn: "", description: "", url: "", imageUrl: "" };

    if (!current) return null;

    return {
      title: type === "blog-new" ? "Add blog link" : "Edit blog link",
      fields: [
        { name: "title", label: "Article title", value: current.title, required: true },
        { name: "platform", label: "Platform", value: current.platform, required: true },
        { name: "publishedOn", label: "Publication date", value: current.publishedOn, type: "date" },
        { name: "description", label: "Description", value: current.description, type: "textarea", required: true },
        { name: "url", label: "Article URL", value: current.url, required: true },
        { name: "imageUrl", label: "Image URL (optional)", value: current.imageUrl }
      ],
      onSave: (data) => {
        const next = normalizeBlogItem({ ...current, ...data, id: current.id || crypto.randomUUID() });
        if (type === "blog-new") {
          state.blogLinks.unshift(next);
        } else {
          state.blogLinks = state.blogLinks.map((item) => (item.id === id ? next : item));
        }
      },
      onDelete:
        type === "blog-edit"
          ? () => {
              state.blogLinks = state.blogLinks.filter((item) => item.id !== id);
            }
          : null
    };
  }

  return null;
}

function splitCommaList(value = "") {
  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function ensureAllTag(tags = []) {
  const uniqueTags = [];
  tags.forEach((tag) => {
    if (!tag) return;
    if (!uniqueTags.some((entry) => entry.toLowerCase() === tag.toLowerCase())) {
      uniqueTags.push(tag);
    }
  });
  if (!uniqueTags.some((tag) => tag.toLowerCase() === "all")) {
    uniqueTags.unshift("All");
  }
  return uniqueTags;
}

function assignAcademicSortOrder(items) {
  return [...items]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((item, index) => ({ ...item, sortOrder: index }));
}

function truncateWords(text = "", maxWords = 40) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text.trim();
  return `${words.slice(0, maxWords).join(" ")}...`;
}

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/\.html?$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "artifact";
}

function ensureUniqueArtifactSlug(currentId, desiredValue) {
  const baseSlug = slugify(desiredValue);
  let nextSlug = baseSlug;
  let suffix = 2;
  while (state.academicItems.some((item) => item.id !== currentId && item.slug === nextSlug)) {
    nextSlug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
  return nextSlug;
}

function formatDisplayDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function compareBlogDatesDesc(a, b) {
  const dateA = Date.parse(a.publishedOn || "");
  const dateB = Date.parse(b.publishedOn || "");
  return (Number.isNaN(dateB) ? -Infinity : dateB) - (Number.isNaN(dateA) ? -Infinity : dateA);
}

function compareTimelineItemsDesc(a, b) {
  return parseTimelineDateValue(b.year) - parseTimelineDateValue(a.year);
}

function parseTimelineDateValue(value = "") {
  const directDate = Date.parse(value);
  if (!Number.isNaN(directDate)) return directDate;
  const yearMatch = String(value).match(/\b(19|20)\d{2}\b/);
  if (yearMatch) return Number(yearMatch[0]);
  return -Infinity;
}

function formToObject(formData) {
  return Object.fromEntries([...formData.entries()].map(([key, value]) => [key, value.trim()]));
}

footerEditToggle?.addEventListener("click", ensureEditAccess);
dialogCloseButton?.addEventListener("click", (event) => {
  event.preventDefault();
  editorDialog.close();
});

editorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.submitter?.value === "cancel") {
    editorDialog.close();
    return;
  }
  if (!activeEditor) return;

  const data = formToObject(new FormData(editorForm));
  activeEditor.onSave(data);
  saveState();
  render();
  editorDialog.close();
});

deleteButton.addEventListener("click", () => {
  if (!activeEditor?.onDelete) return;
  if (!window.confirm("Delete this item?")) return;
  activeEditor.onDelete();
  saveState();
  render();
  editorDialog.close();
});

render();
