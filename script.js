/**
 * ================================================
 * INTERACTIVE RESUME BUILDER - JAVASCRIPT
 * ================================================
 * 
 * This script handles all the interactive functionality:
 * - Real-time form to preview updates
 * - Dynamic education/experience entries
 * - Skills management
 * - Progress tracking
 * - PDF download
 */

// ==================== STATE MANAGEMENT ====================

/**
 * Resume data state object
 * Stores all form data for the resume
 */
const resumeData = {
    fullName: '',
    email: '',
    phone: '',
    summary: '',
    education: [],
    experience: [],
    skills: []
};

// Counter for generating unique IDs for dynamic entries
let educationCounter = 0;
let experienceCounter = 0;

// ==================== DOM REFERENCES ====================

// Form inputs
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const summaryInput = document.getElementById('summary');
const skillInput = document.getElementById('skillInput');

// Containers
const educationContainer = document.getElementById('educationContainer');
const experienceContainer = document.getElementById('experienceContainer');
const skillsTagsContainer = document.getElementById('skillsTags');

// Preview elements
const previewName = document.getElementById('previewName');
const previewContact = document.getElementById('previewContact');
const previewSummary = document.getElementById('previewSummary');
const previewEducation = document.getElementById('previewEducation');
const previewExperience = document.getElementById('previewExperience');
const previewSkills = document.getElementById('previewSkills');

// Buttons
const addEducationBtn = document.getElementById('addEducation');
const addExperienceBtn = document.getElementById('addExperience');
const addSkillBtn = document.getElementById('addSkill');
const resetFormBtn = document.getElementById('resetForm');
const downloadPdfBtn = document.getElementById('downloadPdf');

// Progress elements
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

// ==================== INITIALIZATION ====================

/**
 * Initialize the application
 * Set up event listeners and add initial entries
 */
function init() {
    // Set up event listeners for basic info inputs
    setupBasicInfoListeners();
    
    // Set up button event listeners
    setupButtonListeners();
    
    // Set up quick skills buttons
    setupQuickSkills();
    
    // Add initial education and experience entries
    addEducationEntry();
    addExperienceEntry();
    
    // Initial progress update
    updateProgress();
}

// ==================== EVENT LISTENERS SETUP ====================

/**
 * Set up event listeners for basic information inputs
 * These update the preview in real-time as the user types
 */
function setupBasicInfoListeners() {
    // Full Name - updates on every keystroke
    fullNameInput.addEventListener('input', function() {
        resumeData.fullName = this.value;
        updatePreviewHeader();
        updateProgress();
    });
    
    // Email
    emailInput.addEventListener('input', function() {
        resumeData.email = this.value;
        updatePreviewContact();
        updateProgress();
    });
    
    // Phone
    phoneInput.addEventListener('input', function() {
        resumeData.phone = this.value;
        updatePreviewContact();
        updateProgress();
    });
    
    // Summary
    summaryInput.addEventListener('input', function() {
        resumeData.summary = this.value;
        updatePreviewSummary();
        updateProgress();
    });
    
    // Skill input - add skill on Enter key
    skillInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    });
}

/**
 * Set up event listeners for action buttons
 */
function setupButtonListeners() {
    addEducationBtn.addEventListener('click', addEducationEntry);
    addExperienceBtn.addEventListener('click', addExperienceEntry);
    addSkillBtn.addEventListener('click', addSkill);
    resetFormBtn.addEventListener('click', resetForm);
    downloadPdfBtn.addEventListener('click', downloadPdf);
}

/**
 * Set up quick skill suggestion buttons
 */
function setupQuickSkills() {
    const quickSkillBtns = document.querySelectorAll('.quick-skill-btn');
    quickSkillBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const skill = this.getAttribute('data-skill');
            if (skill && !resumeData.skills.includes(skill)) {
                resumeData.skills.push(skill);
                renderSkillTags();
                updatePreviewSkills();
                updateProgress();
            }
        });
    });
}

// ==================== EDUCATION MANAGEMENT ====================

/**
 * Add a new education entry to the form
 * Creates a card with inputs for degree, institution, and year
 */
function addEducationEntry() {
    const id = ++educationCounter;
    
    // Create education entry card
    const entryCard = document.createElement('div');
    entryCard.className = 'entry-card';
    entryCard.id = `education-${id}`;
    
    entryCard.innerHTML = `
        <button type="button" class="remove-btn" onclick="removeEducation(${id})" title="Remove">×</button>
        <div class="input-group">
            <label>Degree / Course</label>
            <input type="text" id="edu-degree-${id}" placeholder="Bachelor of Science in Computer Science" data-id="${id}">
        </div>
        <div class="input-row">
            <div class="input-group">
                <label>Institution</label>
                <input type="text" id="edu-institution-${id}" placeholder="University Name" data-id="${id}">
            </div>
            <div class="input-group">
                <label>Year</label>
                <input type="text" id="edu-year-${id}" placeholder="2020 - 2024" data-id="${id}">
            </div>
        </div>
    `;
    
    educationContainer.appendChild(entryCard);
    
    // Add education data entry
    resumeData.education.push({
        id: id,
        degree: '',
        institution: '',
        year: ''
    });
    
    // Set up event listeners for the new inputs
    setupEducationInputListeners(id);
    
    // Update preview
    updatePreviewEducation();
    updateProgress();
}

/**
 * Set up event listeners for education entry inputs
 * @param {number} id - The education entry ID
 */
function setupEducationInputListeners(id) {
    const degreeInput = document.getElementById(`edu-degree-${id}`);
    const institutionInput = document.getElementById(`edu-institution-${id}`);
    const yearInput = document.getElementById(`edu-year-${id}`);
    
    // Find the education entry in our data
    const updateEducation = (field, value) => {
        const entry = resumeData.education.find(e => e.id === id);
        if (entry) {
            entry[field] = value;
            updatePreviewEducation();
            updateProgress();
        }
    };
    
    degreeInput.addEventListener('input', function() {
        updateEducation('degree', this.value);
    });
    
    institutionInput.addEventListener('input', function() {
        updateEducation('institution', this.value);
    });
    
    yearInput.addEventListener('input', function() {
        updateEducation('year', this.value);
    });
}

/**
 * Remove an education entry
 * @param {number} id - The education entry ID to remove
 */
function removeEducation(id) {
    // Remove from DOM
    const entryCard = document.getElementById(`education-${id}`);
    if (entryCard) {
        entryCard.style.animation = 'fadeOut 0.2s ease forwards';
        setTimeout(() => {
            entryCard.remove();
        }, 200);
    }
    
    // Remove from data
    resumeData.education = resumeData.education.filter(e => e.id !== id);
    
    // Update preview
    updatePreviewEducation();
    updateProgress();
}

// ==================== EXPERIENCE MANAGEMENT ====================

/**
 * Add a new experience entry to the form
 * Creates a card with inputs for role, company, duration, and description
 */
function addExperienceEntry() {
    const id = ++experienceCounter;
    
    // Create experience entry card
    const entryCard = document.createElement('div');
    entryCard.className = 'entry-card';
    entryCard.id = `experience-${id}`;
    
    entryCard.innerHTML = `
        <button type="button" class="remove-btn" onclick="removeExperience(${id})" title="Remove">×</button>
        <div class="input-row">
            <div class="input-group">
                <label>Job Title / Role</label>
                <input type="text" id="exp-role-${id}" placeholder="Software Engineer" data-id="${id}">
            </div>
            <div class="input-group">
                <label>Company</label>
                <input type="text" id="exp-company-${id}" placeholder="Company Name" data-id="${id}">
            </div>
        </div>
        <div class="input-group">
            <label>Duration</label>
            <input type="text" id="exp-duration-${id}" placeholder="Jan 2022 - Present" data-id="${id}">
        </div>
        <div class="input-group">
            <label>Description</label>
            <textarea id="exp-description-${id}" rows="3" placeholder="Describe your key responsibilities and achievements..." data-id="${id}"></textarea>
        </div>
    `;
    
    experienceContainer.appendChild(entryCard);
    
    // Add experience data entry
    resumeData.experience.push({
        id: id,
        role: '',
        company: '',
        duration: '',
        description: ''
    });
    
    // Set up event listeners for the new inputs
    setupExperienceInputListeners(id);
    
    // Update preview
    updatePreviewExperience();
    updateProgress();
}

/**
 * Set up event listeners for experience entry inputs
 * @param {number} id - The experience entry ID
 */
function setupExperienceInputListeners(id) {
    const roleInput = document.getElementById(`exp-role-${id}`);
    const companyInput = document.getElementById(`exp-company-${id}`);
    const durationInput = document.getElementById(`exp-duration-${id}`);
    const descriptionInput = document.getElementById(`exp-description-${id}`);
    
    // Find the experience entry in our data
    const updateExperience = (field, value) => {
        const entry = resumeData.experience.find(e => e.id === id);
        if (entry) {
            entry[field] = value;
            updatePreviewExperience();
            updateProgress();
        }
    };
    
    roleInput.addEventListener('input', function() {
        updateExperience('role', this.value);
    });
    
    companyInput.addEventListener('input', function() {
        updateExperience('company', this.value);
    });
    
    durationInput.addEventListener('input', function() {
        updateExperience('duration', this.value);
    });
    
    descriptionInput.addEventListener('input', function() {
        updateExperience('description', this.value);
    });
}

/**
 * Remove an experience entry
 * @param {number} id - The experience entry ID to remove
 */
function removeExperience(id) {
    // Remove from DOM
    const entryCard = document.getElementById(`experience-${id}`);
    if (entryCard) {
        entryCard.style.animation = 'fadeOut 0.2s ease forwards';
        setTimeout(() => {
            entryCard.remove();
        }, 200);
    }
    
    // Remove from data
    resumeData.experience = resumeData.experience.filter(e => e.id !== id);
    
    // Update preview
    updatePreviewExperience();
    updateProgress();
}

// ==================== SKILLS MANAGEMENT ====================

/**
 * Add a skill from the input field
 */
function addSkill() {
    const skill = skillInput.value.trim();
    
    // Validate: not empty and not duplicate
    if (skill && !resumeData.skills.includes(skill)) {
        resumeData.skills.push(skill);
        skillInput.value = '';
        renderSkillTags();
        updatePreviewSkills();
        updateProgress();
    }
}

/**
 * Remove a skill by index
 * @param {number} index - The index of the skill to remove
 */
function removeSkill(index) {
    resumeData.skills.splice(index, 1);
    renderSkillTags();
    updatePreviewSkills();
    updateProgress();
}

/**
 * Render skill tags in the form
 */
function renderSkillTags() {
    if (resumeData.skills.length === 0) {
        skillsTagsContainer.innerHTML = '';
        return;
    }
    
    skillsTagsContainer.innerHTML = resumeData.skills.map((skill, index) => `
        <span class="skill-tag">
            ${escapeHtml(skill)}
            <button type="button" class="remove-skill" onclick="removeSkill(${index})" title="Remove skill">×</button>
        </span>
    `).join('');
}

// ==================== PREVIEW UPDATES ====================

/**
 * Update the preview header (name)
 */
function updatePreviewHeader() {
    previewName.textContent = resumeData.fullName || 'Your Name';
    
    // Add animation effect
    previewName.style.animation = 'none';
    previewName.offsetHeight; // Trigger reflow
    previewName.style.animation = 'fadeIn 0.3s ease';
}

/**
 * Update the preview contact information
 */
function updatePreviewContact() {
    const contacts = [];
    
    if (resumeData.email) {
        contacts.push(`<span>📧 ${escapeHtml(resumeData.email)}</span>`);
    }
    if (resumeData.phone) {
        contacts.push(`<span>📱 ${escapeHtml(resumeData.phone)}</span>`);
    }
    
    if (contacts.length > 0) {
        previewContact.innerHTML = contacts.join('');
    } else {
        previewContact.innerHTML = '<span class="contact-placeholder">Add your contact information</span>';
    }
}

/**
 * Update the preview summary
 */
function updatePreviewSummary() {
    if (resumeData.summary) {
        previewSummary.textContent = resumeData.summary;
        previewSummary.classList.remove('empty-state');
    } else {
        previewSummary.textContent = 'Your professional summary will appear here...';
        previewSummary.classList.add('empty-state');
    }
}

/**
 * Update the preview education section
 */
function updatePreviewEducation() {
    // Filter entries that have at least some content
    const filledEducation = resumeData.education.filter(
        e => e.degree || e.institution || e.year
    );
    
    if (filledEducation.length === 0) {
        previewEducation.innerHTML = '<p class="empty-state">Add your education details</p>';
        return;
    }
    
    previewEducation.innerHTML = filledEducation.map(edu => `
        <div class="resume-item">
            <div class="resume-item-header">
                <span class="resume-item-title">${escapeHtml(edu.degree) || 'Degree'}</span>
                <span class="resume-item-date">${escapeHtml(edu.year) || ''}</span>
            </div>
            <p class="resume-item-subtitle">${escapeHtml(edu.institution) || 'Institution'}</p>
        </div>
    `).join('');
}

/**
 * Update the preview experience section
 */
function updatePreviewExperience() {
    // Filter entries that have at least some content
    const filledExperience = resumeData.experience.filter(
        e => e.role || e.company || e.duration || e.description
    );
    
    if (filledExperience.length === 0) {
        previewExperience.innerHTML = '<p class="empty-state">Add your work experience</p>';
        return;
    }
    
    previewExperience.innerHTML = filledExperience.map(exp => `
        <div class="resume-item">
            <div class="resume-item-header">
                <span class="resume-item-title">${escapeHtml(exp.role) || 'Job Title'}</span>
                <span class="resume-item-date">${escapeHtml(exp.duration) || ''}</span>
            </div>
            <p class="resume-item-subtitle">${escapeHtml(exp.company) || 'Company'}</p>
            ${exp.description ? `<p class="resume-item-description">${escapeHtml(exp.description)}</p>` : ''}
        </div>
    `).join('');
}

/**
 * Update the preview skills section
 */
function updatePreviewSkills() {
    if (resumeData.skills.length === 0) {
        previewSkills.innerHTML = '<p class="empty-state">Add your skills</p>';
        return;
    }
    
    previewSkills.innerHTML = resumeData.skills.map(skill => `
        <span class="resume-skill-tag">${escapeHtml(skill)}</span>
    `).join('');
}

// ==================== PROGRESS TRACKING ====================

/**
 * Calculate and update the progress bar
 * Progress is based on filled sections
 */
function updateProgress() {
    let completedFields = 0;
    const totalFields = 7; // Name, Email, Phone, Summary, Education, Experience, Skills
    
    // Check basic info
    if (resumeData.fullName) completedFields++;
    if (resumeData.email) completedFields++;
    if (resumeData.phone) completedFields++;
    if (resumeData.summary) completedFields++;
    
    // Check if at least one education has content
    const hasEducation = resumeData.education.some(e => e.degree || e.institution);
    if (hasEducation) completedFields++;
    
    // Check if at least one experience has content
    const hasExperience = resumeData.experience.some(e => e.role || e.company);
    if (hasExperience) completedFields++;
    
    // Check if any skills added
    if (resumeData.skills.length > 0) completedFields++;
    
    // Calculate percentage
    const percentage = Math.round((completedFields / totalFields) * 100);
    
    // Update progress bar
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% Complete`;
}

// ==================== FORM ACTIONS ====================

/**
 * Reset the entire form and preview
 */
function resetForm() {
    // Confirm reset
    if (!confirm('Are you sure you want to reset the form? All data will be lost.')) {
        return;
    }
    
    // Clear basic info
    fullNameInput.value = '';
    emailInput.value = '';
    phoneInput.value = '';
    summaryInput.value = '';
    skillInput.value = '';
    
    // Reset data
    resumeData.fullName = '';
    resumeData.email = '';
    resumeData.phone = '';
    resumeData.summary = '';
    resumeData.education = [];
    resumeData.experience = [];
    resumeData.skills = [];
    
    // Clear dynamic sections
    educationContainer.innerHTML = '';
    experienceContainer.innerHTML = '';
    skillsTagsContainer.innerHTML = '';
    
    // Reset counters
    educationCounter = 0;
    experienceCounter = 0;
    
    // Add initial entries
    addEducationEntry();
    addExperienceEntry();
    
    // Update all preview sections
    updatePreviewHeader();
    updatePreviewContact();
    updatePreviewSummary();
    updatePreviewEducation();
    updatePreviewExperience();
    updatePreviewSkills();
    updateProgress();
}

/**
 * Download the resume as a PDF
 * Uses html2pdf.js library
 */
function downloadPdf() {
    const resumePaper = document.querySelector('.resume-paper');
    
    // PDF options
    const options = {
        margin: 10,
        filename: `${resumeData.fullName || 'Resume'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    // Generate and download PDF
    html2pdf().set(options).from(resumePaper).save();
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add fadeOut animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-10px); }
    }
`;
document.head.appendChild(style);

// ==================== START APPLICATION ====================

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
