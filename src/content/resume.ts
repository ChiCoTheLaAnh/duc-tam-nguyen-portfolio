/** Resume-specific project bullets transcribed from the supplied November PDF.
 * Education, contacts, experience and skills are shared with site.ts.
 */
export const resumeProjects = [
  {
    slug: "quickscout-football",
    bullets: [
      "Built a scouting tool to find wide attackers with a playing style similar to Mohamed Salah’s. Ranked 150 candidates using seven measures from 2017/18 Wyscout match events: six per-90 rates and pass completion.",
      "Compared five ranking methods and built side-by-side profiles showing how each player’s shooting, passing, and other recorded actions contributed to the comparison.",
      "Built a PostgreSQL pipeline for API-Football with six dbt models and 76 fixture-backed CI checks. Hosted builds preserved all 40 season-stat rows. A separate local Airflow run demonstrated retry recovery and reproduced 20 fixture rows without duplicates.",
    ],
  },
  {
    slug: "repeat-order-recommendation",
    bullets: [
      "Predicted repeat purchases using over one million retail transactions. Generated 3.86 million candidates and recovered 49.18% of repeat purchases in the top 100 during training retrieval.",
      "Improved validation NDCG@10 from 0.335 to 0.378. Logistic regression nearly matched XGBoost (0.380) at about one sixty-sixth of its model size.",
      "Built and tested a FastAPI service. Under five concurrent clients, the local benchmark measured 12.53 ms p95 latency and about 625 requests per second.",
    ],
  },
  {
    slug: "text-prompted-video-tracking",
    bullets: [
      "Developed a text-prompted video object tracking pipeline integrating Grounding DINO for object detection and SAM2 for temporal mask propagation.",
      "Compared two re-detection strategies with baseline tracking across 19 clips. In a visual review, selective periodic re-detection improved tracks in 9 of 19 clips.",
    ],
  },
];
