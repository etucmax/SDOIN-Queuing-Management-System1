// Real-time clock with seconds
function updateDateTime() {
    const now = new Date();
    
    // Format date
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 
                   'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const month = months[now.getMonth()];
    const day = now.getDate().toString().padStart(2, '0');
    const year = now.getFullYear();
    
    // Format time with seconds
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    const dateString = `${month} ${day}, ${year}`;
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    document.getElementById('datetime').textContent = `${dateString} | ${timeString}`;
}

// Update clock every second
setInterval(updateDateTime, 1000);
updateDateTime(); // Initial call

// Form functionality
document.getElementById('queueForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const queueNumber = document.getElementById('queueNumber').value;
    const dtsNumber = document.getElementById('dtsNumber').value;
    
    if (!queueNumber.trim()) {
        alert('Please enter a queueing number.');
        return;
    }
    
    // Simulate adding to queue
    const message = dtsNumber.trim() 
        ? `Added to queue!\nQueue Number: ${queueNumber}\nDTS Number: ${dtsNumber}`
        : `Added to queue!\nQueue Number: ${queueNumber}`;
    
    alert(message);
    
    // Clear form
    document.getElementById('queueNumber').value = '';
    document.getElementById('dtsNumber').value = '';
    
    // Optional: Add visual feedback
    const submitBtn = document.querySelector('.add-to-queue-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'ADDED!';
    submitBtn.style.background = '#28a745';
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '#28a745';
    }, 2000);
});

// Station button functionality
document.querySelectorAll('.station-btn').forEach(button => {
    button.addEventListener('click', function() {
        const stationType = this.textContent;
        
        // Update form panel title
        document.querySelector('.form-panel h3').textContent = stationType;
        
        // Update visual feedback
        document.querySelectorAll('.station-btn').forEach(btn => {
            btn.style.background = '#2c2c2c';
        });
        this.style.background = '#444';
        
        // Update instruction text based on station
        const instruction = document.querySelector('.form-instruction');
        if (stationType === 'RECEIVING STATION') {
            instruction.textContent = 'Kindly fill out the following fields below. Please disregard the DTS Number if NONE.';
        } else {
            instruction.textContent = 'Kindly fill out the following fields below. Please disregard the DTS Number if NONE.';
        }
    });
});

// Input field enhancements
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', function() {
        this.style.background = '#fff';
        this.style.border = '2px solid #007bff';
    });
    
    input.addEventListener('blur', function() {
        this.style.background = '#f5f5f5';
        this.style.border = 'none';
    });
});

// Auto-focus on first input when page loads
window.addEventListener('load', function() {
    document.getElementById('queueNumber').focus();
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Enter key on DTS number field submits form
    if (e.key === 'Enter' && e.target.id === 'dtsNumber') {
        document.getElementById('queueForm').dispatchEvent(new Event('submit'));
    }
    
    // Tab navigation enhancement
    if (e.key === 'Tab') {
        const inputs = document.querySelectorAll('input');
        const currentIndex = Array.from(inputs).indexOf(e.target);
        
        if (currentIndex === inputs.length - 1 && !e.shiftKey) {
            e.preventDefault();
            document.querySelector('.add-to-queue-btn').focus();
        }
    }
});

// Add some visual animations
document.querySelectorAll('.step').forEach((step, index) => {
    step.style.opacity = '0';
    step.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        step.style.opacity = '1';
        step.style.transform = 'translateY(0)';
    }, index * 200);
});

// Form validation
function validateForm() {
    const queueNumber = document.getElementById('queueNumber').value.trim();
    
    if (!queueNumber) {
        document.getElementById('queueNumber').style.border = '2px solid #dc3545';
        return false;
    }
    
    // Reset any error styling
    document.getElementById('queueNumber').style.border = 'none';
    return true;
}

// Add validation to form submission
document.getElementById('queueForm').addEventListener('submit', function(e) {
    if (!validateForm()) {
        e.preventDefault();
        return false;
    }
});
