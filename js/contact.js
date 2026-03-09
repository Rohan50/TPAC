// Contact Form Handler
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const form = e.target;
    const formMessage = document.getElementById('formMessage');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Get form data
    const formData = {
        name: form.name.value,
        email: form.email.value,
        company: form.company.value,
        industry: form.industry.value,
        budget: form.budget.value,
        timeline: form.timeline.value,
        message: form.message.value
    };
    
    try {
        const response = await fetch('php/submit-contact.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            formMessage.textContent = result.message;
            formMessage.className = 'form-message success';
            form.reset();
        } else {
            formMessage.textContent = result.message;
            formMessage.className = 'form-message error';
        }
    } catch (error) {
        formMessage.textContent = 'Error sending message. Please try again.';
        formMessage.className = 'form-message error';
    }
    
    // Re-enable submit button
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
});
