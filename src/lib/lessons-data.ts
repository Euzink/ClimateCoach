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
    description: 'Understand what greenhouse gases are and how they warm the planet.',
    content: [
      'The Earth has a natural greenhouse effect, which is crucial for life. Certain gases in the atmosphere, like carbon dioxide (CO₂), methane (CH₄), and water vapor, trap some of the sun\'s heat, acting like a blanket to keep our planet warm enough for us to live on.',
      'Human activities since the Industrial Revolution have significantly increased the concentration of these gases, especially CO₂. The primary source is the burning of fossil fuels like coal, oil, and natural gas for energy and transportation.',
      'This enhancement of the natural greenhouse effect is called global warming. It leads to a gradual increase in the Earth\'s average temperature, which in turn drives broader changes in our climate system.',
      'Think of it like adding extra blankets on a bed. The first blanket makes it comfortable, but adding too many more will make it uncomfortably hot. That\'s what we\'re doing to our planet.'
    ],
    quiz: [
      {
        question: 'What is the primary human activity increasing greenhouse gases?',
        options: ['Farming', 'Deforestation', 'Burning fossil fuels', 'Breathing'],
        correctAnswer: 'Burning fossil fuels',
      },
      {
        question: 'Which gas is the most significant contributor to the enhanced greenhouse effect?',
        options: ['Oxygen', 'Methane', 'Carbon Dioxide (CO₂)', 'Water Vapor'],
        correctAnswer: 'Carbon Dioxide (CO₂)',
      },
    ],
  },
  {
    id: 'causes-2',
    module: 'Causes of Climate Change',
    title: 'Fossil Fuels and Energy',
    description: 'Learn how our energy consumption contributes to climate change.',
    content: [
        'The majority of the world\'s energy comes from burning fossil fuels. This powers our homes, industries, and transportation systems.',
        'When coal, oil, and natural gas are burned, they release large amounts of carbon dioxide into the atmosphere. This CO₂ can stay in the atmosphere for hundreds of years, continuously trapping heat.',
        'Electricity generation is one of the largest sources. Many power plants burn coal or natural gas. Similarly, most cars, trucks, ships, and planes run on petroleum-based fuels like gasoline and diesel.',
        'The global demand for energy is rising as populations and economies grow, which puts even more pressure on our climate unless we transition to cleaner energy sources.'
    ],
    quiz: [
        {
            question: 'What is released when fossil fuels are burned?',
            options: ['Oxygen', 'Carbon Dioxide', 'Hydrogen', 'Steam'],
            correctAnswer: 'Carbon Dioxide',
        },
        {
            question: 'Which of these is NOT a fossil fuel?',
            options: ['Coal', 'Oil', 'Uranium', 'Natural Gas'],
            correctAnswer: 'Uranium',
        },
    ],
  },
   {
    id: 'causes-3',
    module: 'Causes of Climate Change',
    title: 'Deforestation and Land Use',
    description: 'How cutting down forests impacts the climate.',
    content: [
        'Forests are crucial carbon sinks, meaning they absorb CO₂ from the atmosphere through photosynthesis. Trees store this carbon in their trunks, branches, and roots.',
        'When forests are cleared for agriculture, urban development, or other reasons (a process called deforestation), this stored carbon is released back into the atmosphere, often through burning. This contributes significantly to the greenhouse effect.',
        'Furthermore, the loss of trees means less CO₂ is absorbed from the atmosphere in the future. It\'s a double impact: releasing stored carbon while also reducing the planet\'s capacity to clean the air.',
        'Protecting and restoring forests is one of the most effective natural climate solutions we have.'
    ],
    quiz: [
        {
            question: 'What do forests do that helps fight climate change?',
            options: ['Produce oxygen', 'Provide shade', 'Absorb CO₂', 'Filter water'],
            correctAnswer: 'Absorb CO₂',
        },
        {
            question: 'What is the term for clearing forests on a large scale?',
            options: ['Reforestation', 'Afforestation', 'Deforestation', 'Gardening'],
            correctAnswer: 'Deforestation',
        },
    ],
  },
  // Module 2: Impacts of Climate Change
  {
    id: 'impacts-1',
    module: 'Impacts of Climate Change',
    title: 'Rising Temperatures and Heatwaves',
    description: 'The most direct consequence of global warming.',
    content: [
      'The most direct impact of climate change is the increase in global average temperatures. While a few degrees might not sound like much, this average hides much larger extremes.',
      'This warming leads to more frequent and intense heatwaves, which are prolonged periods of excessively hot weather. These can be dangerous for human health, particularly for vulnerable populations like the elderly and young children.',
      'Higher temperatures also have major effects on ecosystems, agriculture (stressing crops and livestock), and water supplies.'
    ],
    quiz: [
      {
        question: 'What is a primary health risk of rising temperatures?',
        options: ['Frostbite', 'More rainfall', 'Heatwaves', 'Colder winters'],
        correctAnswer: 'Heatwaves',
      }
    ],
  },
  {
    id: 'impacts-2',
    module: 'Impacts of Climate Change',
    title: 'Melting Ice and Rising Sea Levels',
    description: 'Why the oceans are rising and what it means for coastal areas.',
     content: [
      'As the planet warms, the massive ice sheets in Greenland and Antarctica, as well as glaciers around the world, are melting at an accelerated rate. This meltwater flows into the oceans.',
      'Additionally, as the ocean water itself warms, it expands (a process called thermal expansion). This also contributes to rising sea levels.',
      'Rising seas threaten coastal communities worldwide with increased flooding, erosion, and the contamination of freshwater supplies with salt water. Millions of people living in low-lying areas are at risk of displacement.'
    ],
    quiz: [
      {
        question: 'What are the two main causes of sea-level rise?',
        options: ['More rain and bigger rivers', 'Melting ice and thermal expansion', 'More ships and ocean construction', 'Tectonic plate shifts'],
        correctAnswer: 'Melting ice and thermal expansion',
      }
    ],
  },
  // Module 3: Solutions to Climate Change
  {
    id: 'solutions-1',
    module: 'Solutions to Climate Change',
    title: 'Renewable Energy Sources',
    description: 'Harnessing the power of sun, wind, and water.',
     content: [
      'Transitioning away from fossil fuels to renewable energy is the cornerstone of climate action. Renewable sources generate electricity with few or no greenhouse gas emissions.',
      'Solar power uses photovoltaic (PV) panels to convert sunlight directly into electricity. Wind power uses turbines to capture energy from the wind. Hydropower utilizes the flow of water in rivers to spin turbines.',
      'Other renewable sources include geothermal energy (heat from the Earth\'s core) and biomass (energy from organic materials). The costs of solar and wind power have dropped dramatically, making them competitive with fossil fuels in many places.'
    ],
    quiz: [
      {
        question: 'Which of the following is NOT a renewable energy source?',
        options: ['Solar', 'Natural Gas', 'Wind', 'Hydropower'],
        correctAnswer: 'Natural Gas',
      }
    ],
  },
  {
    id: 'solutions-2',
    module: 'Solutions to Climate Change',
    title: 'Energy Efficiency and Conservation',
    description: 'The cheapest, cleanest energy is the energy we don\'t use.',
     content: [
      'While we build out new clean energy sources, it\'s equally important to reduce our overall energy consumption. Energy efficiency means using less energy to perform the same task.',
      'This can be achieved through better technology, such as LED light bulbs, energy-efficient appliances, and well-insulated buildings that require less heating and cooling.',
      'Energy conservation is about changing behaviors to save energy, like turning off lights when leaving a room, using public transport, or reducing unnecessary travel. Both efficiency and conservation are critical for a faster, cheaper energy transition.'
    ],
    quiz: [
      {
        question: 'What is the main goal of energy efficiency?',
        options: ['Using more energy', 'Using the same energy for more tasks', 'Using less energy for the same task', 'Finding new energy sources'],
        correctAnswer: 'Using less energy for the same task',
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
