export type Lesson = {
  id: string;
  module: string;
  title: string;
  description: string;
  content: string[]; // Array of paragraphs
  quiz: {
    question: string;
    options: string[];
    correctAnswer: string;
  }[];
};

export const allLessons: Lesson[] = [
  // Module 1: Causes of Climate Change
  {
    id: 'causes-1',
    module: 'Causes of Climate Change',
    title: 'Introduction to Greenhouse Gases',
    description: 'A deep dive into the specific radiative properties of atmospheric gases.',
    content: [
      'While the greenhouse effect is widely understood, the concept of Global Warming Potential (GWP) is less known. GWP is a measure of how much heat a greenhouse gas traps in the atmosphere over a specific time, relative to carbon dioxide (CO₂). CO₂ has a GWP of 1, by definition.',
      'Methane (CH₄) has a GWP of about 28-34 over 100 years, but its GWP over 20 years is much higher, at 84-86. This is because it has a shorter atmospheric lifetime (about 12 years) but is much more efficient at trapping radiation while it\'s present.',
      'An even more potent, though less common, group of gases are fluorinated gases, like sulfur hexafluoride (SF₆), used in industrial applications. SF₆ has a GWP of over 23,000 and an atmospheric lifetime of over 3,000 years, making even small leaks highly impactful.',
      'This is why climate policy often focuses not just on CO₂ but also on "short-lived climate pollutants" like methane. Reducing them can have a faster, more immediate cooling effect on the planet while we work on the longer-term CO₂ problem.'
    ],
    quiz: [
      {
        question: 'A company releases 1 ton of methane and 1 ton of carbon dioxide. Over a 20-year period, which statement is most accurate?',
        options: ['Both gases will have trapped the same amount of heat.', 'The CO₂ will have trapped more heat.', 'The methane will have trapped over 80 times more heat than the CO₂.', 'The methane will have already dissipated completely.'],
        correctAnswer: 'The methane will have trapped over 80 times more heat than the CO₂.',
      },
      {
        question: 'Why is there a focus on reducing methane emissions for short-term climate goals?',
        options: ['Because it is the most abundant greenhouse gas.', 'Because it has a much longer atmospheric lifetime than CO₂.', 'Because it is easier to capture than CO₂.', 'Because its high GWP and shorter lifetime mean reductions have a rapid cooling effect.'],
        correctAnswer: 'Because its high GWP and shorter lifetime mean reductions have a rapid cooling effect.',
      },
       {
        question: 'Sulfur hexafluoride (SF₆) is an example of a gas that...',
        options: ['...has a low GWP but is very abundant.', '...is dangerous but has no impact on the climate.', '...is thousands of times more potent than CO₂ at trapping heat.', '...is a natural part of the carbon cycle.'],
        correctAnswer: '...is thousands of times more potent than CO₂ at trapping heat.',
      },
    ],
  },
  {
    id: 'causes-2',
    module: 'Causes of Climate Change',
    title: 'Fossil Fuels and Energy',
    description: 'Unpacking the hidden impacts and complexities of our energy system.',
    content: [
        'The energy sector\'s impact goes beyond just burning fuels. Methane "fugitive emissions" are a major, often under-reported, issue. These are leaks of natural gas (which is mostly methane) during extraction, processing, and transportation, before it ever gets burned for energy.',
        'Different fossil fuels have different carbon intensities. For the same amount of energy, burning coal releases the most CO₂, followed by oil, and then natural gas. This is why switching from coal to gas power plants is sometimes seen as a "bridge" fuel, though it still has significant climate impacts.',
        'The concept of "embedded carbon" is also critical. This refers to the greenhouse gases emitted during the manufacturing, transportation, and construction of goods and infrastructure, including the energy infrastructure itself. A coal power plant has a huge embedded carbon footprint before it even generates its first watt of electricity.',
        'Furthermore, a significant portion of all global shipping is dedicated solely to transporting fossil fuels (crude oil, LNG, coal) around the world, creating a feedback loop of emissions to transport the source of emissions.'
    ],
    quiz: [
        {
            question: 'What are "fugitive emissions"?',
            options: ['Emissions from vehicles escaping the police.', 'Leaks of natural gas during its extraction and transport.', 'The exhaust from a power plant chimney.', 'Carbon dioxide released from burning coal.'],
            correctAnswer: 'Leaks of natural gas during its extraction and transport.',
        },
        {
            question: 'What does it mean for a fuel to have a high "carbon intensity"?',
            options: ['It is very expensive.', 'It releases a large amount of CO₂ for the energy it produces.', 'It is difficult to extract from the ground.', 'It contains diamonds.'],
            correctAnswer: 'It releases a large amount of CO₂ for the energy it produces.',
        },
        {
            question: 'Which of these is the best example of "embedded carbon"?',
            options: ['The CO₂ absorbed by a growing tree.', 'The exhaust from a car.', 'The emissions from a factory that manufactures wind turbine blades.', 'The methane released by a cow.'],
            correctAnswer: 'The emissions from a factory that manufactures wind turbine blades.',
        },
    ],
  },
   {
    id: 'causes-3',
    module: 'Causes of Climate Change',
    title: 'Deforestation and Land Use',
    description: 'Exploring the nuanced role of soil and "albedo" in land-use change.',
    content: [
        'While we know deforestation releases carbon from trees, a massive and often overlooked carbon reservoir is the soil. Forest soils are rich in organic matter and can hold more carbon than the trees themselves. When forests are cleared and the land is plowed for agriculture, this soil carbon is rapidly oxidized and released into the atmosphere as CO₂.',
        'The "Albedo Effect" is another crucial factor. Albedo is the measure of how much solar radiation is reflected by a surface. Dark surfaces, like forests, have a low albedo and absorb more heat. Lighter surfaces, like snow or a sandy desert, have a high albedo and reflect more heat.',
        'When a dark forest is replaced by lighter-colored cropland or pasture, it can, in some specific regions, lead to a localized cooling effect by reflecting more sunlight. However, this localized albedo effect is almost always outweighed by the massive release of greenhouse gases from the lost trees and soil, resulting in a net global warming.',
        'This complexity is why climate models must account for not just emissions, but also changes in land surface properties when assessing the impact of deforestation.'
    ],
    quiz: [
        {
            question: 'Besides the trees themselves, where is a huge amount of carbon stored in a forest ecosystem?',
            options: ['In the atmosphere above the forest.', 'In the forest animals.', 'In the forest soil.', 'In the water of the forest streams.'],
            correctAnswer: 'In the forest soil.',
        },
        {
            question: 'What is the "Albedo Effect"?',
            options: ['The ability of a plant to absorb CO₂.', 'A measure of how much sunlight a surface reflects.', 'The process of soil releasing carbon.', 'The name for a specific type of greenhouse gas.'],
            correctAnswer: 'A measure of how much sunlight a surface reflects.',
        },
         {
            question: 'Why does replacing a forest with cropland usually cause net warming, even if the cropland has a higher albedo?',
            options: ['Because the crops produce more heat.', 'Because the albedo effect is a myth.', 'Because the greenhouse gas release from the lost trees and soil is a much stronger warming factor.', 'Because farming equipment is always black.'],
            correctAnswer: 'Because the greenhouse gas release from the lost trees and soil is a much stronger warming factor.',
        },
    ],
  },
  // Module 2: Impacts of Climate Change
  {
    id: 'impacts-1',
    module: 'Impacts of Climate Change',
    title: 'Climate Feedbacks and Tipping Points',
    description: 'Beyond linear cause-and-effect: The planet\'s accelerating responses.',
    content: [
      'A "climate feedback loop" is a process that can either amplify (positive feedback) or reduce (negative feedback) the effects of global warming. Many of these are now being observed.',
      'A classic positive feedback is the ice-albedo feedback. As Arctic sea ice melts, the darker ocean water exposed below absorbs more sunlight, which warms the ocean and causes even more ice to melt. This creates a vicious cycle of warming.',
      'Another dangerous feedback involves permafrost, the permanently frozen ground in the Arctic. It contains vast amounts of frozen organic matter. As it thaws due to warming, microbes decompose this matter, releasing huge quantities of CO₂ and methane, which in turn cause more warming and more thawing.',
      'Scientists are concerned about "tipping points"—thresholds where a small change could push a climate system into a completely new, often irreversible, state. The collapse of the Greenland ice sheet or the shutdown of major ocean currents are examples of potential tipping points with catastrophic global consequences.'
    ],
    quiz: [
      {
        question: 'What is the ice-albedo feedback loop?',
        options: ['Melting ice cools the ocean, creating more ice.', 'Ice reflects sunlight, but when it melts, the darker ocean absorbs more heat, causing more melting.', 'Icebergs add so much fresh water that it stops ocean currents.', 'The weight of ice sheets causes the land to sink.'],
        correctAnswer: 'Ice reflects sunlight, but when it melts, the darker ocean absorbs more heat, causing more melting.',
      },
      {
        question: 'A climate "tipping point" refers to:',
        options: ['The point in the year when temperatures are highest.', 'A threshold which, when crossed, can lead to large and often irreversible changes in the climate system.', 'The peak of a heatwave.', 'A political agreement to reduce emissions.'],
        correctAnswer: 'A threshold which, when crossed, can lead to large and often irreversible changes in the climate system.',
      }
    ],
  },
  {
    id: 'impacts-2',
    module: 'Impacts of Climate Change',
    title: 'Ocean Acidification: The Other CO₂ Problem',
    description: 'How dissolved CO₂ is changing the very chemistry of our oceans.',
     content: [
      'About a quarter of the CO₂ we release into the atmosphere is absorbed by the oceans. While this slows down global warming, it creates another major problem: ocean acidification.',
      'When CO₂ dissolves in seawater, it forms carbonic acid (H₂CO₃), which lowers the ocean\'s pH, making it more acidic. The ocean\'s pH has already dropped by 0.1 units, which represents a 30% increase in acidity.',
      'This increased acidity makes it harder for marine organisms like corals, clams, oysters, and some plankton to build their shells and skeletons from calcium carbonate. This process is essential for their survival and for the stability of the entire marine food web.',
      'Coral bleaching, which is often linked to warmer water, is made much worse by the added stress of acidification. This "other CO₂ problem" threatens marine ecosystems from the bottom up.'
    ],
    quiz: [
      {
        question: 'What is the direct chemical consequence of the ocean absorbing more CO₂?',
        options: ['The ocean becomes saltier.', 'The ocean becomes more acidic.', 'The ocean becomes less dense.', 'The ocean produces more oxygen.'],
        correctAnswer: 'The ocean becomes more acidic.',
      },
      {
        question: 'How does ocean acidification primarily affect organisms like coral and shellfish?',
        options: ['It poisons them directly.', 'It makes it harder for them to build their shells and skeletons.', 'It makes the water too warm for them to survive.', 'It reduces the amount of sunlight they receive.'],
        correctAnswer: 'It makes it harder for them to build their shells and skeletons.',
      }
    ],
  },
  // Module 3: Solutions to Climate Change
  {
    id: 'solutions-1',
    module: 'Solutions to Climate Change',
    title: 'Beyond Renewables: Grid Storage & Stability',
    description: 'Solving the intermittency problem of solar and wind power.',
     content: [
      'A common critique of solar and wind power is their "intermittency"—the sun doesn\'t always shine, and the wind doesn\'t always blow. Therefore, a grid heavily reliant on renewables needs a robust energy storage system.',
      'Lithium-ion batteries, similar to those in phones and electric cars but on a massive scale, are the most common form of grid storage today. They can store excess solar energy during the day and release it in the evening.',
      'Other innovative storage solutions are being developed. "Pumped-hydro" storage uses excess electricity to pump water uphill to a reservoir, and when energy is needed, the water is released back down through a turbine. Compressed air storage and gravity-based systems are also being explored.',
      'A smart, flexible grid is also crucial. This involves using technology to manage electricity demand, shifting non-urgent consumption (like charging an EV) to times when renewable energy is plentiful and cheap. This "demand response" helps balance the grid without needing as much storage.'
    ],
    quiz: [
      {
        question: 'What is the primary "intermittency" problem with solar and wind power?',
        options: ['They are too expensive.', 'They don\'t produce power when the sun isn\'t shining or the wind isn\'t blowing.', 'They take up too much land.', 'They are difficult to manufacture.'],
        correctAnswer: 'They don\'t produce power when the sun isn\'t shining or the wind isn\'t blowing.',
      },
      {
        question: '"Pumped-hydro" and large-scale batteries are both examples of what crucial grid technology?',
        options: ['Energy generation', 'Energy transmission', 'Energy storage', 'Energy efficiency'],
        correctAnswer: 'Energy storage',
      }
    ],
  },
  {
    id: 'solutions-2',
    module: 'Solutions to Climate Change',
    title: 'Carbon Dioxide Removal (CDR)',
    description: 'Exploring technologies designed to pull CO₂ directly from the air.',
     content: [
      'While reducing emissions is the top priority, many scientists believe we will also need "Carbon Dioxide Removal" (CDR) to meet climate goals. This involves actively removing existing CO₂ from the atmosphere.',
      'Nature-based solutions are a form of CDR. Reforestation (planting trees) and improving soil health to store more carbon are key examples.',
      '"Direct Air Capture" (DAC) is a technological approach. Large machines use chemical processes to pull CO₂ directly from the ambient air. The captured CO₂ can then be stored deep underground in geological formations or potentially used to create products like carbon-neutral fuels.',
      'DAC is currently very expensive and energy-intensive, and it is not a substitute for cutting emissions. However, it may become an important tool to clean up "legacy emissions" from the past and to offset emissions from hard-to-abate sectors like aviation and cement production.'
    ],
    quiz: [
      {
        question: 'What is the fundamental goal of Carbon Dioxide Removal (CDR)?',
        options: ['To reduce the amount of CO₂ being emitted.', 'To actively remove existing CO₂ from the atmosphere.', 'To make industrial processes more efficient.', 'To switch from fossil fuels to renewables.'],
        correctAnswer: 'To actively remove existing CO₂ from the atmosphere.',
      },
      {
        question: 'What is the primary challenge currently facing "Direct Air Capture" (DAC) technology?',
        options: ['It is against the laws of physics.', 'It releases more CO₂ than it captures.', 'It is very expensive and requires a lot of energy.', 'There is nowhere to store the captured CO₂.'],
        correctAnswer: 'It is very expensive and requires a lot of energy.',
      }
    ],
  },
];

export const lessonsByModule = allLessons.reduce((acc, lesson) => {
  if (!acc[lesson.module]) {
    acc[lesson.module] = [];
  }
  acc[lesson.module].push(lesson);
  return acc;
}, {} as Record<string, Lesson[]>);
