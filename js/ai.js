// ============================================
//  JOB PORTAL - AI RECOMMENDATION ENGINE
// ============================================

const AIEngine = {
  
  // Analyze skill gaps between user profile and job requirements
  analyzeSkillGap(userSkills, jobSkills) {
    const userSkillsLower = userSkills.map(s => s.toLowerCase());
    const missing = jobSkills.filter(skill => 
      !userSkillsLower.includes(skill.toLowerCase())
    );
    const matched = jobSkills.filter(skill =>
      userSkillsLower.includes(skill.toLowerCase())
    );
    const matchPercent = Math.round((matched.length / jobSkills.length) * 100);
    return { missing, matched, matchPercent };
  },

  // Get course recommendations for a skill
  getCoursesForSkill(skill) {
    const courses = AI_SKILL_COURSES[skill] || AI_SKILL_COURSES['default'];
    return courses;
  },

  // Get course recommendations for multiple missing skills
  getCourseRecommendations(missingSkills) {
    const recommendations = [];
    const added = new Set();
    
    missingSkills.forEach(skill => {
      const courses = this.getCoursesForSkill(skill);
      courses.slice(0, 2).forEach(course => {
        const key = course.platform + course.name;
        if (!added.has(key)) {
          added.add(key);
          recommendations.push({ ...course, skill });
        }
      });
    });
    return recommendations.slice(0, 6);
  },

  // Get job recommendations for a user
  getJobRecommendations(user, allJobs, count = 4) {
    if (!user || user.type !== 'seeker') return allJobs.slice(0, count);
    
    const userSkills = (user.skills || []).map(s => s.toLowerCase());
    
    // Score each job
    const scored = allJobs.map(job => {
      const jobSkills = (job.skills || []).map(s => s.toLowerCase());
      let score = 0;
      
      // Skill match score (most important)
      const matchCount = jobSkills.filter(s => userSkills.includes(s)).length;
      score += (matchCount / Math.max(jobSkills.length, 1)) * 60;
      
      // Category match (from interests)
      if (user.interests && user.interests.includes(job.category)) score += 20;
      
      // Location match
      if (user.location && (
        job.location.toLowerCase().includes(user.location.toLowerCase()) ||
        job.remote
      )) score += 10;
      
      // Recency bonus
      const daysOld = (Date.now() - new Date(job.postedDate)) / (1000 * 3600 * 24);
      score += Math.max(0, 10 - daysOld);
      
      return { ...job, aiScore: Math.round(score) };
    });
    
    // Sort by score descending
    return scored
      .sort((a, b) => b.aiScore - a.aiScore)
      .slice(0, count);
  },

  // Build AI recommendation widget HTML
  buildSkillGapWidget(job, user) {
    const userSkills = user ? (user.skills || []) : [];
    const { missing, matched, matchPercent } = this.analyzeSkillGap(userSkills, job.skills);
    
    if (missing.length === 0) {
      return `
        <div class="ai-box">
          <div class="ai-box-header">
            <div class="ai-icon">🤖</div>
            <div>
              <div class="ai-box-title">AI Match Analysis</div>
              <div class="ai-box-subtitle">Powered by SmartMatch AI</div>
            </div>
          </div>
          <div class="alert alert-success">
            ✅ Great news! Your profile matches all required skills for this job. You're a <strong>top candidate!</strong>
          </div>
          <div class="ai-skills-list">
            ${matched.map(s => `<span class="badge badge-success">✓ ${s}</span>`).join('')}
          </div>
        </div>
      `;
    }

    const courses = this.getCourseRecommendations(missing);
    
    return `
      <div class="ai-box">
        <div class="ai-box-header">
          <div class="ai-icon">🤖</div>
          <div>
            <div class="ai-box-title">AI Skill Gap Analysis</div>
            <div class="ai-box-subtitle">Powered by SmartMatch AI</div>
          </div>
        </div>
        
        <div style="margin-bottom: 1rem;">
          <div class="flex-between mb-1">
            <span style="font-size:0.8rem; color: var(--text-secondary)">Profile Match</span>
            <span style="font-size:0.8rem; font-weight: 700; color: ${matchPercent >= 70 ? 'var(--accent)' : matchPercent >= 40 ? '#ffc800' : '#ff4d6d'}">${matchPercent}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${matchPercent}%; background: ${matchPercent >= 70 ? 'linear-gradient(90deg, #43e97b, #38f9d7)' : matchPercent >= 40 ? 'linear-gradient(90deg, #ffc800, #ff9a00)' : 'linear-gradient(90deg, #ff6b6b, #ff4d6d)'}"></div>
          </div>
        </div>

        ${matched.length > 0 ? `
        <div style="margin-bottom: 0.75rem;">
          <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 0.4rem;">✅ Skills you have:</p>
          <div class="ai-skills-list">
            ${matched.map(s => `<span class="badge badge-success">✓ ${s}</span>`).join('')}
          </div>
        </div>` : ''}

        <div style="margin-bottom: 1rem;">
          <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 0.4rem;">⚡ Skills to develop:</p>
          <div class="ai-skills-list">
            ${missing.map(s => `<span class="badge badge-warning">+ ${s}</span>`).join('')}
          </div>
        </div>

        <div>
          <p style="font-size: 0.85rem; font-weight: 600; color: var(--text-primary); margin-bottom: 0.75rem;">📚 Recommended Courses</p>
          <div class="ai-course-list">
            ${courses.map(c => `
              <div class="ai-course-item">
                <div>
                  <div class="ai-course-platform">${c.platform} · <span class="badge badge-primary">${c.tag}</span></div>
                  <div class="ai-course-name">${c.name}</div>
                  <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 0.2rem;">Helps with: <strong style="color: var(--primary-light)">${c.skill}</strong></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // Recommendation card for dashboard
  buildRecommendationCard(job) {
    const matchLabel = job.aiScore >= 70 ? '🔥 Top Match' : job.aiScore >= 40 ? '✨ Good Match' : '💡 Suggested';
    const badgeClass = job.aiScore >= 70 ? 'badge-success' : job.aiScore >= 40 ? 'badge-warning' : 'badge-info';
    
    return `
      <div class="job-card" onclick="viewJob(${job.id})">
        <div class="job-card-header">
          <div class="company-logo" style="background: ${job.logoGrad}">${job.logo}</div>
          <div style="flex: 1">
            <div class="job-card-title">${job.title}</div>
            <div class="job-card-company">${job.company}</div>
          </div>
          <span class="badge ${badgeClass}">${matchLabel}</span>
        </div>
        <div class="job-card-meta">
          <span class="badge badge-primary">📍 ${job.location}</span>
          <span class="badge badge-info">⏱ ${job.type}</span>
        </div>
        <div class="job-card-footer">
          <span class="job-salary">${job.salary}</span>
          <span class="job-posted">${job.posted}</span>
        </div>
      </div>
    `;
  }
};
