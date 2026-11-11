export interface FiverrReview {
  id: string;
  clientName: string;
  country: string;
  rating: number;
  dateLabel: string;
  duration: string;
  service:
    | "Database Development"
    | "Custom Websites"
    | "Full Stack Web Applications"
    | "Online Coding Lessons";
  quote: string;
  gigUrl: string;
}

export const FIVERR_SUMMARY_STATS = {
  profileUrl: "https://www.fiverr.com/webdreamscape",
  handle: "@webdreamscape",
  totalReviews: 81,
  fiveStarCount: 78,
  overallRating: "4.9",
  communicationRating: "4.9",
  qualityRating: "5.0",
  valueRating: "4.9",
} as const;

export const FIVERR_REVIEWS_TRACK_ONE: FiverrReview[] = [
  {
    id: "wong-goh2-recent",
    clientName: "wong_goh2",
    country: "Singapore",
    rating: 5,
    dateLabel: "2 months ago",
    duration: "3 days",
    service: "Database Development",
    quote:
      "Great experience with Ar Rehman. Such a nice person. I would call him SQL specialist. He updated few SQL tables that was really hard for me. Much appreciate again! Of course would work again thanks.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/build-custom-php-applications-sql-databases-and-php-tasks",
  },
  {
    id: "joht-watson-comm",
    clientName: "joht_watson",
    country: "Pakistan",
    rating: 5,
    dateLabel: "2 months ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "Strong communication skill results smooth flow of our project. I highly recommend this developer. Very polite, humble and responsive. SQL skills are highly appreciated. His quality of work impressed me a lot.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "daryllee123-prof",
    clientName: "daryllee123",
    country: "United States",
    rating: 5,
    dateLabel: "8 months ago",
    duration: "2 days",
    service: "Database Development",
    quote:
      "The level of professionalism was unmatched. This young man went above and beyond to help me navigate the challenges I faced. He was always available whenever needed, and I couldn't be happier with the results.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "sivaan7-custom",
    clientName: "sivaan7",
    country: "Singapore",
    rating: 5,
    dateLabel: "8 months ago",
    duration: "5 days",
    service: "Custom Websites",
    quote:
      "His responses are very fast and wasn't any much delay when it comes to the work. He followed the requirements and was receptive to feedback for the final output and made changes accordingly. Gets the job done efficiently.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/build-fix-or-customize-react-js-websites",
  },
  {
    id: "rasen5-db",
    clientName: "rasen5",
    country: "Australia",
    rating: 5,
    dateLabel: "2 months ago",
    duration: "3 days",
    service: "Database Development",
    quote:
      "Fast delivery, quick to respond and do adjustments. Will work with again!",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "youngjawad-uk",
    clientName: "youngjawad",
    country: "United Kingdom",
    rating: 5,
    dateLabel: "8 months ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "Very skilled at database creation and design and gets work done very fast. Very good attention to detail and solid communication throughout, would recommend.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/build-custom-php-applications-sql-databases-and-php-tasks",
  },
  {
    id: "bab-bhavi-mongo",
    clientName: "bab_bhavi",
    country: "United States",
    rating: 5,
    dateLabel: "8 months ago",
    duration: "2 days",
    service: "Database Development",
    quote:
      "He is extremely professional and knowledgeable in SQL and MongoDB projects. He quickly understood exactly what I needed and completed the project in just one day—the quality of work was outstanding. Highly recommended!",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "secretdiscoveri-uk",
    clientName: "secretdiscoveri",
    country: "United Kingdom",
    rating: 5,
    dateLabel: "2 months ago",
    duration: "2 days",
    service: "Database Development",
    quote:
      "Your SQL database queries skills are very great. Very responsive and expert SQL database developer I ever met. Thanks.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "arthur-jules233",
    clientName: "arthur_jules233",
    country: "Belgium",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "2 days",
    service: "Database Development",
    quote:
      "I am really impressed by his services. His expertise in SQL queries and database are professional. Communication was smooth and clear. I will definitely work with him again for expert-level backend development.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "marius-lilea-nl",
    clientName: "marius_lilea",
    country: "Netherlands",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "I had an excellent experience. The work was excellent, on time, and exactly as requested. Communication was smooth with quick and clear responses. The level of professionalism exceeded my expectations.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "lolivin-tutor",
    clientName: "lolivin",
    country: "United States",
    rating: 5,
    dateLabel: "1 month ago",
    duration: "1 day",
    service: "Online Coding Lessons",
    quote:
      "A great tutor, he is knowledgeable & super helpful with school projects. I will definitely continue working with him.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/tutor-cpp-sql-java-python-databases-nodejs-and-react-js",
  },
  {
    id: "brandscotpaul-ca",
    clientName: "brandscotpaul",
    country: "Canada",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "1 day",
    service: "Full Stack Web Applications",
    quote: "Perfect in what he does, I recommend.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/develop-custom-flutter-apps-including-vpn-and-business-solutions",
  },
];

export const FIVERR_REVIEWS_TRACK_TWO: FiverrReview[] = [
  {
    id: "tonny-901-uk",
    clientName: "tonny_901",
    country: "United Kingdom",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "2 days",
    service: "Database Development",
    quote:
      "Delivered exactly what I needed—well-structured SQL queries and a clearly organized ERD diagram. Communication was smooth, timely, and highly professional, with helpful recommendations that added real value.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "samir-ffm-de",
    clientName: "samir_ffm",
    country: "Germany",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "A very competent guy! He has got really good ideas to improve your process, and he is really fast to implement that.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "sk9870-uk",
    clientName: "sk9870",
    country: "United Kingdom",
    rating: 5,
    dateLabel: "7 months ago",
    duration: "1 day",
    service: "Online Coding Lessons",
    quote:
      "Excellent work. Fast response time. Would recommend—excellent writing format for reports and detailed work. Very happy overall.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/tutor-cpp-sql-java-python-databases-nodejs-and-react-js",
  },
  {
    id: "laia-223-es",
    clientName: "laia_223",
    country: "Spain",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "3 days",
    service: "Database Development",
    quote:
      "I had a great experience working with this developer. Updated at every step, and he showed me the ERD before moving forward. Got a clean design, smooth features, and a properly working database.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "azra-akin2-tr",
    clientName: "azra_akin2",
    country: "Turkey",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "He not only guided me step by step on setting up the SQL database connection string, but also provided a clear follow-up file. Very quick to respond. Really appreciate the efforts and professionalism.",
    gigUrl: "https://www.fiverr.com/webdreamscape",
  },
  {
    id: "omar-ali4-sa",
    clientName: "omar_ali4",
    country: "Saudi Arabia",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "I needed the ERD design for my sales system, and honestly, I got exactly what I was looking for. The work was neat, clear and well structured. Really appreciate his quick response and smooth communication.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "mark-obreio-de",
    clientName: "mark_obreio",
    country: "Germany",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "I am very satisfied with the work. I appreciate his communication and working skills. Really love to work with Rehman. Overall, he designed the SQL database professionally. Thanks!",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "tariq-elmaskhot",
    clientName: "tariq_elmaskhot",
    country: "Libya",
    rating: 5,
    dateLabel: "10 months ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "An outstanding freelancer who truly understands project requirements. Quality of work was excellent, deadlines were respected, and communication was smooth and efficient. Highly recommended.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/build-custom-php-applications-sql-databases-and-php-tasks",
  },
  {
    id: "djwmz2000-us",
    clientName: "djwmz2000",
    country: "United States",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "3 days",
    service: "Database Development",
    quote:
      "Always comes through in a professional and timely manner! Exceptional work and high quality communication.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "liam-leo2-ca",
    clientName: "liam_leo2",
    country: "Canada",
    rating: 5,
    dateLabel: "1 year ago",
    duration: "2 days",
    service: "Database Development",
    quote:
      "Very good experience. He is friendly and understands everything well. His SQL database skills are excellent. Really happy to work with him again.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "hersss12-nl",
    clientName: "hersss12",
    country: "Netherlands",
    rating: 5,
    dateLabel: "8 months ago",
    duration: "1 day",
    service: "Database Development",
    quote:
      "A true legend who helped me and reacted quickly to show and deliver everything. Much appreciated!",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/design-database-er-diagrams-sql-server-sql-queries-and-normalization",
  },
  {
    id: "azharliaquat1-in",
    clientName: "azharliaquat1",
    country: "India",
    rating: 5,
    dateLabel: "8 months ago",
    duration: "1 day",
    service: "Database Development",
    quote: "Delivered quickly with quality. And very polite.",
    gigUrl:
      "https://www.fiverr.com/webdreamscape/build-custom-php-applications-sql-databases-and-php-tasks",
  },
];

export const ALL_FEATURED_FIVERR_REVIEWS: FiverrReview[] = [
  ...FIVERR_REVIEWS_TRACK_ONE,
  ...FIVERR_REVIEWS_TRACK_TWO,
];
