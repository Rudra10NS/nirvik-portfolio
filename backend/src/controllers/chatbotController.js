export async function chatbotRespond(req, res) {
  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: 'message is required' });

    const userMessage = message.toLowerCase().trim();

    let reply = '';
    
    // Greetings
    if (userMessage.includes('hi') || userMessage.includes('hello') || userMessage.includes('hey')) {
      reply = "Hello! I can help you learn about Rudra's background, projects, and experience. Feel free to ask me anything!";
    }
    // About/Introduction
    else if (userMessage.includes('who') || userMessage.includes('about') || userMessage.includes('introduce')) {
      reply = "Rudra is a versatile Computer Science & Engineering graduate with strong foundations in software development, AI/ML, and system design. He combines academic excellence with practical experience in research, teaching, and leadership.";
    }
    // Contact Information
    else if (userMessage.includes('contact') || userMessage.includes('email') || userMessage.includes('linkedin') || userMessage.includes('github') || userMessage.includes('reach')) {
      reply = `Contact Information:
📧 Email: nsrudra10@gmail.com
💼 LinkedIn: linkedin.com/in/nsrudra
💻 GitHub: github.com/Rudra10NS

Feel free to reach out for collaborations or opportunities!`;
    }
    // Education
    else if (userMessage.includes('education') || userMessage.includes('degree') || userMessage.includes('university') || userMessage.includes('brac') || userMessage.includes('study')) {
      reply = `Education Background:
🎓 B.Sc. in Computer Science and Engineering - BRAC University
📚 Higher Secondary Certificate - Rajshahi Govt. City College
📚 Secondary School Certificate - Raninagar Pilot Govt. Model High School`;
    }
    // Thesis
    else if (userMessage.includes('thesis') || userMessage.includes('research') || userMessage.includes('paper')) {
      reply = `Thesis Project: "Hierarchical Transformer-Based Semantic Segmentation"
      
🔬 Developed deep learning model for surgical image segmentation
🛠️ Implemented BiFPN for multi-scale feature fusion
📊 Used PyTorch with transformer architecture
🎯 Focused on medical imaging applications`;
    }
    // Skills
    else if (userMessage.includes('skill') || userMessage.includes('technology') || userMessage.includes('programming') || userMessage.includes('expert')) {
      reply = `Technical Skills:

💻 Programming: Python, Java, C, C++, Arduino
🤖 AI/ML: PyTorch, OpenCV, Deep Learning, Computer Vision
🌐 Web Development: Spring Boot, MERN Stack, PHP, MySQL
🗄️ Databases: MongoDB, MySQL
🔧 Tools: Git, Linux, Docker, LaTeX
⚡ Hardware: Arduino, Raspberry Pi, Sensor Integration`;
    }
    // Projects
    else if (userMessage.includes('project') || userMessage.includes('work') || userMessage.includes('build') || userMessage.includes('develop')) {
      reply = `Notable Projects:

🤖 AI/Computer Vision:
• Lung Cancer Prediction - Medical image classification
• Leaf Disease Detection - U-Net + BiFPN for agriculture
• Surgical Image Segmentation - Transformer-based model

🌐 Web Development:
• Journaling Web App - Spring Boot + MongoDB
• Thesis Management System - MERN stack
• Climate Analysis System - Data visualization
• Bus e-Ticketing System - PHP + MySQL

⚡ IoT/Robotics:
• Smart Poultry Farm - Arduino automation
• Farming Robot - Agricultural automation
• Surveillance Bot - Raspberry Pi monitoring

📱 Mobile App:
• Space Travel App - Flutter educational app`;
    }
    // Experience
    else if (userMessage.includes('experience') || userMessage.includes('work') || userMessage.includes('job') || userMessage.includes('professional')) {
      reply = `Professional Experience:

👨‍🏫 Undergraduate Teaching Assistant - BRAC University
• Conducted tutorial sessions for Numerical Methods and OOP
• Graded assignments and provided student mentoring
• Prepared supplementary learning materials

💼 Leadership Roles:
• Treasurer - BRAC University Entrepreneurship Forum
• Director of Research & Publication - BUEDF
• Organizer - Raninagar Youth Development Organization`;
    }
    // Achievements
    else if (userMessage.includes('achievement') || userMessage.includes('award') || userMessage.includes('nasa') || userMessage.includes('recognition')) {
      reply = `Achievements & Recognition:

🚀 NASA Space Apps Challenge - Selected as Local Competitor (2024, 2025)
🎓 Academic excellence in Computer Science
🏆 Leadership in university organizations
🌍 Community service and volunteering`;
    }
    // Languages
    else if (userMessage.includes('language') || userMessage.includes('speak') || userMessage.includes('bangla') || userMessage.includes('english')) {
      reply = `Language Proficiency:
🇧🇩 Bangla - Native
🇬🇧 English - Proficient  
🇮🇳 Hindi - Fluent (Speaking)
🇫🇷 French - Elementary`;
    }
    // Default response
    else {
      reply = "I'd be happy to tell you more! You can ask about:\n• Projects and technical work\n• Education background\n• Professional experience\n• Skills and technologies\n• Contact information\n• Or anything else you're curious about!";
    }

    return res.json({ reply });
  } catch (error) {
    console.error('Chatbot error:', error);
    return res.status(500).json({ error: 'Unable to process your message at the moment.' });
  }
}