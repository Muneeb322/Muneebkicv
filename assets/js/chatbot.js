/* ============================================
   AI Chatbot - Muneeb's Portfolio Assistant
   Smart responses about skills, projects, and experience
   ============================================ */

class PortfolioChatbot {
  constructor() {
    this.toggle = document.getElementById('chatbotToggle');
    this.window = document.getElementById('chatbotWindow');
    this.close = document.getElementById('chatbotClose');
    this.input = document.getElementById('chatbotInput');
    this.send = document.getElementById('chatbotSend');
    this.messages = document.getElementById('chatbotMessages');

    if (!this.toggle) return;

    this.knowledge = {
      name: 'Muhammad Muneeb Saeed',
      email: 'saeedmuneeb531@gmail.com',
      phone: '0304-7191923',
      location: 'Multan, Pakistan',
      degree: 'BS Computer Science',
      university: 'MNS University of Agriculture, Multan',
      cgpa: '3.61 / 4.00',
      graduation: '2021 - 2025',
      technicalSkills: ['HTML', 'CSS', 'JavaScript', 'SQL', 'MySQL', 'MongoDB', 'Data Management', 'MS Office'],
      softSkills: ['Communication', 'Team Collaboration', 'Time Management', 'Multitasking', 'Work Under Pressure', 'Data Ethics'],
      tools: ['MS Excel', 'MS Word', 'PowerPoint', 'Git & GitHub', 'VS Code'],
      project: 'Marble Management System - A comprehensive system to manage inventory, sales, and customer records with analytical reports and transaction monitoring.',
      experience: 'PSEB Apprenticeship at Ace Connect in Multan (Continuing)',
      languages: ['English', 'Urdu', 'Punjabi'],
      interests: ['Information Technology', 'Software Learning', 'Data Management', 'Documentation']
    };

    this.responses = this.buildResponses();
    this.init();
  }

  buildResponses() {
    const k = this.knowledge;
    return [
      {
        patterns: ['hello', 'hi', 'hey', 'greetings', 'salam', 'assalam'],
        response: `Hello! Welcome to ${k.name}'s portfolio. I can tell you about his skills, education, projects, or experience. What would you like to know?`
      },
      {
        patterns: ['name', 'who', 'about', 'introduce', 'tell me about'],
        response: `${k.name} is a ${k.degree} graduate from ${k.university} with a CGPA of ${k.cgpa}. He's passionate about web development, database management, and building efficient digital solutions.`
      },
      {
        patterns: ['skill', 'technologies', 'tech stack', 'what can', 'abilities', 'expertise'],
        response: `Muneeb has strong skills in:\n\n**Technical:** ${k.technicalSkills.join(', ')}\n**Soft Skills:** ${k.softSkills.join(', ')}\n**Tools:** ${k.tools.join(', ')}`
      },
      {
        patterns: ['education', 'university', 'degree', 'study', 'cgpa', 'gpa', 'college', 'academic'],
        response: `**Education:** ${k.degree}\n**University:** ${k.university}\n**Duration:** ${k.graduation}\n**CGPA:** ${k.cgpa}\n\nHe graduated with excellent academic performance!`
      },
      {
        patterns: ['project', 'work', 'portfolio', 'built', 'developed', 'marble'],
        response: `**Featured Project:** ${k.project}\n\nThis was his Final Year Project where he demonstrated skills in database management, analytics, and full-stack development.`
      },
      {
        patterns: ['experience', 'job', 'career', 'internship', 'apprentice', 'pseb', 'ace connect'],
        response: `**Current:** ${k.experience}\n\nMuneeb is actively gaining professional experience through the Pakistan Software Export Board apprenticeship program.`
      },
      {
        patterns: ['contact', 'email', 'phone', 'reach', 'hire', 'connect'],
        response: `You can reach ${k.name} at:\n\n**Email:** ${k.email}\n**Phone:** ${k.phone}\n**Location:** ${k.location}\n\nFeel free to use the contact form on this page!`
      },
      {
        patterns: ['language', 'speak'],
        response: `Muneeb speaks ${k.languages.join(', ')} fluently. This multilingual ability enhances his communication skills in diverse professional settings.`
      },
      {
        patterns: ['interest', 'hobby', 'passion', 'like'],
        response: `Muneeb is interested in: ${k.interests.join(', ')}. He's always eager to learn new technologies and contribute to meaningful projects.`
      },
      {
        patterns: ['location', 'where', 'city', 'country', 'live'],
        response: `Muneeb is based in ${k.location}. He's open to both local and remote opportunities.`
      },
      {
        patterns: ['html', 'css', 'javascript', 'web', 'frontend', 'front-end'],
        response: `Muneeb has strong web development skills in HTML5, CSS3, and JavaScript. He built this very portfolio website showcasing modern web technologies with animations, PWA support, and AI chatbot integration!`
      },
      {
        patterns: ['database', 'sql', 'mysql', 'mongo', 'data'],
        response: `Muneeb has knowledge in both SQL (MySQL) and NoSQL (MongoDB) databases. His Marble Management System project demonstrates his ability to design and implement database-driven applications.`
      },
      {
        patterns: ['thank', 'thanks', 'bye', 'goodbye'],
        response: `You're welcome! Thank you for visiting ${k.name}'s portfolio. Feel free to reach out anytime through the contact section. Have a great day!`
      },
      {
        patterns: ['help', 'what can you', 'options', 'commands'],
        response: `I can help you with:\n\n- **About Muneeb** - Who he is\n- **Skills** - Technical & soft skills\n- **Education** - Academic background\n- **Projects** - Featured work\n- **Experience** - Professional journey\n- **Contact** - How to reach him\n- **Languages** - Languages spoken\n\nJust type your question!`
      }
    ];
  }

  init() {
    this.toggle.addEventListener('click', () => this.toggleChat());
    this.close.addEventListener('click', () => this.toggleChat());
    this.send.addEventListener('click', () => this.handleSend());
    this.input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleSend();
    });
  }

  toggleChat() {
    this.window.classList.toggle('active');
    if (this.window.classList.contains('active')) {
      this.input.focus();
    }
  }

  handleSend() {
    const text = this.input.value.trim();
    if (!text) return;

    this.addMessage(text, 'user');
    this.input.value = '';

    // Show typing indicator
    this.showTyping();

    // Simulate AI processing delay
    setTimeout(() => {
      this.removeTyping();
      const response = this.getResponse(text);
      this.addMessage(response, 'bot');
    }, 800 + Math.random() * 700);
  }

  getResponse(input) {
    const lower = input.toLowerCase();

    let bestMatch = null;
    let bestScore = 0;

    for (const item of this.responses) {
      let score = 0;
      for (const pattern of item.patterns) {
        if (lower.includes(pattern)) {
          score += pattern.length;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch) {
      return bestMatch.response;
    }

    return `That's an interesting question! I'm Muneeb's portfolio assistant and I can help with information about his skills, education, projects, experience, and contact details. Try asking about any of these topics!`;
  }

  addMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;

    // Convert markdown-like bold to HTML
    const formattedText = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');

    messageDiv.innerHTML = `
      <div class="message-content">
        <p>${formattedText}</p>
      </div>
    `;

    this.messages.appendChild(messageDiv);
    this.messages.scrollTop = this.messages.scrollHeight;
  }

  showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot typing-indicator';
    typingDiv.innerHTML = `
      <div class="message-content">
        <div class="typing-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    this.messages.appendChild(typingDiv);
    this.messages.scrollTop = this.messages.scrollHeight;
  }

  removeTyping() {
    const typing = this.messages.querySelector('.typing-indicator');
    if (typing) typing.remove();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new PortfolioChatbot();
});
