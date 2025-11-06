// ViralVault - AI Content Prediction Engine with Demo Fallback
console.log('🚀 ViralVault initialized with AI power');

class ViralVault {
  constructor() {
    this.apiUrl = 'http://localhost:3001/api';
    this.isLoggedIn = false;
    this.userToken = localStorage.getItem('viralvault_token');
    this.analysisHistory = JSON.parse(localStorage.getItem('analysis_history') || '[]');
    this.init();
  }

  init() {
    this.bindEvents();
    this.initModals();
    this.animateStats();
    this.initScrollEffects();
    this.initNavbarScroll();
    this.enhanceButtonInteractions();
    this.addParallaxEffect();
    this.enhanceModalAnimations();
  }

  bindEvents() {
    document.getElementById('startAnalysis')?.addEventListener('click', () => {
      this.showAnalysisSection();
    });
    document.getElementById('analyzeBtn')?.addEventListener('click', () => {
      this.analyzeContent();
    });
    document.getElementById('fileInput')?.addEventListener('change', (e) => {
      this.handleFileUpload(e);
    });
  }

  showAnalysisSection() {
    document.getElementById('analysisSection').style.display = 'block';
    document.getElementById('analysisSection').scrollIntoView({ behavior: 'smooth' });
  }

  async analyzeContent() {
    const content = document.getElementById('contentText').value;
    const hashtags = document.getElementById('hashtags').value;
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    if (!content && !hashtags) {
      alert('Please enter content or hashtags to analyze!');
      return;
    }
    
    analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    analyzeBtn.disabled = true;
    
    try {
      const response = await fetch(`${this.apiUrl}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, hashtags })
      });
      
      if (!response.ok) throw new Error('API unavailable');
      const result = await response.json();
      this.displayResults(result.analysis);
    } catch (error) {
      console.warn('Backend unavailable, using demo mode...');
      this.showDemoResults();
    }
    
    analyzeBtn.innerHTML = '<i class="fas fa-brain"></i> Analyze';
    analyzeBtn.disabled = false;
  }

  showDemoResults() {
    const demoScore = Math.floor(Math.random() * 25) + 75;
    const demoAnalysis = {
      viralScore: demoScore,
      predictedViews: Math.floor(Math.random() * 500000) + 50000,
      engagementRate: Math.floor(Math.random() * 8) + 2,
      shareProbability: Math.floor(Math.random() * 30) + 15,
      bestTimeToPost: this.getBestTime(),
      recommendations: this.generateRecommendations(demoScore),
      aiInsights: 'Demo mode active - This is a sample analysis based on our AI algorithms.'
    };
    this.displayResults(demoAnalysis);
  }

  displayResults(analysis) {
    const viralScore = analysis.viralScore || 0;
    const views = this.formatNumber(analysis.predictedViews || 0);
    const engagement = analysis.engagementRate || 0;
    const shareProb = analysis.shareProbability || 0;
    const bestTime = analysis.bestTimeToPost || this.getBestTime();
    
    document.getElementById('viralScore').textContent = viralScore;
    document.getElementById('predictedViews').textContent = views;
    document.getElementById('engagementRate').textContent = engagement + '%';
    document.getElementById('shareProbability').textContent = shareProb + '%';
    document.getElementById('bestTime').textContent = bestTime;
    
    const recommendations = analysis.recommendations || this.generateRecommendations(viralScore);
    document.getElementById('aiRecommendations').innerHTML = 
      recommendations.map(rec => `<p>${rec}</p>`).join('');
    
    const resultsElement = document.getElementById('results');
    resultsElement.style.display = 'block';
    resultsElement.scrollIntoView({ behavior: 'smooth' });
  }

  formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
    return num.toString();
  }

  getBestTime() {
    const times = ['2:00 PM', '6:00 PM', '8:00 PM', '10:00 AM', '12:00 PM'];
    return times[Math.floor(Math.random() * times.length)];
  }

  generateRecommendations(score) {
    const recommendations = [];
    if (score < 60) {
      recommendations.push('🎯 Add trending hashtags');
      recommendations.push('📝 Make caption more engaging');
      recommendations.push('⏰ Post during peak hours');
    } else if (score < 80) {
      recommendations.push('🚀 Great potential! Add CTA');
      recommendations.push('📱 Cross-post to multiple platforms');
      recommendations.push('💫 Add trending audio');
    } else {
      recommendations.push('🔥 Excellent viral potential!');
      recommendations.push('⚡ Post immediately');
      recommendations.push('💰 Promote for max impact');
    }
    return recommendations;
  }

  handleFileUpload(event) {
    const file = event.target.files[0];
    if (file) {
      const uploadBox = document.getElementById('uploadBox');
      uploadBox.innerHTML = `
        <i class="fas fa-check-circle" style="color: #28a745;"></i>
        <h3>File Uploaded!</h3>
        <p>${file.name}</p>
        <small>AI analyzing...</small>
      `;
    }
  }

  initModals() {
    document.querySelectorAll('.close').forEach(closeBtn => {
      closeBtn.addEventListener('click', () => this.hideAllModals());
    });
  }

  animateStats() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    });
    
    document.querySelectorAll('.stat-number, .feature, .pricing-card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'all 0.6s ease';
      observer.observe(el);
    });
  }

  initScrollEffects() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('section').forEach(section => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(30px)';
      observer.observe(section);
    });
  }

  initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      });
    }
  }

  enhanceButtonInteractions() {
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'scale(1.05)';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'scale(1)';
      });
    });
  }

  addParallaxEffect() {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallax = scrolled * 0.5;
      const heroBg = document.querySelector('.hero-bg');
      if (heroBg) {
        heroBg.style.transform = `translateY(${parallax}px)`;
      }
    });
  }

  enhanceModalAnimations() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.hideAllModals();
        }
      });
    });
  }

  showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.style.display = 'flex';
      setTimeout(() => modal.classList.add('show'), 10);
    }
  }

  hideAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
      modal.classList.remove('show');
      setTimeout(() => { modal.style.display = 'none'; }, 400);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ViralVault();
});
