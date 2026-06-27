document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginButton = document.getElementById('loginButton');
    const toast = document.getElementById('toast');
    
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Add the clicked animation class to the button
      loginButton.classList.add('clicked');
      
      // Get form values
      const employeeId = document.getElementById('employeeId').value;
      const password = document.getElementById('password').value;
      
      // Simulate login process
      setTimeout(() => {
        // Remove the animation class
        loginButton.classList.remove('clicked');
        
        if (employeeId && password) {
          // Show toast notification
          toast.classList.add('show');
          
          // Hide toast after 3 seconds
          setTimeout(() => {
            toast.classList.remove('show');
          }, 3000);
        } else {
          alert('Please fill in all fields');
        }
      }, 500);
    });
  });