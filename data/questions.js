// 问题配置文件
window.BQ_QUESTIONS = {
    categories: [
        { id: 'general', name: 'General Behavioral', count: 11 },
        { id: 'ambiguity', name: 'Project & Ambiguity', count: 5 },
        { id: 'technical', name: 'Technical & Role', count: 7 },
        { id: 'mentoring', name: 'Mentoring & Leadership', count: 5 },
        { id: 'team', name: 'Team Dynamics', count: 7 },
        { id: 'goals', name: 'Goals & Manager', count: 5 },
        { id: 'deadline', name: 'Deadline & Process', count: 5 },
        { id: 'misc', name: 'Miscellaneous', count: 6 }
    ],
    questions: [
        // General Behavioral Questions (1-11)
        { id: 'general-01', category: 'general', question: 'Tell me about a time when your manager set reasonable demands. Follow up: Describe a situation with unreasonable demands.' },
        { id: 'general-02', category: 'general', question: 'Tell me about one of the biggest accomplishments in your career so far.' },
        { id: 'general-03', category: 'general', question: 'Tell me about a time when you faced a challenging situation at work.' },
        { id: 'general-04', category: 'general', question: 'How do you manage multiple priorities? Do you prefer working in a dynamic environment with changing priorities or doing the same type of work repeatedly?' },
        { id: 'general-05', category: 'general', question: 'Tell me about a time you set a goal for yourself and how you approached achieving it.' },
        { id: 'general-06', category: 'general', question: 'Describe a positive leadership or managerial style you liked from one of your previous managers. How did it influence your work style?' },
        { id: 'general-07', category: 'general', question: 'Tell me about a time when you received critical feedback from your manager. How did you respond, and what actions did you take to improve?' },
        { id: 'general-08', category: 'general', question: 'Describe a situation where you had a disagreement with a colleague or manager. How did you resolve the conflict, and what was the outcome?' },
        { id: 'general-09', category: 'general', question: 'How do you prioritize and manage multiple tasks or projects? Provide an example of a time when you successfully juggled several tasks at once.' },
        { id: 'general-10', category: 'general', question: 'Tell me about a time you had to manage a critical project under tight deadlines. How did you ensure completion on time?' },
        { id: 'general-11', category: 'general', question: 'How do you handle situations where work assigned to you keeps getting de-prioritized and changed repeatedly? How would you feel about it?' },

        // Project and Ambiguity Questions (1-5)
        { id: 'ambiguity-01', category: 'ambiguity', question: 'Tell me about a time when you faced ambiguity in the requirements of a project.' },
        { id: 'ambiguity-02', category: 'ambiguity', question: 'Tell me about a time you had to get people on the same page about a decision.' },
        { id: 'ambiguity-03', category: 'ambiguity', question: 'How would you handle people who disagree with the majority decision on a non-work-related matter?' },
        { id: 'ambiguity-04', category: 'ambiguity', question: 'Tell me about a time you had to deal with last-minute changes in a project.' },
        { id: 'ambiguity-05', category: 'ambiguity', question: 'How would you prioritize tasks when facing multiple critical deadlines?' },

        // Technical and Role-Related Questions (1-7)
        { id: 'technical-01', category: 'technical', question: 'Imagine you\'re part of the Google Photos team, and your feature detects smiling faces in photos. How will you identify false positives and what actions will you take?' },
        { id: 'technical-02', category: 'technical', question: 'Tell me about a time when you had to work on multiple projects simultaneously.' },
        { id: 'technical-03', category: 'technical', question: 'Give an example of a challenging technical problem you faced recently. How did you solve it, and what was the result?' },
        { id: 'technical-04', category: 'technical', question: 'How do you ensure the quality of your code and that of your team? Can you provide an example where your focus on quality made a difference?' },
        { id: 'technical-05', category: 'technical', question: 'Describe a time when you encountered a significant bug or issue in production. How did you handle it?' },
        { id: 'technical-06', category: 'technical', question: 'Explain a situation where you misunderstood project requirements. How did you rectify it, and what did you learn?' },
        { id: 'technical-07', category: 'technical', question: 'Give an example of a time you had to quickly learn a new technology or tool. How did you approach it, and what was the outcome?' },

        // Mentoring and Leadership Questions (1-5)
        { id: 'mentoring-01', category: 'mentoring', question: 'Tell me about a time you advocated for yourself or someone on your team.' },
        { id: 'mentoring-02', category: 'mentoring', question: 'Describe a situation where you helped an underperforming team member improve.' },
        { id: 'mentoring-03', category: 'mentoring', question: 'How do you mentor junior team members? Can you share a successful mentoring experience?' },
        { id: 'mentoring-04', category: 'mentoring', question: 'What challenges have you faced when mentoring junior colleagues?' },
        { id: 'mentoring-05', category: 'mentoring', question: 'What would you do if a junior team member was not working properly and delaying tasks?' },

        // Team Dynamics and Conflict Resolution (1-7)
        { id: 'team-01', category: 'team', question: 'Describe a time when you had to work with someone outside your team.' },
        { id: 'team-02', category: 'team', question: 'Tell me about a situation where you had a conflict with a colleague and how you resolved it.' },
        { id: 'team-03', category: 'team', question: 'What would you do if your team was not bonding well?' },
        { id: 'team-04', category: 'team', question: 'Follow-up: How would your approach change if you were the team lead?' },
        { id: 'team-05', category: 'team', question: 'Tell me about a situation where you proposed an idea, but your team disagreed. How did you handle it?' },
        { id: 'team-06', category: 'team', question: 'Have you worked with cross-team members? Can you describe your experience and how it went?' },
        { id: 'team-07', category: 'team', question: 'Describe a time when you handled a colleague who was difficult to work with.' },

        // Goal Setting and Manager Expectations (1-5)
        { id: 'goals-01', category: 'goals', question: 'What is your idea of a perfect manager? Would you be the type of manager you described?' },
        { id: 'goals-02', category: 'goals', question: 'Tell me about a situation where you worked outside your role definition or responsibilities.' },
        { id: 'goals-03', category: 'goals', question: 'Tell me about a situation where you learned something valuable from a colleague.' },
        { id: 'goals-04', category: 'goals', question: 'Tell me about a time when your work was deprioritized mid-way through a project. How did you handle the situation?' },
        { id: 'goals-05', category: 'goals', question: 'What generally excites you? What areas of work would you like to explore?' },

        // Client, Deadline, and Process Improvement (1-5)
        { id: 'deadline-01', category: 'deadline', question: 'What would you do if you were going to miss a project deadline?' },
        { id: 'deadline-02', category: 'deadline', question: 'Suppose you are a product manager. After receiving all necessary approvals, a friend suggests a helpful change to your project. What do you do?' },
        { id: 'deadline-03', category: 'deadline', question: 'Describe a scenario where you improved a process or system within your team. What impact did it have?' },
        { id: 'deadline-04', category: 'deadline', question: 'Imagine working on a project with a strict deadline. How would you approach the situation?' },
        { id: 'deadline-05', category: 'deadline', question: 'What is the most challenging project you\'ve worked on?' },

        // Miscellaneous and Life Experience (1-6)
        { id: 'misc-01', category: 'misc', question: 'Describe a time when you solved a customer pain point.' },
        { id: 'misc-02', category: 'misc', question: 'What is the biggest hurdle you have faced in life? Why was it significant, and how did it affect you?' },
        { id: 'misc-03', category: 'misc', question: 'Why are you leaving your current organization?' },
        { id: 'misc-04', category: 'misc', question: 'Have you encountered unreasonable tasks from your manager? How did you handle them?' },
        { id: 'misc-05', category: 'misc', question: 'Describe a time when you had to make last-minute changes to your code. How did you feel about it?' },
        { id: 'misc-06', category: 'misc', question: 'How do you stay updated with the latest industry trends? Can you give an example of applying a new trend or technology in your work?' }
    ]
};

// 答案存储对象
window.BQ_ANSWERS = {};
