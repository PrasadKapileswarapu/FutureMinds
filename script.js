// In-memory users storage
let users = [];

// Show login/register toggle
document.getElementById('showLogin').addEventListener('click', () => {
    document.getElementById('registerSection').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');
});
document.getElementById('showRegister').addEventListener('click', () => {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('registerSection').classList.remove('hidden');
});

// Register Form
document.getElementById('registerForm').addEventListener('submit', function(e){
    e.preventDefault();
    let name = document.getElementById('regName').value;
    let email = document.getElementById('regEmail').value;
    let password = document.getElementById('regPassword').value;
    let age = document.getElementById('regAge').value;
    let classLevel = document.getElementById('regClass').value;

    if(users.find(u => u.email === email)){
        alert("Email already registered");
        return;
    }

    users.push({name,email,password,age,classLevel});
    alert("Registration successful!");
    document.getElementById('registerForm').reset();

    document.getElementById('registerSection').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');
});

// Login Form
document.getElementById('loginForm').addEventListener('submit', function(e){
    e.preventDefault();
    let email = document.getElementById('loginEmail').value;
    let password = document.getElementById('loginPassword').value;

    let user = users.find(u => u.email === email && u.password === password);
    if(user){
        document.getElementById('loginSection').classList.add('hidden');
        document.getElementById('dashboardSection').classList.remove('hidden');
        document.getElementById('userName').innerText = user.name;
    } else {
        alert("Invalid email or password");
    }
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', function(){
    document.getElementById('dashboardSection').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');
    document.getElementById('advisor-form').reset();
    document.getElementById('recommendations').classList.add('hidden');
    document.getElementById('recommendationList').innerHTML = '';
});

// Advisor Form Submission
document.getElementById('advisor-form').addEventListener('submit', function(e){
    e.preventDefault();

    let interests = Array.from(document.querySelectorAll('input[name="interests"]:checked'))
                         .map(cb => cb.value.toLowerCase());
    let skills = Array.from(document.querySelectorAll('input[name="skills"]:checked'))
                      .map(cb => cb.value.toLowerCase());

    let recommendations = [];

    if(interests.includes("technology") || skills.includes("python")) recommendations.push("Software Developer, Data Analyst");
    if(interests.includes("art") || skills.includes("design")) recommendations.push("Graphic Designer, UX/UI Designer");
    if(interests.includes("finance") || skills.includes("accounting")) recommendations.push("Accountant, Financial Analyst");
    if(interests.includes("communication") || skills.includes("writing")) recommendations.push("Content Writer, Teacher");
    if(interests.includes("science") || skills.includes("math")) recommendations.push("Researcher, Lab Assistant, Scientist");

    if(recommendations.length === 0) recommendations.push("Explore multiple fields and take skill quizzes to find your path");

    document.getElementById('recommendationList').innerHTML = recommendations.map(r => `<li>${r}</li>`).join('');
    document.getElementById('recommendations').classList.remove('hidden');
});
