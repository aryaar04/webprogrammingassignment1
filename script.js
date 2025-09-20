
document.addEventListener('DOMContentLoaded', () => {
    const alertButton = document.getElementById('alert-button');
    

    alertButton.addEventListener('click', () => {
        alert("Hello, welcome to my personal web page, hoping to know eachother.");
    });

  
    const profilePic = document.getElementById('profile-pic');
    const originalBackgroundColor = document.body.style.backgroundColor; 

    
    profilePic.addEventListener('mouseover', () => {
        document.body.style.backgroundColor = '#0f7594ff'; 
    });

    
    profilePic.addEventListener('mouseout', () => {
        document.body.style.backgroundColor = originalBackgroundColor; 
    });
});