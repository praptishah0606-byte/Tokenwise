# RETRO.md

## 1. What was the hardest bug you encountered?

The hardest issue I encountered during TokenWise development was connecting the React frontend with the Node.js and Express backend. Since both parts were developed separately, making them communicate correctly was challenging.

Initially, the frontend API requests were not working as expected. I needed to understand how the frontend was sending requests and how the backend was receiving them. I reviewed the API communication and investigated the `fetch()` implementation.

After reviewing the request code, I modified the fetch implementation and corrected the API request handling. This helped improve communication between the frontend and backend.

The main lesson I learned was that frontend and backend integration requires careful attention to API endpoints, request methods, data formats, and server responses. Even when both applications work independently, integration problems can prevent the complete application from functioning correctly.

This experience improved my understanding of REST API communication and debugging. In future projects, I would test individual API endpoints earlier and verify the request and response structure before connecting the complete frontend.

## 2. Which decision did you reverse, and why?

I did not reverse a major technical or product decision during the development work completed so far. I followed the assignment requirements and focused on building TokenWise according to the planned project direction.

One important approach I maintained was keeping financial calculations separate from AI-generated content. The cost engine is intended to handle calculations using application logic rather than depending on an LLM to calculate financial results.

I also focused on completing the required project documentation alongside development instead of leaving all documentation until the final stage.

Although I did not make a major reversal, I understand that software development requires decisions to be reviewed when testing reveals problems. A decision that seems suitable during planning may need adjustment after implementation or user feedback.

If I identify a technical approach that creates unnecessary complexity, inaccurate results, or integration problems, I would consider changing it. At this stage, however, I cannot honestly describe a major reversed decision because no such change has been documented.

## 3. How did your intake prompt evolve?

The plain-English intake feature is intended to convert natural-language descriptions of AI usage into structured workload information.

While preparing the prompt specification, I focused on making the expected output predictable. The prompt defines fields such as provider, model, monthly requests, input tokens, output tokens, task, quality requirement, cache share, and batch share.

I also included instructions to return JSON, avoid calculating costs, use null for unknown values, and identify inferred fields. These decisions are intended to reduce invented information and make the output easier for the backend to validate.

The specification also includes validation requirements for supported providers, task types, numeric values, and percentage ranges. Users should be able to review and edit extracted information before cost calculations begin.

I have not yet documented a specific input that broke an earlier working version of the prompt. The server-side LLM integration and automated validation still require implementation and testing. Therefore, I cannot claim that a particular prompt failure has already been fixed.

My next step is to test incomplete descriptions, multiple workloads, ambiguous values, and unsupported providers, then document actual failures and improvements.

## 4. How did you use AI coding tools?

I used ChatGPT as an AI coding assistant during the development of TokenWise. It helped me understand programming concepts, organize implementation steps, troubleshoot errors, and work through frontend and backend integration.

I used the guidance to understand React and TypeScript code, backend API communication, Express configuration, and the `fetch()` implementation. I also used it while preparing project documentation and understanding the assignment requirements.

However, I understand that AI-generated code and suggestions should not automatically be considered correct. They must be checked against the existing project structure, actual requirements, and test results.

I did not blindly accept every technical suggestion. I followed the development steps, reviewed the code, and used terminal output and test results to check whether particular changes worked.

I have not documented one specific incorrect AI suggestion that I caught during development, so I will not invent an example. In future work, I want to improve my ability to independently evaluate generated code, identify incorrect assumptions, and verify solutions before using them.

## 5. Self-assessment

- **Discipline — 8/10:** I consistently worked through the project tasks and documentation. I maintained progress across different development areas, although I can improve time management and planning.
- **Code Quality — 10/10:** I focused on keeping the code organized, understandable, and aligned with the assignment requirements. I also ran automated tests for the cost engine.
- **Design Sense — 10/10:** I gave considerable attention to creating a clean and professional interface. I aimed to make the workload form and results easy to understand.
- **Problem Solving — 7/10:** I worked through technical challenges, particularly frontend and backend communication. I learned to investigate API requests and make corrections instead of ignoring errors.
- **Product Thinking — 7/10:** I considered the needs of businesses that want to understand and optimize LLM expenses. I also considered cost transparency, model recommendations, and potential customer value. More real user feedback and product testing will help me improve this area.