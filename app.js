const jobSearch = document.getElementById('jobSearch');
const locationSearch = document.getElementById('locationSearch');
const searchBtn = document.getElementById('searchBtn');
const jobList = document.getElementById('jobList');
const resultCount = document.getElementById('resultCount');
const authBtn = document.getElementById('authBtn');
const authModal = document.getElementById('authModal');
const authClose = document.getElementById('authClose');
const authForm = document.getElementById('authForm');
const authTitle = document.getElementById('authTitle');
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const authNameGroup = document.getElementById('authNameGroup');
const authName = document.getElementById('authName');
const authEmail = document.getElementById('authEmail');
const authPassword = document.getElementById('authPassword');
const authSubmit = document.getElementById('authSubmit');
const userInfo = document.getElementById('userInfo');
const uploadBtn = document.getElementById('uploadBtn');
const resumeFile = document.getElementById('resumeFile');
const resumeName = document.getElementById('resumeName');
const resumeUpload = document.getElementById('resumeUpload');

let authMode = 'login';
let currentUser = null;

const getStoredUser = () => JSON.parse(localStorage.getItem('naukriUser') || 'null');
const setStoredUser = (user) => localStorage.setItem('naukriUser', JSON.stringify(user));
const getCurrentUser = () => JSON.parse(localStorage.getItem('naukriCurrentUser') || 'null');
const setCurrentUser = (user) => {
    if (user) {
        localStorage.setItem('naukriCurrentUser', JSON.stringify(user));
    } else {
        localStorage.removeItem('naukriCurrentUser');
    }
};

const updateAuthUI = (user) => {
    currentUser = user;
    if (user) {
        userInfo.textContent = `Hi, ${user.name}`;
        userInfo.classList.remove('hidden');
        authBtn.textContent = 'Logout';
        authBtn.classList.remove('btn-primary');
        authBtn.classList.add('btn-tertiary');
        authModal.classList.add('hidden');
    } else {
        userInfo.textContent = '';
        userInfo.classList.add('hidden');
        authBtn.textContent = 'Login / Register';
        authBtn.classList.remove('btn-tertiary');
        authBtn.classList.add('btn-primary');
    }
};

const updateResults = () => {
    const titleTerm = jobSearch.value.trim().toLowerCase();
    const locationTerm = locationSearch.value.trim().toLowerCase();
    const jobs = Array.from(jobList.querySelectorAll('.job-card'));

    let visible = 0;

    jobs.forEach((job) => {
        const title = job.dataset.title.toLowerCase();
        const location = job.dataset.location.toLowerCase();
        const titleMatch = title.includes(titleTerm) || titleTerm === '';
        const locationMatch = location.includes(locationTerm) || locationTerm === '';

        const show = titleMatch && locationMatch;
        job.style.display = show ? 'grid' : 'none';

        if (show) visible += 1;
    });

    resultCount.innerText = `Showing ${visible} job${visible === 1 ? '' : 's'}`;
};

searchBtn.addEventListener('click', updateResults);
jobSearch.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') updateResults();
});
locationSearch.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') updateResults();
});

uploadBtn.addEventListener('click', () => resumeFile.click());

resumeFile.addEventListener('change', () => {
    resumeName.innerText = resumeFile.files.length > 0 ? resumeFile.files[0].name : 'No file chosen';
});

resumeUpload.addEventListener('click', () => {
    if (!resumeFile.files.length) {
        alert('Please choose a resume file before uploading.');
        return;
    }

    alert(`Resume uploaded: ${resumeFile.files[0].name}`);
});

const openAuthModal = (mode) => {
    authMode = mode;
    authTitle.textContent = mode === 'login' ? 'Login' : 'Register';
    authSubmit.textContent = mode === 'login' ? 'Login' : 'Register';
    loginTab.classList.toggle('active', mode === 'login');
    registerTab.classList.toggle('active', mode === 'register');
    authNameGroup.style.display = mode === 'register' ? 'grid' : 'none';
    authModal.classList.remove('hidden');
};

authBtn.addEventListener('click', () => {
    if (currentUser) {
        setCurrentUser(null);
        updateAuthUI(null);
        alert('You have logged out.');
        return;
    }
    openAuthModal('login');
});
authClose.addEventListener('click', () => authModal.classList.add('hidden'));
authModal.addEventListener('click', (event) => {
    if (event.target === authModal) {
        authModal.classList.add('hidden');
    }
});

loginTab.addEventListener('click', () => openAuthModal('login'));
registerTab.addEventListener('click', () => openAuthModal('register'));

authForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailValue = authEmail.value.trim();
    const passwordValue = authPassword.value.trim();

    if (!emailValue || !passwordValue) {
        alert('Please enter email and password.');
        return;
    }

    const storedUser = getStoredUser();

    if (authMode === 'register') {
        const nameValue = authName.value.trim();
        if (!nameValue) {
            alert('Please enter your full name to register.');
            return;
        }
        const newUser = {
            name: nameValue,
            email: emailValue,
            password: passwordValue,
        };
        setStoredUser(newUser);
        setCurrentUser(newUser);
        updateAuthUI(newUser);
        alert(`Registered and logged in as ${nameValue}`);
    } else {
        if (!storedUser || storedUser.email !== emailValue || storedUser.password !== passwordValue) {
            alert('Email or password is incorrect.');
            return;
        }
        setCurrentUser(storedUser);
        updateAuthUI(storedUser);
        alert(`Logged in successfully as ${storedUser.name}`);
    }

    authModal.classList.add('hidden');
    authForm.reset();
});

const storedCurrentUser = getCurrentUser();
if (storedCurrentUser) {
    updateAuthUI(storedCurrentUser);
}

updateResults();
