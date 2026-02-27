// College Results Display Component

class ResultsDisplay {
  constructor() {
    this.container = null;
    this.currentResults = [];
  }

  // Initialize the results display
  initialize() {
    this.container = document.getElementById('results-container');
  }

  // Display college recommendations
  displayResults(recommendations, userPreferences) {
    this.currentResults = recommendations;
    
    const resultsHTML = this.generateResultsHTML(recommendations, userPreferences);
    this.container.innerHTML = resultsHTML;
    
    // Scroll to results
    this.container.scrollIntoView({ behavior: 'smooth' });
    
    // Add event listeners
    this.attachEventListeners();
  }

  // Generate HTML for results display
  generateResultsHTML(recommendations, userPreferences) {
    const hasResults = recommendations && recommendations.length > 0;
    
    return `
      <div class="results-header">
        <h2>🎓 Your College Recommendations</h2>
        <p class="results-subtitle">
          ${hasResults 
            ? `Found ${recommendations.length} colleges matching your preferences` 
            : 'No colleges found matching your criteria. Try adjusting your preferences.'}
        </p>
        <button class="btn-secondary" onclick="newSearch()">🔄 New Search</button>
      </div>
      
      ${hasResults ? this.generateCollegeCards(recommendations) : this.generateNoResultsHTML()}
      
      <div class="results-footer">
        <div class="disclaimer">
          <p><strong>Note:</strong> Rankings and cutoffs are based on previous year data and may vary. 
          Please verify current information with official college sources.</p>
        </div>
      </div>
    `;
  }

  // Generate individual college cards
  generateCollegeCards(recommendations) {
    return recommendations.map((college, index) => {
      const matchPercentage = Math.round(college.score);
      const matchColor = this.getMatchColor(matchPercentage);
      
      return `
        <div class="college-card" data-college-id="${college.id}">
          <div class="college-header">
            <div class="college-info">
              <h3 class="college-name">${college.name}</h3>
              <p class="college-location">📍 ${college.location}</p>
            </div>
            <div class="match-score" style="background-color: ${matchColor}">
              <span class="match-percentage">${matchPercentage}%</span>
              <span class="match-label">Match</span>
            </div>
          </div>
          
          <div class="college-details">
            <div class="branch-suggestions">
              <h4>🎯 Likely Branches You Can Get:</h4>
              <div class="branch-chips">
                ${college.suggestedBranches.map(suggestion => 
                  `<div class="branch-chip ${suggestion.status}">
                    <span class="branch-name">${suggestion.branch}</span>
                    <span class="branch-chance">${suggestion.chance}</span>
                  </div>`
                ).join('')}
              </div>
            </div>
            
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">Type:</span>
                <span class="detail-value">${this.formatCollegeType(college.type)}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">NAAC Grade:</span>
                <span class="detail-value">${college.naacGrade}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Avg Package:</span>
                <span class="detail-value">₹${college.avgPackage.toLocaleString()}/year</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Hostel:</span>
                <span class="detail-value">${college.hostelAvailable ? '✅ Available' : '❌ Not Available'}</span>
              </div>
            </div>
            
            <div class="match-reasons">
              <h4>Why this college matches you:</h4>
              <ul>
                ${college.matchReasons.map(reason => `<li>${reason}</li>`).join('')}
              </ul>
            </div>
            
            <div class="facilities-section">
              <h4>Campus Facilities:</h4>
              <div class="facilities-tags">
                ${college.facilities.map(facility => 
                  `<span class="facility-tag">${this.formatFacilityName(facility)}</span>`
                ).join('')}
              </div>
            </div>
            
            <div class="college-actions">
              <button class="btn-primary btn-small" onclick="viewCollegeDetails(${college.id})">
                View Details
              </button>
              <button class="btn-secondary btn-small" onclick="addToCompare(${college.id})">
                Add to Compare
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Generate no results HTML
  generateNoResultsHTML() {
    return `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>No colleges found</h3>
        <p>We couldn't find colleges matching your exact criteria. Here are some suggestions:</p>
        <ul>
          <li>Try increasing your rank range or budget</li>
          <li>Consider different college types</li>
          <li>Be more flexible with location preferences</li>
          <li>Check if your exam is accepted by the colleges you're interested in</li>
        </ul>
        <button class="btn-primary" onclick="newSearch()">Modify Your Preferences</button>
      </div>
    `;
  }

  // Get color based on match percentage
  getMatchColor(percentage) {
    if (percentage >= 85) return '#10b981'; // Green
    if (percentage >= 70) return '#3b82f6'; // Blue
    if (percentage >= 55) return '#f59e0b'; // Orange
    return '#ef4444'; // Red
  }

  // Format college type for display
  formatCollegeType(type) {
    const typeMap = {
      'government': '🏛️ Government',
      'private-autonomous': '🏫 Private Autonomous',
      'private-jntuh-ou': '🏫 Private (Affiliated)'
    };
    return typeMap[type] || type;
  }

  // Format facility name for display
  formatFacilityName(facility) {
    const facilityMap = {
      'gym': '💪 Gym',
      'swimming-pool': '🏊 Swimming Pool',
      'playground': '⚽ Playground',
      'indoor-games': '🎮 Indoor Games',
      'library': '📚 Library',
      'clubs': '🎭 Clubs'
    };
    return facilityMap[facility] || facility;
  }

  // Show detailed view for a college
  showCollegeDetails(collegeId) {
    const college = this.currentResults.find(c => c.id === collegeId);
    if (!college) return;

    const modal = document.createElement('div');
    modal.className = 'college-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h2>${college.name}</h2>
          <button class="modal-close" onclick="closeModal()">&times;</button>
        </div>
        <div class="modal-body">
          <div class="college-overview">
            <div class="overview-item">
              <h3>📍 Location</h3>
              <p>${college.location}</p>
            </div>
            <div class="overview-item">
              <h3>🏛️ Type</h3>
              <p>${this.formatCollegeType(college.type)}</p>
            </div>
            <div class="overview-item">
              <h3>⭐ NAAC Grade</h3>
              <p>${college.naacGrade}</p>
            </div>
            <div class="overview-item">
              <h3>💰 Average Package</h3>
              <p>₹${college.avgPackage.toLocaleString()} per year</p>
            </div>
          </div>
          
          <div class="cutoff-info">
            <h3>📊 Cutoff Ranks (Previous Year)</h3>
            <table class="cutoff-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>CSE</th>
                  <th>ECE</th>
                  <th>Mechanical</th>
                </tr>
              </thead>
              <tbody>
                ${Object.entries(college.cutoffRanks).map(([category, ranks]) => `
                  <tr>
                    <td>${category}</td>
                    <td>${ranks.CSE || '-'}</td>
                    <td>${ranks.ECE || '-'}</td>
                    <td>${ranks.Mechanical || '-'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          
          <div class="fee-info">
            <h3>💸 Fee Structure (per year)</h3>
            <table class="fee-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Fee</th>
                </tr>
              </thead>
              <tbody>
                ${Object.entries(college.fees).map(([category, fee]) => `
                  <tr>
                    <td>${category}</td>
                    <td>₹${fee.toLocaleString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          
          <div class="campus-life">
            <h3>🎓 Campus Life</h3>
            <div class="campus-grid">
              <div class="campus-item">
                <strong>Hostel:</strong> ${college.hostelAvailable ? 'Available' : 'Not Available'}
              </div>
              <div class="campus-item">
                <strong>Area:</strong> ${college.urban ? 'Urban' : 'Rural'}
              </div>
              <div class="campus-item">
                <strong>Fest Frequency:</strong> ${college.festFrequency}
              </div>
              <div class="campus-item">
                <strong>Dual Degree:</strong> ${college.dualDegree ? 'Available' : 'Not Available'}
              </div>
              <div class="campus-item">
                <strong>Scholarships:</strong> ${college.scholarshipAvailable ? 'Available' : 'Not Available'}
              </div>
              <div class="campus-item">
                <strong>Transport:</strong> ${college.transportConnectivity}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'flex';
  }

  // Attach event listeners
  attachEventListeners() {
    // Add any dynamic event listeners here
  }
}

// Global functions for onclick handlers
function viewCollegeDetails(collegeId) {
  if (window.resultsDisplay) {
    window.resultsDisplay.showCollegeDetails(collegeId);
  }
}

function addToCompare(collegeId) {
  // Implement compare functionality
  alert('Compare feature coming soon!');
}

function closeModal() {
  const modal = document.querySelector('.college-modal');
  if (modal) {
    modal.remove();
  }
}

function newSearch() {
  // Hide results and reset form
  const resultsContainer = document.getElementById('results-container');
  if (resultsContainer) {
    resultsContainer.innerHTML = '';
    resultsContainer.style.display = 'block';
  }
  
  // Reset to first step
  if (window.showStep) {
    window.showStep(1);
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ResultsDisplay;
}
