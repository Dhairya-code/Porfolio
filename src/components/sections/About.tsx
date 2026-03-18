'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Code2, Brain, Rocket, Target } from 'lucide-react';

export function About(): JSX.Element {
  const highlights = [
    {
      icon: Code2,
      title: 'Technical Skills',
      description: 'Java, Python, JavaScript, HTML & CSS — building real apps, not just theory',
    },
    {
      icon: Brain,
      title: 'AI Enthusiast',
      description: 'Comfortable working with AI tools, APIs, and AI-assisted development (vibe coding)',
    },
    {
      icon: Rocket,
      title: 'Project-Focused',
      description: 'Built a live hackathon app, a banking system, an expense tracker, and more',
    },
    {
      icon: Target,
      title: 'Fast Learner',
      description: 'Self-taught most of my stack — pick up new tools and technologies quickly',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Building, learning, and shipping real projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-2 hover:border-blue-500 transition-colors duration-300">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Who I Am</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                I'm a B.Tech CSE student (Lateral Entry, 2nd year) at Shri Ram Group of Colleges, Muzaffarnagar.
                I started with a Diploma in CSE and jumped straight into building real projects — a live AI news app,
                a full-stack banking system, and automation tools.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                I'm fluent in English — confident in speaking, writing, and professional communication.
                I work well independently and pick up new skills fast without needing hand-holding.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-purple-500 transition-colors duration-300">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">What I Do</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                I build apps using Java, Python, JavaScript, and TypeScript. I'm comfortable with AI tools,
                online platforms, and AI-assisted development. I use tools like GitHub, Vercel, and VS Code daily.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Outside of coding, I run Mind Fuel — a faceless content brand on YouTube and Instagram
                focused on self-improvement and tech. I manage everything from content strategy to affiliate marketing.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="border-2 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
                    <Icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">{item.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}