// Julia's playbook, grouped into three sections. Wording follows her playbook
// updates (julia_changes.pdf), lightly edited for the web. Source limits: PLAYBOOK_SOURCES.md.

export interface PlaybookItem {
  text: string;
  subitems?: string[];
}

export interface PlaybookSection {
  slug: string;
  number: string;
  title: string;
  summary: string;
  items: PlaybookItem[];
}

export const playbookSections: PlaybookSection[] = [
  {
    slug: 'infrastructure',
    number: '01',
    title: 'Building on Past Infrastructure Success',
    summary: 'Hold transparency as a radical value, build on our Board of Elections and communications wins, and strengthen our fundraising, office, and internal processes.',
    items: [
      {
        text: 'In order to demand transparency from our public officials, we must hold transparency as a radical value for ourselves. This means involving the community proactively on issues, and forming and publishing clear processes on how the committee made key decisions on endorsements or policies.',
      },
      {
        text: 'We’ll share our meetings by live-streaming them on a dedicated content-sharing platform for all members. We should have a dedicated, reliable internet connection so the committee can run Zoom meetings consistently with the link shared openly. Where appropriate, we should keep archives and records publicly available on our website so the community stays involved and knows how we reached our conclusions and how their post seat holders voted.',
      },
      {
        text: 'Build on the recent successes we’ve seen at the local Board of Elections (BOE):',
        subitems: [
          'We preserved the nonpartisan fifth member seat.',
          'We successfully fought off mass voter challenges that jeopardized students’ and unhoused people’s right to vote, then rewrote the policy to have Republicans foot the cost of careless challenges in the future.',
          'With data from the Democratic National Committee (DNC), we successfully advocated for an additional early voting location starting in 2027.',
          'Future expansions of voting access that can and need to happen at our local Board of Elections: a second Sunday of early voting, five early voting locations, and continuing to diversify our elected members.',
        ],
      },
      {
        text: 'Continue to build on our Comms subcommittee success:',
        subitems: [
          'After starting our social media platforms from scratch, we’ve achieved 1,000 Facebook followers and had a 40,000 monthly reach during GOTV.',
          'We’ve recruited multiple young people to take leadership in the Comms subcommittee who lead and make content.',
          'We can build this infrastructure to include issue-based content and educational content as well.',
          'Switch our newsletter platform from Mailchimp.',
        ],
      },
      {
        text: 'Create a fundraising infrastructure with the finance subcommittee—including both corporate donations and grant work—that can sustain not only the committee, but also mutual aid events with community organizations.',
      },
      {
        text: 'Clean out our storage unit and find a long-term office space that will be financially sustained through the fundraising infrastructure. Then update our Google listing to reflect it, along with a phone number staffed by the executive board to hear from constituents.',
      },
      {
        text: 'Clarify our internal processes so that we can operate within the bylaws and focus more of our effort on the issues of substance instead of internal disagreements.',
      },
    ],
  },
  {
    slug: 'political-influence',
    number: '02',
    title: 'Building Political Influence',
    summary: 'Build political influence that both influences policy and demands accountability—through strategic planning, lobbying training, subcommittee research, and local college partnerships.',
    items: [
      {
        text: 'Hold a post seat holder retreat in the first quarter of 2027 with the goal of setting policy priorities and building a two-year operating strategic plan drawn from the National Democratic Training Committee (NDTC).',
      },
      {
        text: 'Expand our subcommittee infrastructure to create and disseminate accurate, relevant information so we can more effectively exercise our political influence when meeting with elected officials:',
        subitems: [
          'Educate members on how to advocate through sessions that specifically teach people how to lobby on issues that matter to them.',
          'Attend and facilitate multiple advocacy days and opportunities for membership to lobby their elected officials.',
          'Continue facilitating research and talking-point exchanges between the subcommittees to get issue-based content posted on Democratic social media pages and our website.',
          'Cooperate with local colleges and institutions so students can earn credit for attending advocacy day, starting with existing College Dems chapters and then building out.',
        ],
      },
    ],
  },
  {
    slug: 'policy-agenda',
    number: '03',
    title: 'Walking the Walk of a Bold Progressive Policy Agenda & Get Democrats Elected',
    summary: 'Keep our grassroots turnout network active, stand behind progressive policies for Middle Georgia, build the bench for every office, and win the 2028 mayorship.',
    items: [
      {
        text: 'Sustain the incredible network we built through our Blue Wave GOTV and channel their energy into long-term engagement, continuing the Knock Your Block program where the Coordinated Campaign is absent. We know we will not be having a Coordinated Campaign for the mayor’s race.',
      },
      {
        text: 'We should limit the committee’s use of AI and invest in local talent.',
      },
      {
        text: 'Ensure priority for Middle Georgia in the Democratic Party of Georgia (DPG) and ensure that our voters are not taken for granted, that their voices are heard, and that policies, programs, and investments meet the needs of Middle Georgians.',
      },
      {
        text: 'Being aggressively inclusive:',
        subitems: [
          'Reports and websites of the Board of Elections (BOE), the Macon Water Authority (MWA), all public entities, and this committee all need to be ADA (WCAG) compliant.',
          'Bring food, activities and space for children, and music to every meeting to bring working families in, and challenge ourselves to address the barriers to every person participating in the committee.',
          'Hit every geographic part of Macon—rotate meeting, tabling, and event spots to meet people in their community rather than expecting them to overcome barriers to come to us.',
        ],
      },
      {
        text: 'Taxes should be progressive, not regressive:',
        subitems: [
          'Campaign against the Other Local Option Sales Tax (OLOST), because property owners and corporations can afford this tax more than everyday consumers.',
          'Advocate for removing the food tax and oppose more corporate tax breaks.',
        ],
      },
      {
        text: 'Engage in all partisan and non-partisan races. Lobby the DPG to change bylaws to make this easier, and develop a process within our committee to ensure voters always have a progressive option and are educated on who that is in nonpartisan races.',
      },
      {
        text: 'Hear and prioritize our community’s changing values through 2-on-1 meetings to build lasting institutional relationships that will outlast a single person.',
      },
      {
        text: 'Build the bench for every position:',
        subitems: [
          'Partner with organizations to educate candidates in our community for their positions.',
          'Encourage our elected officials and leaders to work with local young people who may want to explore various careers in politics.',
        ],
      },
      {
        text: 'Connect with Young Dems chapters to align policy and advocacy opportunities, with the long-term goal of building a Macon-Bibb County Young Dems not associated with any institution.',
      },
      {
        text: 'Win the mayorship in 2028 with a candidate who embodies our Bold Progressive Policy Agenda.',
      },
    ],
  },
];
