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
    explanation: string;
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
        explanation: 'Methane is much more potent than CO₂ in the short term. Its Global Warming Potential (GWP) over 20 years is 84-86, meaning it traps that many times more heat than the same mass of CO₂.'
      },
      {
        question: 'Why is there a focus on reducing methane emissions for short-term climate goals?',
        options: ['Because it is the most abundant greenhouse gas.', 'Because it has a much longer atmospheric lifetime than CO₂.', 'Because it is easier to capture than CO₂.', 'Because its high GWP and shorter lifetime mean reductions have a rapid cooling effect.'],
        correctAnswer: 'Because its high GWP and shorter lifetime mean reductions have a rapid cooling effect.',
        explanation: 'Since methane is powerful but short-lived (around 12 years), reducing its emissions can lower the rate of warming relatively quickly, buying time for longer-term CO₂ reduction strategies to take effect.'
      },
       {
        question: 'Sulfur hexafluoride (SF₆) is an example of a gas that...',
        options: ['...has a low GWP but is very abundant.', '...is dangerous but has no impact on the climate.', '...is thousands of times more potent than CO₂ at trapping heat.', '...is a natural part of the carbon cycle.'],
        correctAnswer: '...is thousands of times more potent than CO₂ at trapping heat.',
        explanation: 'SF₆ is one of the most potent greenhouse gases known, with a GWP of over 23,000. This means it is extremely efficient at trapping heat in the atmosphere, making even small amounts significant.'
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
            explanation: 'Fugitive emissions are accidental leaks from pressurized equipment. In the energy sector, this refers to methane escaping from pipes, valves, and wells before it can be burned.'
        },
        {
            question: 'What does it mean for a fuel to have a high "carbon intensity"?',
            options: ['It is very expensive.', 'It releases a large amount of CO₂ for the energy it produces.', 'It is difficult to extract from the ground.', 'It contains diamonds.'],
            correctAnswer: 'It releases a large amount of CO₂ for the energy it produces.',
            explanation: 'Carbon intensity is a measure of CO₂ emitted per unit of energy generated. Coal is more carbon-intensive than natural gas because it releases more CO₂ for the same amount of energy.'
        },
        {
            question: 'Which of these is the best example of "embedded carbon"?',
            options: ['The CO₂ absorbed by a growing tree.', 'The exhaust from a car.', 'The emissions from a factory that manufactures wind turbine blades.', 'The methane released by a cow.'],
            correctAnswer: 'The emissions from a factory that manufactures wind turbine blades.',
            explanation: 'Embedded carbon includes all the emissions produced during the creation of a product. This includes manufacturing the parts of a wind turbine, even though the turbine itself produces clean energy.'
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
            explanation: 'Forest soils are incredibly rich in organic carbon, often containing two to three times more carbon than the living trees. Plowing this soil releases that stored carbon.'
        },
        {
            question: 'What is the "Albedo Effect"?',
            options: ['The ability of a plant to absorb CO₂.', 'A measure of how much sunlight a surface reflects.', 'The process of soil releasing carbon.', 'The name for a specific type of greenhouse gas.'],
            correctAnswer: 'A measure of how much sunlight a surface reflects.',
            explanation: 'Albedo is a simple measure of reflectivity. High albedo (like snow) reflects a lot of sunlight, while low albedo (like a dark forest or asphalt) absorbs it, turning it into heat.'
        },
         {
            question: 'Why does replacing a forest with cropland usually cause net warming, even if the cropland has a higher albedo?',
            options: ['Because the crops produce more heat.', 'Because the albedo effect is a myth.', 'Because the greenhouse gas release from the lost trees and soil is a much stronger warming factor.', 'Because farming equipment is always black.'],
            correctAnswer: 'Because the greenhouse gas release from the lost trees and soil is a much stronger warming factor.',
            explanation: 'The warming caused by the release of huge amounts of stored carbon and other greenhouse gases is far greater than the slight cooling that might result from having a more reflective land surface.'
        },
    ],
  },
   {
    id: 'causes-4',
    module: 'Causes of Climate Change',
    title: 'Industrial Agriculture',
    description: 'How modern food production contributes to greenhouse gas emissions.',
    content: [
      'Industrial agriculture is a major driver of climate change, responsible for a significant portion of global greenhouse gas emissions. These emissions come from several key sources within the food system.',
      'The production of synthetic nitrogen fertilizers is an energy-intensive process that releases CO₂. When these fertilizers are applied to fields, soil microbes convert the nitrogen into nitrous oxide (N₂O), a potent greenhouse gas with a GWP nearly 300 times that of CO₂.',
      'Livestock, particularly cattle, are a primary source of methane. Through a digestive process called enteric fermentation, cows release large quantities of methane. Their manure also decomposes into methane and nitrous oxide when stored in large lagoons.',
      'The combination of fertilizer use, livestock emissions, and the energy consumed by farm machinery and food transportation makes the global food system a complex and significant contributor to climate change, highlighting the need for more sustainable farming practices.'
    ],
    quiz: [
      {
        question: 'What is a major greenhouse gas released from the use of synthetic nitrogen fertilizers?',
        options: ['Methane (CH₄)', 'Carbon Dioxide (CO₂)', 'Nitrous Oxide (N₂O)', 'Sulfur Hexafluoride (SF₆)'],
        correctAnswer: 'Nitrous Oxide (N₂O)',
        explanation: 'When excess nitrogen fertilizer is applied to soil, microbes convert it into nitrous oxide (N₂O), a greenhouse gas that is 298 times more potent at trapping heat than CO₂.'
      },
      {
        question: 'What is "enteric fermentation"?',
        options: ['A process for creating biofuels.', 'The way soil releases carbon.', 'The digestive process in cattle that produces methane.', 'A method for composting food waste.'],
        correctAnswer: 'The digestive process in cattle that produces methane.',
        explanation: 'Enteric fermentation is the natural digestive process for ruminant animals like cows. Microbes in their stomachs break down food and produce methane as a byproduct, which is then burped out.'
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
        explanation: 'This is a positive feedback loop. White ice has a high albedo (reflects heat), while dark water has a low albedo (absorbs heat). Less ice means more heat absorption, which means less ice.'
      },
      {
        question: 'A climate "tipping point" refers to:',
        options: ['The point in the year when temperatures are highest.', 'A threshold which, when crossed, can lead to large and often irreversible changes in the climate system.', 'The peak of a heatwave.', 'A political agreement to reduce emissions.'],
        correctAnswer: 'A threshold which, when crossed, can lead to large and often irreversible changes in the climate system.',
        explanation: 'A tipping point is like the top of a hill. Once you push the ball over the edge, it rolls down on its own, and it\'s very difficult to get it back. Thawing permafrost is a potential tipping point.'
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
      'When CO₂ dissolves in seawater, it forms carbonic acid (H₂CO₃), which lowers the ocean\'s pH, making it more acidic. The ocean\'s pH has already dropped by 0.1 units, which represents a 30% increase in acidity on the logarithmic pH scale.',
      'This increased acidity makes it harder for marine organisms like corals, clams, oysters, and some plankton to build their shells and skeletons from calcium carbonate. This process is essential for their survival and for the stability of the entire marine food web.',
      'Coral bleaching, which is often linked to warmer water, is made much worse by the added stress of acidification. This "other CO₂ problem" threatens marine ecosystems from the bottom up.'
    ],
    quiz: [
      {
        question: 'What is the direct chemical consequence of the ocean absorbing more CO₂?',
        options: ['The ocean becomes saltier.', 'The ocean becomes more acidic.', 'The ocean becomes less dense.', 'The ocean produces more oxygen.'],
        correctAnswer: 'The ocean becomes more acidic.',
        explanation: 'CO₂ reacts with water (H₂O) to form carbonic acid (H₂CO₃), which releases hydrogen ions, increasing the acidity of the water and lowering its pH.'
      },
      {
        question: 'How does ocean acidification primarily affect organisms like coral and shellfish?',
        options: ['It poisons them directly.', 'It makes it harder for them to build their shells and skeletons.', 'It makes the water too warm for them to survive.', 'It reduces the amount of sunlight they receive.'],
        correctAnswer: 'It makes it harder for them to build their shells and skeletons.',
        explanation: 'Higher acidity reduces the availability of carbonate ions, which are the essential building blocks for shells and skeletons made of calcium carbonate. This makes them weaker and slower to grow.'
      }
    ],
  },
  {
    id: 'impacts-3',
    module: 'Impacts of Climate Change',
    title: 'Extreme Weather & Human Health',
    description: 'The direct link between a warming planet and threats to our well-being.',
    content: [
      'Climate change isn\'t just a distant environmental issue; it has direct impacts on human health. One of the most obvious is the increase in frequency and intensity of heatwaves, which can lead to heatstroke and exacerbate cardiovascular and respiratory conditions.',
      'A warmer atmosphere can hold more moisture, leading to more intense rainfall events and flooding in some areas, while other regions experience prolonged droughts and a higher risk of wildfires. These events displace communities and create food and water shortages.',
      'Warming temperatures are also expanding the geographic range of disease-carrying insects like mosquitoes and ticks. This is leading to the spread of illnesses like dengue fever, Zika virus, and Lyme disease into new regions that were previously too cold for these vectors to survive.',
      'Furthermore, air quality is affected. Higher temperatures can increase the formation of ground-level ozone (smog), and wildfire smoke, full of harmful particulate matter, can travel thousands of miles, affecting the respiratory health of millions.'
    ],
    quiz: [
      {
        question: 'How does a warmer atmosphere lead to more intense rainfall?',
        options: ['It creates bigger clouds.', 'It can hold more moisture, which is then released in heavier downpours.', 'It causes the oceans to evaporate faster.', 'It weakens the jet stream.'],
        correctAnswer: 'It can hold more moisture, which is then released in heavier downpours.',
        explanation: 'For every 1°C of warming, the atmosphere can hold about 7% more water vapor. This means that when it does rain, there is more water available to fall, leading to more intense events.'
      },
      {
        question: 'How is climate change affecting the spread of diseases like Lyme disease?',
        options: ['It makes the diseases more deadly.', 'It weakens people\'s immune systems.', 'It allows disease-carrying insects to survive in new, warmer regions.', 'It makes vaccines less effective.'],
        correctAnswer: 'It allows disease-carrying insects to survive in new, warmer regions.',
        explanation: 'Insects like ticks and mosquitoes are limited by temperature. As winters become milder and summers longer, their habitable ranges expand, bringing the diseases they carry with them.'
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
        explanation: 'Intermittency means the energy source is not available 24/7. This creates a challenge for grid operators who need to match electricity supply with demand at all times.'
      },
      {
        question: '"Pumped-hydro" and large-scale batteries are both examples of what crucial grid technology?',
        options: ['Energy generation', 'Energy transmission', 'Energy storage', 'Energy efficiency'],
        correctAnswer: 'Energy storage',
        explanation: 'Energy storage solutions are essential for a renewable-heavy grid. They absorb excess energy when supply is high and release it when supply is low, smoothing out the intermittency of sources like solar and wind.'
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
        explanation: 'CDR methods are different from emission reductions. They are "negative emissions technologies" designed to lower the concentration of CO₂ already in the air.'
      },
      {
        question: 'What is the primary challenge currently facing "Direct Air Capture" (DAC) technology?',
        options: ['It is against the laws of physics.', 'It releases more CO₂ than it captures.', 'It is very expensive and requires a lot of energy.', 'There is nowhere to store the captured CO₂.'],
        correctAnswer: 'It is very expensive and requires a lot of energy.',
        explanation: 'Because CO₂ is very dilute in the atmosphere (about 420 parts per million), capturing it requires moving huge volumes of air and using a lot of energy, which makes it costly today.'
      }
    ],
  },
  {
    id: 'solutions-3',
    module: 'Solutions to Climate Change',
    title: 'Sustainable Food Systems',
    description: 'Rethinking how we grow, transport, and consume food.',
    content: [
      'Solving the climate crisis isn\'t just about energy; it\'s also about food. The global food system accounts for up to a third of all greenhouse gas emissions. Creating sustainable food systems is a critical climate solution.',
      'This involves shifting agricultural practices towards "regenerative agriculture," which focuses on building soil health. Techniques like cover cropping, composting, and managed grazing can turn farmland from a source of carbon into a carbon sink, sequestering CO₂ in the soil.',
      'Reducing food waste is another powerful lever. Roughly one-third of all food produced globally is wasted. This waste represents not just lost food, but also wasted energy, water, and land, and when it rots in landfills, it produces methane.',
      'Dietary shifts also play a role. Producing plant-based foods generally requires far less land and generates significantly fewer emissions than producing meat, especially beef and lamb. Encouraging more plant-rich diets is a key strategy for reducing the environmental footprint of our food choices.'
    ],
    quiz: [
      {
        question: 'What is a primary goal of "regenerative agriculture"?',
        options: ['To maximize crop yield at all costs.', 'To use more synthetic fertilizers.', 'To build soil health and sequester carbon.', 'To replace all farms with laboratories.'],
        correctAnswer: 'To build soil health and sequester carbon.',
        explanation: 'Regenerative agriculture uses techniques like no-till and cover crops to increase organic matter in soil, which improves water retention, reduces erosion, and actively stores carbon from the atmosphere.'
      },
      {
        question: 'How does food waste contribute to climate change?',
        options: ['It makes people hungry.', 'It represents wasted energy, water, and land, and produces methane in landfills.', 'It is expensive for supermarkets to throw away.', 'It doesn\'t contribute to climate change.'],
        correctAnswer: 'It represents wasted energy, water, and land, and produces methane in landfills.',
        explanation: 'All the resources used to grow, process, and transport wasted food are also wasted. Then, when organic waste decomposes without oxygen in a landfill, it generates methane, a potent greenhouse gas.'
      }
    ],
  },
  // Module 4: Climate Policy & Economics
  {
    id: 'policy-1',
    module: 'Climate Policy & Economics',
    title: 'Carbon Pricing: Taxes vs. Cap-and-Trade',
    description: 'Understanding the two major market-based mechanisms for reducing emissions.',
    content: [
      'Carbon pricing is an economic tool designed to make polluters pay for their CO₂ emissions. The goal is to create a financial incentive to reduce pollution. There are two main approaches: a carbon tax and a cap-and-trade system.',
      'A Carbon Tax is straightforward: the government sets a direct price (a tax) per ton of CO₂ emitted. This gives companies certainty about the price of polluting, but not the level of emissions reductions that will be achieved.',
      'A Cap-and-Trade system is different. The government sets a firm limit, or "cap," on the total amount of emissions allowed in a sector. It then issues permits (allowances) for those emissions. Companies can "trade" these permits. If a company pollutes less than its allowance, it can sell the extra permits to a company that polluted more. This gives certainty about the amount of emission reductions, but not the price.',
      'The debate over which is "better" is complex. Taxes are simpler to administer, while cap-and-trade systems guarantee a specific emissions outcome and can foster a market for innovation. Both have been implemented in different parts of the world with varying degrees of success.'
    ],
    quiz: [
      {
        question: 'In a cap-and-trade system, what does the "cap" refer to?',
        options: ['The maximum price a permit can sell for.', 'A hat worn by regulators.', 'A limit on the total amount of emissions allowed.', 'The tax rate on carbon.'],
        correctAnswer: 'A limit on the total amount of emissions allowed.',
        explanation: 'The "cap" is a legally binding limit on total emissions from a group of polluters. This cap is gradually lowered over time to ensure emissions reductions.'
      },
      {
        question: 'What is the main advantage of a carbon tax over a cap-and-trade system?',
        options: ['It guarantees a specific level of emission cuts.', 'It provides price certainty for businesses.', 'It is more popular with polluters.', 'It creates a new market for trading.'],
        correctAnswer: 'It provides price certainty for businesses.',
        explanation: 'With a tax, businesses know exactly how much they will have to pay for each ton of carbon they emit, making it easier to plan investments in cleaner technology.'
      },
    ],
  },
  {
    id: 'policy-2',
    module: 'Climate Policy & Economics',
    title: 'The Role of International Agreements',
    description: 'From Kyoto to Paris: The evolution of global climate cooperation.',
    content: [
      'Climate change is a global problem, requiring international cooperation. The first major step was the 1997 Kyoto Protocol, which set binding emissions reduction targets for developed countries. However, it was hampered by the fact that the USA never ratified it and major emerging economies like China and India had no binding targets.',
      'The 2015 Paris Agreement represented a paradigm shift. Instead of top-down targets, it uses a bottom-up approach. Each country sets its own voluntary targets, known as Nationally Determined Contributions (NDCs).',
      'The core goal of the Paris Agreement is to limit global warming to well below 2°C, and preferably to 1.5°C, compared to pre-industrial levels. The agreement includes a "ratchet mechanism," where countries are expected to submit progressively more ambitious NDCs every five years.',
      'While the Paris Agreement was a landmark for global participation, its reliance on voluntary commitments means its success depends entirely on the political will of individual nations to follow through and increase their ambitions over time.'
    ],
    quiz: [
      {
        question: 'What was a major structural difference between the Kyoto Protocol and the Paris Agreement?',
        options: ['Kyoto was voluntary, while Paris has mandatory targets.', 'Kyoto focused on developing countries, while Paris focuses on developed ones.', 'Kyoto had top-down mandatory targets for developed nations, while Paris uses bottom-up voluntary NDCs for all nations.', 'Kyoto was successful, while Paris has failed.'],
        correctAnswer: 'Kyoto had top-down mandatory targets for developed nations, while Paris uses bottom-up voluntary NDCs for all nations.',
        explanation: 'The Paris Agreement moved away from the Kyoto model of imposing targets on a few countries. Instead, it allows every country to determine its own commitment (NDC), which led to near-universal participation.'
      },
      {
        question: 'What is a "Nationally Determined Contribution" (NDC)?',
        options: ['A country\'s mandatory emissions target set by the UN.', 'A country\'s voluntary climate action plan under the Paris Agreement.', 'The amount of money a country contributes to the Green Climate Fund.', 'A scientific report on a country\'s climate impacts.'],
        correctAnswer: 'A country\'s voluntary climate action plan under the Paris Agreement.',
        explanation: 'NDCs are the heart of the Paris Agreement. Each country submits its own plan outlining how it will reduce its emissions and adapt to climate impacts.'
      },
    ],
  },
  {
    id: 'policy-3',
    module: 'Climate Policy & Economics',
    title: 'Climate Justice & Equity',
    description: 'Why the impacts and solutions to climate change are not one-size-fits-all.',
    content: [
      'The concept of "climate justice" is a critical part of the climate conversation. It acknowledges that the burdens of climate change—from extreme weather to economic disruption—are not felt equally. The world\'s poorest and most marginalized communities, who have contributed the least to the problem, are often the most vulnerable to its impacts.',
      'This is linked to the principle of "Common But Differentiated Responsibilities." This principle recognizes that while all countries have a shared responsibility to address climate change, richer, developed nations have a greater historical responsibility for emissions and a greater capacity to act.',
      'Climate justice also means ensuring that the transition to a green economy is fair and equitable. A "Just Transition" aims to protect workers and communities who depend on fossil fuel industries, providing them with new opportunities, training, and social support as the economy decarbonizes.',
      'Therefore, effective climate policy must not only reduce emissions but also address these underlying inequalities, ensuring that solutions are inclusive and support those most affected by the climate crisis.'
    ],
    quiz: [
      {
        question: 'What is the core idea of "climate justice"?',
        options: ['That all countries should have the exact same emissions targets.', 'That the burdens and solutions to climate change must be fair and equitable.', 'That climate change is a legal issue to be solved in court.', 'That we should prioritize economic growth over climate action.'],
        correctAnswer: 'That the burdens and solutions to climate change must be fair and equitable.',
        explanation: 'Climate justice focuses on the ethical and political dimensions of climate change, demanding that the people least responsible for the problem are not the ones who suffer the most from it.'
      },
      {
        question: 'A "Just Transition" refers to:',
        options: ['A transition to a new political system.', 'Moving all cities to higher ground.', 'A rapid and chaotic shift to renewable energy.', 'Ensuring the shift to a green economy is fair to workers and communities.'],
        correctAnswer: 'Ensuring the shift to a green economy is fair to workers and communities.',
        explanation: 'A Just Transition means that the move away from fossil fuels must be managed to ensure that workers in those industries (like coal miners) and their communities receive support, retraining, and new economic opportunities.'
      }
    ],
  },
  // Module 5: Climate Adaptation Strategies
  {
    id: 'adaptation-1',
    module: 'Climate Adaptation Strategies',
    title: 'Engineered vs. Nature-Based Resilience',
    description: 'Comparing "grey" infrastructure and "green" solutions for climate adaptation.',
    content: [
      'Climate adaptation involves adjusting to the current and future effects of climate change. There are two broad categories of solutions: "grey" engineered solutions and "green" nature-based solutions.',
      '"Grey" infrastructure refers to traditional, human-engineered projects. Think of concrete sea walls to protect against storm surges, larger drainage pipes for heavier rainfall, or air conditioning systems for heatwaves. These are often effective for a specific, predictable problem but can be expensive and inflexible.',
      '"Green" or nature-based solutions leverage the power of ecosystems. For example, instead of a sea wall, restoring coastal mangrove forests and wetlands can dissipate storm energy and absorb water. Instead of bigger pipes, creating urban green spaces and "sponge parks" can absorb and filter stormwater naturally.',
      'Often, the best approach is a hybrid one, combining green and grey infrastructure. Nature-based solutions can provide co-benefits like improved biodiversity, air quality, and recreation, but may not be sufficient in all cases. The challenge is to integrate ecological thinking into urban and coastal planning.'
    ],
    quiz: [
      {
        question: 'Building a large concrete sea wall is an example of what type of adaptation strategy?',
        options: ['Nature-based solution', '"Green" infrastructure', '"Grey" infrastructure', 'A hybrid approach'],
        correctAnswer: '"Grey" infrastructure',
        explanation: '"Grey" infrastructure refers to traditional, human-built structures like sea walls, dams, and pipes, which are used to control and manage natural processes.'
      },
      {
        question: 'Which of the following is a "co-benefit" often associated with nature-based solutions?',
        options: ['They are always cheaper than grey infrastructure.', 'They require no maintenance.', 'They can also improve local biodiversity and water quality.', 'They work instantly upon implementation.'],
        correctAnswer: 'They can also improve local biodiversity and water quality.',
        explanation: 'Unlike a concrete wall, restoring a wetland not only protects from flooding but also creates habitat for wildlife, purifies water, and provides recreational space, offering multiple benefits from one project.'
      },
    ],
  },
  {
    id: 'adaptation-2',
    module: 'Climate Adaptation Strategies',
    title: 'Climate-Resilient Agriculture',
    description: 'How farming is changing to cope with a more extreme and unpredictable climate.',
    content: [
      'Agriculture is extremely vulnerable to climate change, facing challenges from droughts, floods, heat stress, and shifting growing seasons. Climate-resilient agriculture aims to adapt farming systems to these new realities.',
      'One key strategy is improving soil health. Practices like no-till farming (not plowing the soil), planting cover crops, and agroforestry (integrating trees with crops) help soil retain more water, making it more resistant to drought. Healthy soil is also more resilient to erosion during heavy rainfall.',
      'Crop diversification is another vital tool. Instead of relying on a single monoculture crop, farmers can plant a variety of crops, including more drought-tolerant or heat-resistant traditional varieties. This spreads risk; if one crop fails due to a specific climate event, others may survive.',
      'Advanced weather forecasting and early warning systems also play a role, allowing farmers to make better decisions about planting, harvesting, and irrigation. It\'s about combining modern technology with traditional, sustainable farming wisdom.'
    ],
    quiz: [
      {
        question: 'How does "no-till farming" contribute to climate resilience?',
        options: ['It uses more fertilizer.', 'It helps the soil retain more moisture to better withstand drought.', 'It requires more machinery.', 'It only works for a single type of crop.'],
        correctAnswer: 'It helps the soil retain more moisture to better withstand drought.',
        explanation: 'By not disturbing the soil, no-till farming allows a healthy soil structure and organic matter to build up, which acts like a sponge, holding water for longer periods.'
      },
      {
        question: 'Why is crop diversification considered an important adaptation strategy?',
        options: ['It makes the farm look nicer.', 'It reduces the risk of total crop failure if a single climate event affects one particular plant.', 'It guarantees higher profits every year.', 'It simplifies the farming process.'],
        correctAnswer: 'It reduces the risk of total crop failure if a single climate event affects one particular plant.',
        explanation: 'Monocultures are very vulnerable. If a pest or drought targets that one specific crop, the entire harvest can be lost. Diversification is like not putting all your eggs in one basket.'
      },
    ],
  },
  {
    id: 'adaptation-3',
    module: 'Climate Adaptation Strategies',
    title: 'Personal and Community Resilience',
    description: 'Building capacity to withstand and recover from climate shocks.',
    content: [
      'Adaptation isn\'t just about large-scale infrastructure; it\'s also about building personal and community resilience. This involves social and behavioral changes that help us cope with climate impacts.',
      'At a personal level, this can mean creating a household emergency plan for events like heatwaves, floods, or wildfires. It also involves being aware of vulnerable neighbors—such as the elderly or those with health conditions—and creating community support networks.',
      'Community resilience involves creating local systems that can withstand shocks. This includes establishing local food networks like community gardens and farmers\' markets, which are less vulnerable to long-distance supply chain disruptions. Creating neighborhood cooling centers for heatwaves is another example.',
      'Building social cohesion is a powerful form of resilience. Communities where people know and trust their neighbors are better able to organize, share resources, and recover together after an extreme weather event. Climate adaptation starts at the hyper-local level.'
    ],
    quiz: [
      {
        question: 'Which of the following is the best example of community resilience?',
        options: ['Every household buying their own powerful generator.', 'A neighborhood establishing a shared cooling center and a check-in system for vulnerable residents.', 'Waiting for the government to solve all local problems.', 'Ignoring extreme weather warnings.'],
        correctAnswer: 'A neighborhood establishing a shared cooling center and a check-in system for vulnerable residents.',
        explanation: 'Community resilience is about collective action and social infrastructure. Shared resources and support networks are more effective and equitable than individual, isolated solutions.'
      },
      {
        question: 'How does "social cohesion" contribute to climate adaptation?',
        options: ['It makes no difference.', 'It ensures everyone agrees on politics.', 'It helps communities organize and share resources effectively during and after a crisis.', 'It is only useful for planning parties.'],
        correctAnswer: 'It helps communities organize and share resources effectively during and after a crisis.',
        explanation: 'Trust and social connections are the foundation of a community\'s ability to respond to a crisis. When people know and help their neighbors, the entire community is safer and recovers faster.'
      },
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
