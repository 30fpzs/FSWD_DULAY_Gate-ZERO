 // Show/hide "Other Purpose" field
        const purposeSelect = document.getElementById('purposeSelect');
        const otherPurposeField = document.getElementById('otherPurposeField');
        
        purposeSelect.addEventListener('change', function() {
            if (this.value === 'other') {
                otherPurposeField.style.display = 'block';
                otherPurposeField.querySelector('input').required = true;
            } else {
                otherPurposeField.style.display = 'none';
                otherPurposeField.querySelector('input').required = false;
            }
        });

        // Handle form submission
        const form = document.getElementById('clearanceForm');
        const successMessage = document.getElementById('successMessage');
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Hide form
            form.style.display = 'none';
            
            // Show success message
            successMessage.style.display = 'block';
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Log form data (in real app, would send to server)
            const formData = new FormData(form);
            console.log('Form submitted with data:');
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }
        });

        // Handle success message close button
        successMessage.querySelector('.delete').addEventListener('click', function() {
            successMessage.style.display = 'none';
            form.style.display = 'block';
            form.reset();
        });