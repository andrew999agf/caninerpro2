// Authentication and session management
// NOTE: This is CLIENT-SIDE ONLY authentication and is NOT secure for production!
// For AWS deployment, you MUST use backend authentication (AWS Cognito, Lambda, etc.)

function checkAuthentication() {
    const session = localStorage.getItem('bvd_session');
    const authenticated = sessionStorage.getItem('bvd_authenticated');

    // If not authenticated, redirect to login
    if (!session || authenticated !== 'true') {
        window.location.href = 'login.html';
        return false;
    }

    // Validate session
    try {
        const sessionData = JSON.parse(session);

        // Check if session is older than 24 hours
        const loginTime = new Date(sessionData.loginTime);
        const now = new Date();
        const hoursDiff = (now - loginTime) / (1000 * 60 * 60);

        if (hoursDiff > 24) {
            // Session expired
            logout();
            return false;
        }

        return true;
    } catch (e) {
        // Invalid session data
        logout();
        return false;
    }
}

function logout() {
    localStorage.removeItem('bvd_session');
    sessionStorage.removeItem('bvd_authenticated');
    window.location.href = 'login.html';
}

function getCurrentUser() {
    try {
        const session = JSON.parse(localStorage.getItem('bvd_session'));
        return session ? session.user : null;
    } catch (e) {
        return null;
    }
}

function updateUserDisplay() {
    const user = getCurrentUser();
    const userDisplay = document.getElementById('currentUser');
    if (userDisplay && user) {
        userDisplay.textContent = user;
    }
}

// Run authentication check when script loads
if (!window.location.pathname.endsWith('login.html')) {
    checkAuthentication();

    // Update user display when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateUserDisplay);
    } else {
        updateUserDisplay();
    }
}
