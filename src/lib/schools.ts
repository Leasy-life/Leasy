// Schools people can pick when they join the waitlist. Grouped so the dropdown
// can show headings. Edit freely: the database stores the school name as text.

export type SchoolGroup = { label: string; schools: readonly string[] };

const UC = [
  "UC Berkeley",
  "UC Davis",
  "UC Irvine",
  "UCLA",
  "UC Merced",
  "UC Riverside",
  "UC San Diego",
  "UC San Francisco",
  "UC Santa Barbara",
  "UC Santa Cruz",
] as const;

const CSU = [
  "Cal Poly Humboldt",
  "Cal Poly Maritime Academy",
  "Cal Poly Pomona",
  "Cal Poly San Luis Obispo",
  "Cal State Bakersfield",
  "Cal State Channel Islands",
  "Cal State Dominguez Hills",
  "Cal State East Bay",
  "Cal State Fullerton",
  "Cal State LA",
  "Cal State Long Beach",
  "Cal State Monterey Bay",
  "Cal State Northridge",
  "Cal State San Bernardino",
  "Cal State San Marcos",
  "Cal State Stanislaus",
  "Chico State",
  "Fresno State",
  "Sacramento State",
  "San Diego State University",
  "San Francisco State University",
  "San José State University",
  "Sonoma State University",
] as const;

const CA_PRIVATE = [
  "Stanford University",
  "Caltech",
  "University of Southern California (USC)",
  "Pomona College",
  "Claremont McKenna College",
  "Harvey Mudd College",
  "Scripps College",
  "Pitzer College",
  "Santa Clara University",
  "Pepperdine University",
  "Loyola Marymount University",
  "Occidental College",
  "University of San Diego",
  "University of San Francisco",
  "Chapman University",
  "Saint Mary's College of California",
  "University of the Pacific",
  "Point Loma Nazarene University",
  "Westmont College",
  "Biola University",
  "Azusa Pacific University",
  "University of Redlands",
  "Whittier College",
  "California Lutheran University",
  "University of La Verne",
  "Mount Saint Mary's University",
  "Dominican University of California",
  "Fresno Pacific University",
  "Concordia University Irvine",
  "Vanguard University",
  "California Baptist University",
  "Soka University of America",
  "The Master's University",
  "Thomas Aquinas College",
  "La Sierra University",
  "Loma Linda University",
  "Pacific Union College",
  "Menlo College",
  "William Jessup University",
  "Simpson University",
  "Hope International University",
  "Woodbury University",
  "California Institute of the Arts (CalArts)",
  "ArtCenter College of Design",
  "Otis College of Art and Design",
  "California College of the Arts",
  "Laguna College of Art and Design",
  "Claremont Graduate University",
  "Golden Gate University",
  "National University",
] as const;

// Well-known colleges outside California, roughly by national ranking.
const US_TOP = [
  "Princeton University",
  "Massachusetts Institute of Technology",
  "Harvard University",
  "Yale University",
  "University of Pennsylvania",
  "Johns Hopkins University",
  "Duke University",
  "Brown University",
  "Northwestern University",
  "Columbia University",
  "Cornell University",
  "University of Chicago",
  "Rice University",
  "Dartmouth College",
  "Vanderbilt University",
  "University of Notre Dame",
  "University of Michigan",
  "Georgetown University",
  "Carnegie Mellon University",
  "Washington University in St. Louis",
  "Emory University",
  "University of Virginia",
  "UNC Chapel Hill",
  "University of Florida",
  "University of Texas at Austin",
  "New York University",
  "Georgia Tech",
  "University of Rochester",
  "Boston College",
  "Tufts University",
  "University of Wisconsin–Madison",
  "University of Illinois Urbana-Champaign",
  "University of Washington",
  "Boston University",
  "Ohio State University",
  "Rutgers University",
  "University of Maryland",
  "Lehigh University",
  "Purdue University",
  "University of Georgia",
  "Northeastern University",
  "Case Western Reserve University",
  "Texas A&M University",
  "Virginia Tech",
  "Wake Forest University",
  "University of Minnesota",
  "Florida State University",
  "Rensselaer Polytechnic Institute",
  "William & Mary",
  "Stony Brook University",
  "Brandeis University",
  "University of Pittsburgh",
  "Tulane University",
  "Michigan State University",
  "Penn State",
  "University of Massachusetts Amherst",
  "Indiana University Bloomington",
  "University of Miami",
  "Syracuse University",
  "Villanova University",
  "University of Connecticut",
  "George Washington University",
  "Worcester Polytechnic Institute",
  "Binghamton University",
  "University at Buffalo",
  "Colorado School of Mines",
  "University of Colorado Boulder",
  "Southern Methodist University",
  "Fordham University",
  "Stevens Institute of Technology",
  "University of Delaware",
  "Clemson University",
  "Baylor University",
  "University of Iowa",
  "University of Utah",
  "Arizona State University",
  "University of Arizona",
  "Texas Christian University",
  "North Carolina State University",
  "Rochester Institute of Technology",
  "American University",
  "Marquette University",
  "University of South Florida",
  "University of Central Florida",
  "Howard University",
  "Drexel University",
  "Auburn University",
  "University of Alabama",
  "University of Tennessee",
  "University of Oregon",
  "Oregon State University",
  "Washington State University",
  "University of Kansas",
  "University of Missouri",
  "University of Nebraska–Lincoln",
  "University of Oklahoma",
  "Iowa State University",
  "University of South Carolina",
  "University of Kentucky",
  "Louisiana State University",
  "University of Arkansas",
  "University of Mississippi",
  "Temple University",
  "University of Cincinnati",
  "University of Houston",
  "Texas Tech University",
  "University of Denver",
  "Saint Louis University",
  "Loyola University Chicago",
  "DePaul University",
  "Creighton University",
  "Gonzaga University",
  "Seattle University",
  "University of Nevada, Las Vegas",
  "University of Nevada, Reno",
  "University of New Mexico",
  "University of Hawaiʻi at Mānoa",
  "Brigham Young University",
  "Boise State University",
  "Colorado State University",
  "Kansas State University",
  "Mississippi State University",
  "University of Vermont",
  "University of New Hampshire",
  "University of Rhode Island",
  "Miami University (Ohio)",
  "Ohio University",
  "University of Dayton",
  "Xavier University",
  "Butler University",
  "Elon University",
  "James Madison University",
  "George Mason University",
  "Virginia Commonwealth University",
  "University of Richmond",
  "College of Charleston",
  "Florida International University",
  "Georgia State University",
  "University of Louisville",
  "West Virginia University",
  "Williams College",
  "Amherst College",
  "Swarthmore College",
  "Wellesley College",
  "Bowdoin College",
  "Middlebury College",
  "Carleton College",
  "Barnard College",
  "Wesleyan University",
  "Vassar College",
] as const;

export const OTHER_SCHOOL = "Other / not listed";

export const SCHOOL_GROUPS: readonly SchoolGroup[] = [
  { label: "University of California", schools: UC },
  { label: "California State University", schools: CSU },
  { label: "Private colleges in California", schools: CA_PRIVATE },
  { label: "Top colleges across the US", schools: US_TOP },
  { label: "Other", schools: [OTHER_SCHOOL] },
];

export const ALL_SCHOOLS: readonly string[] = SCHOOL_GROUPS.flatMap(
  (g) => g.schools,
);

// Short names people type, so "UCR" or "SDSU" finds the right school.
const ALIASES: Record<string, string[]> = {
  "UC Berkeley": ["UCB", "Cal", "Berkeley"],
  "UC Davis": ["UCD"],
  "UC Irvine": ["UCI"],
  UCLA: ["UC Los Angeles"],
  "UC Merced": ["UCM"],
  "UC Riverside": ["UCR"],
  "UC San Diego": ["UCSD"],
  "UC San Francisco": ["UCSF"],
  "UC Santa Barbara": ["UCSB"],
  "UC Santa Cruz": ["UCSC"],
  "Cal Poly Humboldt": ["Humboldt", "CPH"],
  "Cal Poly Pomona": ["CPP"],
  "Cal Poly San Luis Obispo": ["SLO", "Cal Poly", "CPSLO"],
  "Cal State Bakersfield": ["CSUB"],
  "Cal State Channel Islands": ["CSUCI"],
  "Cal State Dominguez Hills": ["CSUDH"],
  "Cal State East Bay": ["CSUEB"],
  "Cal State Fullerton": ["CSUF"],
  "Cal State LA": ["CSULA"],
  "Cal State Long Beach": ["CSULB", "Long Beach State", "LBSU"],
  "Cal State Monterey Bay": ["CSUMB"],
  "Cal State Northridge": ["CSUN"],
  "Cal State San Bernardino": ["CSUSB"],
  "Cal State San Marcos": ["CSUSM"],
  "Cal State Stanislaus": ["Stan State"],
  "Chico State": ["CSUC", "Cal State Chico"],
  "Fresno State": ["CSU Fresno"],
  "Sacramento State": ["Sac State", "CSUS"],
  "San Diego State University": ["SDSU"],
  "San Francisco State University": ["SFSU", "SF State"],
  "San José State University": ["SJSU", "San Jose State"],
  "Sonoma State University": ["SSU"],
  "University of Southern California (USC)": ["USC"],
  "Loyola Marymount University": ["LMU"],
  "California Baptist University": ["CBU"],
  "Azusa Pacific University": ["APU"],
  "Point Loma Nazarene University": ["PLNU"],
  "Massachusetts Institute of Technology": ["MIT"],
  "UNC Chapel Hill": ["UNC"],
  "University of Texas at Austin": ["UT Austin"],
  "New York University": ["NYU"],
  "Georgia Tech": ["GT"],
  "Washington University in St. Louis": ["WashU"],
  "University of Washington": ["UW"],
  "Boston University": ["BU"],
  "Ohio State University": ["OSU"],
  "Penn State": ["PSU"],
  "Texas A&M University": ["TAMU"],
  "Arizona State University": ["ASU"],
  "University of Central Florida": ["UCF"],
  "University of South Florida": ["USF"],
  "Louisiana State University": ["LSU"],
  "Brigham Young University": ["BYU"],
  "University of Nevada, Las Vegas": ["UNLV"],
  "University of Nevada, Reno": ["UNR"],
  "George Washington University": ["GWU"],
  "Rensselaer Polytechnic Institute": ["RPI"],
  "Rochester Institute of Technology": ["RIT"],
  "Worcester Polytechnic Institute": ["WPI"],
  "Virginia Commonwealth University": ["VCU"],
  "James Madison University": ["JMU"],
  "Florida International University": ["FIU"],
  "Southern Methodist University": ["SMU"],
  "Texas Christian University": ["TCU"],
  Caltech: ["California Institute of Technology"],
};

const FULL_NAMES: [RegExp, string][] = [
  [/^UC /, "University of California "],
  [/^Cal State /, "California State University "],
  [/^Cal Poly /, "California Polytechnic "],
];

// Extra words the dropdown search matches for a school: short names,
// spelled-out system names, and initials (e.g. "University of Southern
// California" also matches "USC").
export function schoolKeywords(school: string): string[] {
  const words = [...(ALIASES[school] ?? [])];
  for (const [pattern, full] of FULL_NAMES) {
    if (pattern.test(school)) words.push(school.replace(pattern, full));
  }
  const initials = school
    .replace(/\(.*?\)/g, "")
    .split(/[\s–-]+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("");
  // Skip initials when we already list short names (UC Santa Cruz is not "USC").
  if (initials.length >= 2 && !ALIASES[school]) words.push(initials);
  return words;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9& ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// Ranks a school for the dropdown search. Higher is a better match; 0 hides
// it. Stricter than fuzzy matching, so "SDSU" doesn't match "UC Davis".
export function scoreSchool(
  school: string,
  search: string,
  keywords: string[] = [],
): number {
  const q = norm(search);
  if (!q) return 1;
  const name = norm(school);
  const keys = keywords.map(norm);
  if (keys.includes(q) || name === q) return 1;
  if (name.startsWith(q)) return 0.9;
  const all = [name, ...keys];
  if (all.some((t) => t.split(" ").some((w) => w.startsWith(q)))) return 0.7;
  if (all.some((t) => t.includes(q))) return 0.5;
  const tokens = q.split(" ");
  const haystack = all.join(" ");
  if (tokens.every((t) => haystack.includes(t))) return 0.3;
  return 0;
}
